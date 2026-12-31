import { Router } from "express";
import { v4 as uuid } from "uuid";
import { z } from "zod";
import { store } from "../data/store";
import { AuthedRequest, requireAuth } from "../middleware/auth";

export const userRouter = Router();

userRouter.use(requireAuth);

userRouter.get("/me", (req: AuthedRequest, res) => {
  const user = store.users.get(req.userId!);
  if (!user) {
    res.status(404).json({ error: "user not found" });
    return;
  }
  const { passwordHash, ...safe } = user;
  res.json(safe);
});

const savedLocationSchema = z.object({
  tag: z.enum(["home", "work", "custom"]),
  label: z.string().min(1),
  address: z.string().min(1),
  lat: z.number(),
  lng: z.number(),
});

userRouter.post("/me/locations", (req: AuthedRequest, res, next) => {
  try {
    const input = savedLocationSchema.parse(req.body);
    const user = store.users.get(req.userId!);
    if (!user) {
      res.status(404).json({ error: "user not found" });
      return;
    }
    const loc = { id: uuid(), ...input };
    user.savedLocations.push(loc);
    res.status(201).json(loc);
  } catch (err) {
    next(err);
  }
});

userRouter.delete("/me/locations/:id", (req: AuthedRequest, res) => {
  const user = store.users.get(req.userId!);
  if (!user) {
    res.status(404).json({ error: "user not found" });
    return;
  }
  const before = user.savedLocations.length;
  user.savedLocations = user.savedLocations.filter((l) => l.id !== req.params.id);
  if (user.savedLocations.length === before) {
    res.status(404).json({ error: "location not found" });
    return;
  }
  res.status(204).end();
});

const emergencyContactSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(5),
});

userRouter.post("/me/emergency-contacts", (req: AuthedRequest, res, next) => {
  try {
    const input = emergencyContactSchema.parse(req.body);
    const user = store.users.get(req.userId!);
    if (!user) {
      res.status(404).json({ error: "user not found" });
      return;
    }
    user.emergencyContacts.push(input);
    res.status(201).json(input);
  } catch (err) {
    next(err);
  }
});
