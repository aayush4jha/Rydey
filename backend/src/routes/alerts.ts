import { Router } from "express";
import { v4 as uuid } from "uuid";
import { z } from "zod";
import type { PriceAlert } from "@rydey/shared";
import { store } from "../data/store";
import { AuthedRequest, requireAuth } from "../middleware/auth";

export const alertsRouter = Router();

alertsRouter.use(requireAuth);

const createSchema = z.object({
  from: z.object({
    label: z.string(),
    address: z.string(),
    lat: z.number(),
    lng: z.number(),
  }),
  to: z.object({
    label: z.string(),
    address: z.string(),
    lat: z.number(),
    lng: z.number(),
  }),
  threshold: z.number().positive(),
});

alertsRouter.get("/", (req: AuthedRequest, res) => {
  const list = [...store.alerts.values()].filter((a) => a.userId === req.userId);
  res.json(list);
});

alertsRouter.post("/", (req: AuthedRequest, res, next) => {
  try {
    const input = createSchema.parse(req.body);
    const alert: PriceAlert = {
      id: uuid(),
      userId: req.userId!,
      from: input.from,
      to: input.to,
      threshold: input.threshold,
      active: true,
      createdAt: new Date().toISOString(),
    };
    store.alerts.set(alert.id, alert);
    res.status(201).json(alert);
  } catch (err) {
    next(err);
  }
});

alertsRouter.delete("/:id", (req: AuthedRequest, res) => {
  const alert = store.alerts.get(req.params.id);
  if (!alert || alert.userId !== req.userId) {
    res.status(404).json({ error: "alert not found" });
    return;
  }
  store.alerts.delete(alert.id);
  res.status(204).end();
});
