import type {
  AuthResponse,
  BookRequest,
  Location,
  PriceAlert,
  QuoteResponse,
  Ride,
  RewardsEntry,
  User,
} from "@rydey/shared";

const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined) || "http://localhost:4000";

function getToken(): string | null {
  return localStorage.getItem("rydey.token");
}

export function setToken(token: string | null) {
  if (token) localStorage.setItem("rydey.token", token);
  else localStorage.removeItem("rydey.token");
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");
  const token = getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  signup(body: { name: string; email: string; password: string; phone?: string }) {
    return request<AuthResponse>("/auth/signup", {
      method: "POST",
      body: JSON.stringify(body),
    });
  },
  login(body: { email: string; password: string }) {
    return request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    });
  },
  demoLogin(email?: string) {
    return request<AuthResponse>("/auth/demo", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  },
  me() {
    return request<User>("/users/me");
  },
  quotes(pickup: Location, drop: Location) {
    return request<QuoteResponse>("/rides/quote", {
      method: "POST",
      body: JSON.stringify({ pickup, drop }),
    });
  },
  predict(pickup: Location, drop: Location, inMinutes = 60) {
    return request<{
      distanceKm: number;
      currentEstimate: number;
      predictedEstimate: number;
      predictedSurge: number;
      recommendation: string;
    }>("/rides/predict", {
      method: "POST",
      body: JSON.stringify({ pickup, drop, inMinutes }),
    });
  },
  book(body: BookRequest & { pickup: Location; drop: Location }) {
    return request<Ride>("/rides/book", {
      method: "POST",
      body: JSON.stringify(body),
    });
  },
  rideHistory() {
    return request<Ride[]>("/rides/history");
  },
  ride(id: string) {
    return request<Ride>(`/rides/${id}`);
  },
  track(id: string) {
    return request<{ ride: Ride; driverDistanceKm: number; elapsedSeconds: number }>(
      `/rides/${id}/track`,
    );
  },
  cancel(id: string) {
    return request<Ride>(`/rides/${id}/cancel`, { method: "POST" });
  },
  rate(id: string, rating: number, feedback?: string) {
    return request<Ride>(`/rides/${id}/rate`, {
      method: "POST",
      body: JSON.stringify({ rating, feedback }),
    });
  },
  sos(id: string) {
    return request<{ dispatched: boolean; notifiedContacts: { name: string; phone: string }[]; emergencyNumber: string }>(
      `/rides/${id}/sos`,
      { method: "POST" },
    );
  },
  rewardsBalance() {
    return request<{ points: number; history: RewardsEntry[] }>("/rewards/balance");
  },
  offers() {
    return request<Array<{ id: string; title: string; cost: number }>>("/rewards/offers");
  },
  redeem(offerId: string) {
    return request<{ entry: RewardsEntry; voucherCode: string }>(
      "/rewards/redeem",
      { method: "POST", body: JSON.stringify({ offerId }) },
    );
  },
  listAlerts() {
    return request<PriceAlert[]>("/price-alerts");
  },
  createAlert(body: { from: Location; to: Location; threshold: number }) {
    return request<PriceAlert>("/price-alerts", {
      method: "POST",
      body: JSON.stringify(body),
    });
  },
  deleteAlert(id: string) {
    return request<void>(`/price-alerts/${id}`, { method: "DELETE" });
  },
};
