import { v4 as uuid } from "uuid";
import type { Location, Quote, VehicleType } from "@rydey/shared";
import {
  CO2_PER_KM,
  ProviderAdapter,
  haversineKm,
  routeSeed,
  seededRandom,
  timeSurge,
} from "./base";

const RAPIDO_VEHICLES: Array<{ type: VehicleType; label: string; ratePerKm: number; base: number }> = [
  { type: "bike", label: "Rapido Bike", ratePerKm: 7, base: 15 },
  { type: "auto", label: "Rapido Auto", ratePerKm: 11, base: 22 },
  { type: "mini", label: "Rapido Cab", ratePerKm: 14, base: 48 },
];

export const rapidoAdapter: ProviderAdapter = {
  name: "rapido",
  async fetchQuotes(pickup: Location, drop: Location): Promise<Quote[]> {
    const distance = Math.max(1, haversineKm(pickup, drop));
    const rand = seededRandom(routeSeed(pickup, drop) + 3);
    const surge = timeSurge() * (0.85 + rand() * 0.2);
    return RAPIDO_VEHICLES.map((v) => {
      const baseFare = v.base + distance * v.ratePerKm;
      const fare = Math.round(baseFare * surge);
      const durationMinutes = Math.round(
        distance * (v.type === "bike" ? 2.0 : 2.4) + rand() * 4,
      );
      return {
        id: uuid(),
        provider: "rapido",
        vehicleType: v.type,
        displayName: v.label,
        fare,
        baseFare: Math.round(baseFare),
        surgeMultiplier: Math.round(surge * 100) / 100,
        etaMinutes: Math.max(1, Math.round(2 + rand() * 7)),
        durationMinutes,
        distanceKm: Math.round(distance * 10) / 10,
        co2Kg: Math.round(distance * CO2_PER_KM[v.type] * 100) / 100,
        tags: [],
        expiresAt: new Date(Date.now() + 60_000).toISOString(),
      } satisfies Quote;
    });
  },
};
