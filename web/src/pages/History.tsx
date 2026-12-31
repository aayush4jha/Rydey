import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Ride } from "@rydey/shared";
import { api } from "../lib/api";
import { providerLabel, relativeTime, rupee } from "../lib/format";

export default function History() {
  const [rides, setRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .rideHistory()
      .then(setRides)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">My rides</h1>
      {loading && <div className="text-neutral-500">Loading…</div>}
      {!loading && rides.length === 0 && (
        <div className="card p-8 text-center text-neutral-500">
          No rides yet. <Link to="/app" className="text-brand-600">Book your first ride →</Link>
        </div>
      )}
      <div className="space-y-2">
        {rides.map((ride) => (
          <Link
            key={ride.id}
            to={`/app/rides/${ride.id}`}
            className="card p-4 flex items-center justify-between hover:bg-neutral-50"
          >
            <div>
              <div className="text-xs text-neutral-500">
                {relativeTime(ride.startedAt)} · {providerLabel(ride.provider)}
              </div>
              <div className="font-medium">
                {ride.pickup.label} → {ride.drop.label}
              </div>
              <div className="text-xs mt-1">
                <span
                  className={`tag ${
                    ride.status === "completed"
                      ? "bg-brand-100 text-brand-700"
                      : ride.status === "cancelled"
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {ride.status}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold">{rupee(ride.fareFinal ?? ride.fareEstimate)}</div>
              {ride.pointsEarned > 0 && (
                <div className="text-xs text-brand-600">+{ride.pointsEarned} pts</div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
