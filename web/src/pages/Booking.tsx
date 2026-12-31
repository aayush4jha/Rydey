import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import type { Ride } from "@rydey/shared";
import { api } from "../lib/api";
import { providerLabel, rupee } from "../lib/format";

export default function Booking() {
  const { rideId } = useParams();
  const navigate = useNavigate();
  const [ride, setRide] = useState<Ride | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!rideId) return;
    api.ride(rideId).then(setRide).catch((e) => setError((e as Error).message));
  }, [rideId]);

  if (error) {
    return <div className="text-red-600">{error}</div>;
  }
  if (!ride) {
    return <div className="text-neutral-500">Loading booking…</div>;
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="card p-6 text-center">
        <div className="mx-auto w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            className="w-8 h-8 text-brand-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="mt-4 text-xl font-bold">Ride booked!</h1>
        <p className="text-sm text-neutral-500">
          {providerLabel(ride.provider)} · {rupee(ride.fareEstimate)}
        </p>
      </div>

      <div className="card p-5 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-neutral-200" />
          <div>
            <div className="font-semibold">{ride.driver?.name}</div>
            <div className="text-sm text-neutral-500">
              {ride.driver?.vehicleModel} · {ride.driver?.vehicleNumber}
            </div>
            <div className="text-sm">★ {ride.driver?.rating}</div>
          </div>
        </div>
        <div className="pt-3 border-t border-neutral-200 text-sm text-neutral-600">
          Contact (masked): {ride.driver?.phoneMasked}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => navigate(`/app/track/${ride.id}`)}
          className="btn-primary flex-1"
        >
          Track driver
        </button>
        <Link to="/app/rides" className="btn-outline flex-1 text-center">
          My rides
        </Link>
      </div>
    </div>
  );
}
