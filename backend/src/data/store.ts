import type {
  User,
  Ride,
  Quote,
  PriceAlert,
  RewardsEntry,
} from "@rydey/shared";

interface StoredUser extends User {
  passwordHash: string;
}

class InMemoryStore {
  users = new Map<string, StoredUser>();
  usersByEmail = new Map<string, string>();
  rides = new Map<string, Ride>();
  quotes = new Map<string, Quote>();
  alerts = new Map<string, PriceAlert>();
  rewardsLedger = new Map<string, RewardsEntry[]>();
}

export const store = new InMemoryStore();
