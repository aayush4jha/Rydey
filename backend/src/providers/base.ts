import type { Location, Provider, Quote, VehicleType } from "@rydey/shared";

export interface ProviderAdapter {
  readonly name: Provider;
  fetchQuotes(pickup: Location, drop: Location): Promise<Quote[]>;
}

export function haversineKm(a: Location, b: Location): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Deterministic hash so same route yields stable-ish prices between calls
export function routeSeed(a: Location, b: Location): number {
  const s = `${a.lat.toFixed(3)},${a.lng.toFixed(3)}->${b.lat.toFixed(3)},${b.lng.toFixed(3)}`;
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function seededRandom(seed: number): () => number {
  let s = seed || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

// Time-of-day surge: higher during 8-10am and 6-9pm
export function timeSurge(): number {
  const h = new Date().getHours();
  if (h >= 8 && h <= 10) return 1.3;
  if (h >= 18 && h <= 21) return 1.5;
  if (h >= 23 || h <= 4) return 1.2;
  return 1.0;
}

export const CO2_PER_KM: Record<VehicleType, number> = {
  bike: 0.05,
  auto: 0.08,
  mini: 0.12,
  sedan: 0.15,
  premium: 0.21,
  ev: 0.02,
};
