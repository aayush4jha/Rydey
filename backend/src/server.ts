import "dotenv/config";
import express from "express";
import cors from "cors";
import { authRouter } from "./routes/auth";
import { userRouter } from "./routes/users";
import { ridesRouter } from "./routes/rides";
import { rewardsRouter } from "./routes/rewards";
import { alertsRouter } from "./routes/alerts";
import { errorHandler } from "./middleware/error";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "rydey-backend", ts: new Date().toISOString() });
});

app.use("/auth", authRouter);
app.use("/users", userRouter);
app.use("/rides", ridesRouter);
app.use("/rewards", rewardsRouter);
app.use("/price-alerts", alertsRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`[rydey-backend] listening on :${PORT}`);
});
