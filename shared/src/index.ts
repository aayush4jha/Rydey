export type Provider = "ola" | "uber" | "rapido";

export type VehicleType =
  | "bike"
  | "auto"
  | "mini"
  | "sedan"
  | "premium"
  | "ev";

export type RideStatus =
  | "searching"
  | "booked"
  | "ongoing"
  | "completed"
  | "cancelled";

export interface Location {
  label: string;
  address: string;
  lat: number;
  lng: number;
}

export interface SavedLocation extends Location {
  id: string;
  tag: "home" | "work" | "custom";
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  photoUrl?: string;
  savedLocations: SavedLocation[];
  emergencyContacts: { name: string; phone: string }[];
  rewardsPoints: number;
  createdAt: string;
}

export interface Quote {
  id: string;
  provider: Provider;
  vehicleType: VehicleType;
  displayName: string;
  fare: number;
  baseFare: number;
  surgeMultiplier: number;
  etaMinutes: number;
  durationMinutes: number;
  distanceKm: number;
  co2Kg: number;
  tags: Array<"cheapest" | "fastest" | "greenest">;
  expiresAt: string;
}

export interface QuoteRequest {
  pickup: Location;
  drop: Location;
}

export interface QuoteResponse {
  quotes: Quote[];
  requestId: string;
  historicalAverage: number;
}

export interface Driver {
  name: string;
  phoneMasked: string;
  vehicleNumber: string;
  vehicleModel: string;
  rating: number;
  photoUrl?: string;
}

export interface Ride {
  id: string;
  userId: string;
  provider: Provider;
  vehicleType: VehicleType;
  pickup: Location;
  drop: Location;
  status: RideStatus;
  fareEstimate: number;
  fareFinal?: number;
  driver?: Driver;
  startedAt: string;
  endedAt?: string;
  rating?: number;
  feedback?: string;
  co2Kg: number;
  pointsEarned: number;
}

export interface BookRequest {
  quoteId: string;
  paymentMethod: "upi" | "card" | "wallet" | "cash";
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface PriceAlert {
  id: string;
  userId: string;
  from: Location;
  to: Location;
  threshold: number;
  active: boolean;
  createdAt: string;
}

export interface RewardsEntry {
  id: string;
  rideId?: string;
  pointsDelta: number;
  reason: string;
  balanceAfter: number;
  createdAt: string;
}
