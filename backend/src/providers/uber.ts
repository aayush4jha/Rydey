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

const UBER_VEHICLES: Array<{ type: VehicleType; label: string; ratePerKm: number; base: number }> = [
  { type: "auto", label: "Uber Auto", ratePerKm: 13, base: 30 },
  { type: "mini", label: "UberGo", ratePerKm: 16, base: 55 },
  { type: "sedan", label: "Uber Premier", ratePerKm: 20, base: 85 },
  { type: "ev", label: "Uber Green", ratePerKm: 17, base: 60 },
];

export const uberAdapter: ProviderAdapter = {
  name: "uber",
  async fetchQuotes(pickup: Location, drop: Location): Promise<Quote[]> {
    const distance = Math.max(1, haversineKm(pickup, drop));
    const rand = seededRandom(routeSeed(pickup, drop) + 2);
    const surge = timeSurge() * (0.9 + rand() * 0.25);
    return UBER_VEHICLES.map((v) => {
      const baseFare = v.base + distance * v.ratePerKm;
      const fare = Math.round(baseFare * surge);
      const durationMinutes = Math.round(distance * 2.3 + rand() * 5);
      return {
        id: uuid(),
        provider: "uber",
        vehicleType: v.type,
        displayName: v.label,
        fare,
        baseFare: Math.round(baseFare),
        surgeMultiplier: Math.round(surge * 100) / 100,
        etaMinutes: Math.max(2, Math.round(3 + rand() * 9)),
        durationMinutes,
        distanceKm: Math.round(distance * 10) / 10,
        co2Kg: Math.round(distance * CO2_PER_KM[v.type] * 100) / 100,
        tags: [],
        expiresAt: new Date(Date.now() + 60_000).toISOString(),
      } satisfies Quote;
    });
  },
};
