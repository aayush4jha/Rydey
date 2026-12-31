import { Router } from "express";
import { v4 as uuid } from "uuid";
import { z } from "zod";
import type { RewardsEntry } from "@rydey/shared";
import { store } from "../data/store";
import { AuthedRequest, requireAuth } from "../middleware/auth";

export const rewardsRouter = Router();

rewardsRouter.use(requireAuth);

rewardsRouter.get("/balance", (req: AuthedRequest, res) => {
  const user = store.users.get(req.userId!);
  if (!user) {
    res.status(404).json({ error: "user not found" });
    return;
  }
  res.json({
    points: user.rewardsPoints,
    history: store.rewardsLedger.get(user.id) || [],
  });
});

const offers = [
  { id: "OFF1", title: "₹50 off next ride", cost: 500 },
  { id: "OFF2", title: "₹100 off next ride", cost: 900 },
  { id: "OFF3", title: "Free upgrade to Premium", cost: 1500 },
];

rewardsRouter.get("/offers", (_req, res) => {
  res.json(offers);
});

const redeemSchema = z.object({ offerId: z.string() });

rewardsRouter.post("/redeem", (req: AuthedRequest, res, next) => {
  try {
    const input = redeemSchema.parse(req.body);
    const offer = offers.find((o) => o.id === input.offerId);
    const user = store.users.get(req.userId!);
    if (!offer) {
      res.status(404).json({ error: "offer not found" });
      return;
    }
    if (!user) {
      res.status(404).json({ error: "user not found" });
      return;
    }
    if (user.rewardsPoints < offer.cost) {
      res.status(400).json({ error: "insufficient points" });
      return;
    }
    user.rewardsPoints -= offer.cost;
    const entry: RewardsEntry = {
      id: uuid(),
      pointsDelta: -offer.cost,
      reason: `Redeemed: ${offer.title}`,
      balanceAfter: user.rewardsPoints,
      createdAt: new Date().toISOString(),
    };
    const list = store.rewardsLedger.get(user.id) || [];
    list.unshift(entry);
    store.rewardsLedger.set(user.id, list);
    res.json({ entry, voucherCode: `RYDEY-${Math.random().toString(36).slice(2, 8).toUpperCase()}` });
  } catch (err) {
    next(err);
  }
});
