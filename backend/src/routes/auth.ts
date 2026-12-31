import { Router } from "express";
import bcrypt from "bcryptjs";
import { v4 as uuid } from "uuid";
import { z } from "zod";
import type { AuthResponse, User } from "@rydey/shared";
import { store } from "../data/store";
import { signToken } from "../middleware/auth";

export const authRouter = Router();

const signupSchema = z.object({
  name: z.string().min(1).max(80),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(6),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

function stripPassword(user: { passwordHash: string } & User): User {
  const { passwordHash, ...rest } = user;
  return rest;
}

authRouter.post("/signup", async (req, res, next) => {
  try {
    const input = signupSchema.parse(req.body);
    if (store.usersByEmail.has(input.email.toLowerCase())) {
      res.status(409).json({ error: "email already registered" });
      return;
    }
    const id = uuid();
    const passwordHash = await bcrypt.hash(input.password, 10);
    const user: User & { passwordHash: string } = {
      id,
      name: input.name,
      email: input.email.toLowerCase(),
      phone: input.phone,
      savedLocations: [],
      emergencyContacts: [],
      rewardsPoints: 0,
      createdAt: new Date().toISOString(),
      passwordHash,
    };
    store.users.set(id, user);
    store.usersByEmail.set(user.email, id);
    const token = signToken(id);
    const response: AuthResponse = { token, user: stripPassword(user) };
    res.status(201).json(response);
  } catch (err) {
    next(err);
  }
});

authRouter.post("/login", async (req, res, next) => {
  try {
    const input = loginSchema.parse(req.body);
    const id = store.usersByEmail.get(input.email.toLowerCase());
    const user = id ? store.users.get(id) : null;
    if (!user) {
      res.status(401).json({ error: "invalid credentials" });
      return;
    }
    const ok = await bcrypt.compare(input.password, user.passwordHash);
    if (!ok) {
      res.status(401).json({ error: "invalid credentials" });
      return;
    }
    const token = signToken(user.id);
    const response: AuthResponse = { token, user: stripPassword(user) };
    res.json(response);
  } catch (err) {
    next(err);
  }
});

// Dev-only: fast demo login that auto-creates an account if missing
authRouter.post("/demo", async (req, res, next) => {
  try {
    const email = (req.body?.email as string | undefined)?.toLowerCase() || "demo@rydey.app";
    let id = store.usersByEmail.get(email);
    if (!id) {
      id = uuid();
      const passwordHash = await bcrypt.hash("demo1234", 10);
      const user: User & { passwordHash: string } = {
        id,
        name: "Demo User",
        email,
        phone: "+91 99999 00000",
        savedLocations: [],
        emergencyContacts: [{ name: "Mom", phone: "+91 99999 11111" }],
        rewardsPoints: 0,
        createdAt: new Date().toISOString(),
        passwordHash,
      };
      store.users.set(id, user);
      store.usersByEmail.set(email, id);
    }
    const user = store.users.get(id)!;
    const token = signToken(user.id);
    const response: AuthResponse = { token, user: stripPassword(user) };
    res.json(response);
  } catch (err) {
    next(err);
  }
});
