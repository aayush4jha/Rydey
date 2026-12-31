import { v4 as uuid } from "uuid";
import type { Driver, Quote, Ride, RideStatus } from "@rydey/shared";
import { store } from "../data/store";

const DRIVER_NAMES = [
  "Rohan Mehta",
  "Suresh Kumar",
  "Ayesha Khan",
  "Vikas Rao",
  "Deepa Iyer",
  "Harpreet Singh",
];

const VEHICLE_MODELS: Record<string, string[]> = {
  bike: ["Honda Activa", "TVS Jupiter", "Royal Enfield 350"],
  auto: ["Bajaj RE", "Piaggio Ape"],
  mini: ["Maruti Swift", "Hyundai Grand i10", "Tata Tiago"],
  sedan: ["Honda City", "Maruti Ciaz", "Hyundai Verna"],
  premium: ["Toyota Innova Crysta", "Honda Civic"],
  ev: ["Tata Nexon EV", "MG ZS EV"],
};

function randomDriver(vehicleType: string): Driver {
  const pick = <T>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
  const name = pick(DRIVER_NAMES);
  const model = pick(VEHICLE_MODELS[vehicleType] || VEHICLE_MODELS.mini);
  const states = ["KA", "MH", "DL", "TN", "TS"];
  const plate = `${pick(states)} ${String(Math.floor(10 + Math.random() * 89))} ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))} ${String(1000 + Math.floor(Math.random() * 8999))}`;
  return {
    name,
    phoneMasked: `+91 ***** *${String(Math.floor(1000 + Math.random() * 8999))}`,
    vehicleNumber: plate,
    vehicleModel: model,
    rating: Math.round((4 + Math.random()) * 10) / 10,
  };
}

export function createRideFromQuote(userId: string, quote: Quote, pickup: Ride["pickup"], drop: Ride["drop"]): Ride {
  const ride: Ride = {
    id: uuid(),
    userId,
    provider: quote.provider,
    vehicleType: quote.vehicleType,
    pickup,
    drop,
    status: "booked",
    fareEstimate: quote.fare,
    driver: randomDriver(quote.vehicleType),
    startedAt: new Date().toISOString(),
    co2Kg: quote.co2Kg,
    pointsEarned: 0,
  };
  store.rides.set(ride.id, ride);
  return ride;
}

export function setRideStatus(rideId: string, status: RideStatus): Ride | null {
  const ride = store.rides.get(rideId);
  if (!ride) return null;
  ride.status = status;
  if (status === "completed") {
    ride.endedAt = new Date().toISOString();
    ride.fareFinal = ride.fareEstimate;
    ride.pointsEarned = Math.round(ride.fareEstimate / 10);
  }
  if (status === "cancelled") {
    ride.endedAt = new Date().toISOString();
  }
  return ride;
}

export function listRidesForUser(userId: string): Ride[] {
  return [...store.rides.values()]
    .filter((r) => r.userId === userId)
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
}
