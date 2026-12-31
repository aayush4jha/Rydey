import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof ZodError) {
    res.status(400).json({ error: "validation failed", details: err.issues });
    return;
  }
  console.error("[unhandled]", err);
  res.status(500).json({ error: "internal server error" });
}
