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

const OLA_VEHICLES: Array<{ type: VehicleType; label: string; ratePerKm: number; base: number }> = [
  { type: "auto", label: "Ola Auto", ratePerKm: 12, base: 25 },
  { type: "mini", label: "Ola Mini", ratePerKm: 15, base: 50 },
  { type: "sedan", label: "Ola Prime Sedan", ratePerKm: 19, base: 80 },
  { type: "premium", label: "Ola Prime Play", ratePerKm: 24, base: 120 },
];

export const olaAdapter: ProviderAdapter = {
  name: "ola",
  async fetchQuotes(pickup: Location, drop: Location): Promise<Quote[]> {
    const distance = Math.max(1, haversineKm(pickup, drop));
    const rand = seededRandom(routeSeed(pickup, drop) + 1);
    const surge = timeSurge() * (0.95 + rand() * 0.2);
    return OLA_VEHICLES.map((v) => {
      const baseFare = v.base + distance * v.ratePerKm;
      const fare = Math.round(baseFare * surge);
      const durationMinutes = Math.round(distance * 2.5 + rand() * 4);
      return {
        id: uuid(),
        provider: "ola",
        vehicleType: v.type,
        displayName: v.label,
        fare,
        baseFare: Math.round(baseFare),
        surgeMultiplier: Math.round(surge * 100) / 100,
        etaMinutes: Math.max(2, Math.round(3 + rand() * 8)),
        durationMinutes,
        distanceKm: Math.round(distance * 10) / 10,
        co2Kg: Math.round(distance * CO2_PER_KM[v.type] * 100) / 100,
        tags: [],
        expiresAt: new Date(Date.now() + 60_000).toISOString(),
      } satisfies Quote;
    });
  },
};
