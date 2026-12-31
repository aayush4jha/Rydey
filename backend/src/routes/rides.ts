import { Router } from "express";
import { v4 as uuid } from "uuid";
import { z } from "zod";
import type { QuoteResponse, RewardsEntry } from "@rydey/shared";
import { store } from "../data/store";
import { AuthedRequest, requireAuth } from "../middleware/auth";
import { getAggregatedQuotes } from "../services/aggregator";
import {
  createRideFromQuote,
  listRidesForUser,
  setRideStatus,
} from "../services/rides";
import { haversineKm, timeSurge } from "../providers/base";

export const ridesRouter = Router();

const locationSchema = z.object({
  label: z.string().min(1),
  address: z.string().min(1),
  lat: z.number(),
  lng: z.number(),
});

const quoteSchema = z.object({
  pickup: locationSchema,
  drop: locationSchema,
});

ridesRouter.post("/quote", async (req, res, next) => {
  try {
    const { pickup, drop } = quoteSchema.parse(req.body);
    const { quotes, historicalAverage } = await getAggregatedQuotes(pickup, drop);
    const response: QuoteResponse = {
      quotes,
      requestId: uuid(),
      historicalAverage,
    };
    res.json(response);
  } catch (err) {
    next(err);
  }
});

const predictSchema = z.object({
  pickup: locationSchema,
  drop: locationSchema,
  inMinutes: z.number().int().min(0).max(180).default(60),
});

ridesRouter.post("/predict", async (req, res, next) => {
  try {
    const { pickup, drop, inMinutes } = predictSchema.parse(req.body);
    const distance = Math.max(1, haversineKm(pickup, drop));
    const now = timeSurge();
    // naive prediction: weighted blend of current and near-future surge window
    const future = new Date(Date.now() + inMinutes * 60_000).getHours();
    const futureSurge =
      future >= 8 && future <= 10
        ? 1.3
        : future >= 18 && future <= 21
          ? 1.5
          : future >= 23 || future <= 4
            ? 1.2
            : 1.0;
    const baseFare = 40 + distance * 16;
    res.json({
      pickup,
      drop,
      inMinutes,
      distanceKm: Math.round(distance * 10) / 10,
      currentEstimate: Math.round(baseFare * now),
      predictedEstimate: Math.round(baseFare * futureSurge),
      predictedSurge: futureSurge,
      recommendation:
        futureSurge < now
          ? "Wait — prices are likely to drop."
          : futureSurge > now
            ? "Book now — surge is expected to rise."
            : "Prices look stable.",
    });
  } catch (err) {
    next(err);
  }
});

ridesRouter.use(requireAuth);

const bookSchema = z.object({
  quoteId: z.string().uuid(),
  paymentMethod: z.enum(["upi", "card", "wallet", "cash"]),
  pickup: locationSchema,
  drop: locationSchema,
});

ridesRouter.post("/book", (req: AuthedRequest, res, next) => {
  try {
    const input = bookSchema.parse(req.body);
    const quote = store.quotes.get(input.quoteId);
    if (!quote) {
      res.status(404).json({ error: "quote expired or not found" });
      return;
    }
    const ride = createRideFromQuote(req.userId!, quote, input.pickup, input.drop);
    res.status(201).json(ride);
  } catch (err) {
    next(err);
  }
});

ridesRouter.get("/history", (req: AuthedRequest, res) => {
  res.json(listRidesForUser(req.userId!));
});

ridesRouter.get("/:id", (req: AuthedRequest, res) => {
  const ride = store.rides.get(req.params.id);
  if (!ride || ride.userId !== req.userId) {
    res.status(404).json({ error: "ride not found" });
    return;
  }
  res.json(ride);
});

ridesRouter.get("/:id/track", (req: AuthedRequest, res) => {
  const ride = store.rides.get(req.params.id);
  if (!ride || ride.userId !== req.userId) {
    res.status(404).json({ error: "ride not found" });
    return;
  }
  // Simulated progression: time-based driver approach, then trip, then complete
  const elapsedSec = (Date.now() - new Date(ride.startedAt).getTime()) / 1000;
  let status = ride.status;
  let driverDistanceKm = 0;
  if (status === "booked" && elapsedSec < 30) {
    driverDistanceKm = Math.max(0.1, 2 - (elapsedSec / 30) * 2);
  } else if (status === "booked" && elapsedSec >= 30) {
    status = "ongoing";
    ride.status = "ongoing";
  }
  if (status === "ongoing" && elapsedSec > 120) {
    setRideStatus(ride.id, "completed");
    // award rewards
    const user = store.users.get(ride.userId);
    if (user) {
      user.rewardsPoints += ride.pointsEarned;
      const entry: RewardsEntry = {
        id: uuid(),
        rideId: ride.id,
        pointsDelta: ride.pointsEarned,
        reason: `Ride with ${ride.provider}`,
        balanceAfter: user.rewardsPoints,
        createdAt: new Date().toISOString(),
      };
      const list = store.rewardsLedger.get(user.id) || [];
      list.unshift(entry);
      store.rewardsLedger.set(user.id, list);
    }
  }
  res.json({
    ride: store.rides.get(ride.id),
    driverDistanceKm: Math.round(driverDistanceKm * 10) / 10,
    elapsedSeconds: Math.round(elapsedSec),
  });
});

ridesRouter.post("/:id/cancel", (req: AuthedRequest, res) => {
  const ride = store.rides.get(req.params.id);
  if (!ride || ride.userId !== req.userId) {
    res.status(404).json({ error: "ride not found" });
    return;
  }
  if (ride.status === "completed" || ride.status === "cancelled") {
    res.status(400).json({ error: "ride already ended" });
    return;
  }
  setRideStatus(ride.id, "cancelled");
  res.json(ride);
});

const ratingSchema = z.object({
  rating: z.number().min(1).max(5),
  feedback: z.string().max(500).optional(),
});

ridesRouter.post("/:id/rate", (req: AuthedRequest, res, next) => {
  try {
    const ride = store.rides.get(req.params.id);
    if (!ride || ride.userId !== req.userId) {
      res.status(404).json({ error: "ride not found" });
      return;
    }
    const input = ratingSchema.parse(req.body);
    ride.rating = input.rating;
    ride.feedback = input.feedback;
    res.json(ride);
  } catch (err) {
    next(err);
  }
});

ridesRouter.post("/:id/sos", (req: AuthedRequest, res) => {
  const ride = store.rides.get(req.params.id);
  if (!ride || ride.userId !== req.userId) {
    res.status(404).json({ error: "ride not found" });
    return;
  }
  console.warn(`[SOS] user=${req.userId} ride=${ride.id} at ${new Date().toISOString()}`);
  const user = store.users.get(req.userId!);
  res.json({
    dispatched: true,
    notifiedContacts: user?.emergencyContacts || [],
    emergencyNumber: "112",
  });
});
