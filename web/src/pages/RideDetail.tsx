import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Ride } from "@rydey/shared";
import { api } from "../lib/api";
import { providerLabel, relativeTime, rupee } from "../lib/format";

export default function RideDetail() {
  const { rideId } = useParams();
  const [ride, setRide] = useState<Ride | null>(null);
  const [error, setError] = useState("");
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!rideId) return;
    api.ride(rideId).then(setRide).catch((e) => setError((e as Error).message));
  }, [rideId]);

  async function onRate() {
    if (!rideId || !rating) return;
    setSaving(true);
    try {
      const r = await api.rate(rideId, rating, feedback || undefined);
      setRide(r);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  if (error) return <div className="text-red-600">{error}</div>;
  if (!ride) return <div className="text-neutral-500">Loading ride…</div>;

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <Link to="/app/rides" className="text-sm text-brand-600">
        ← Back
      </Link>
      <div className="card p-5">
        <div className="text-xs text-neutral-500">
          {relativeTime(ride.startedAt)} · {providerLabel(ride.provider)}
        </div>
        <h1 className="text-xl font-bold">
          {ride.pickup.label} → {ride.drop.label}
        </h1>
        <div className="mt-2 text-sm text-neutral-600">
          {ride.pickup.address} — {ride.drop.address}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4">
          <div className="text-xs text-neutral-500">Fare</div>
          <div className="text-lg font-bold">{rupee(ride.fareFinal ?? ride.fareEstimate)}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-neutral-500">Status</div>
          <div className="text-lg font-bold capitalize">{ride.status}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-neutral-500">CO₂</div>
          <div className="text-lg font-bold">{ride.co2Kg} kg</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-neutral-500">Rewards earned</div>
          <div className="text-lg font-bold">+{ride.pointsEarned} pts</div>
        </div>
      </div>

      {ride.driver && (
        <div className="card p-4">
          <div className="font-semibold mb-2">Driver</div>
          <div className="text-sm">{ride.driver.name} · ★ {ride.driver.rating}</div>
          <div className="text-sm text-neutral-500">
            {ride.driver.vehicleModel} · {ride.driver.vehicleNumber}
          </div>
        </div>
      )}

      {ride.status === "completed" && !ride.rating && (
        <div className="card p-5">
          <div className="font-semibold mb-3">Rate your trip</div>
          <div className="flex gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setRating(n)}
                className={`w-10 h-10 rounded-full text-xl ${
                  n <= rating ? "bg-amber-400 text-white" : "bg-neutral-100"
                }`}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            className="input"
            rows={3}
            placeholder="Optional feedback"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
          <button
            disabled={!rating || saving}
            onClick={onRate}
            className="btn-primary w-full mt-3"
          >
            {saving ? "Submitting…" : "Submit rating"}
          </button>
        </div>
      )}

      {ride.rating && (
        <div className="card p-4">
          <div className="font-semibold">Your rating</div>
          <div className="text-amber-500">{"★".repeat(ride.rating)}</div>
          {ride.feedback && <div className="text-sm text-neutral-600 mt-1">{ride.feedback}</div>}
        </div>
      )}
    </div>
  );
}
