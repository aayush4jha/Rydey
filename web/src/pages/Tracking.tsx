import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Ride } from "@rydey/shared";
import MiniMap from "../components/MiniMap";
import { api } from "../lib/api";
import { providerLabel, rupee } from "../lib/format";

export default function Tracking() {
  const { rideId } = useParams();
  const navigate = useNavigate();
  const [ride, setRide] = useState<Ride | null>(null);
  const [driverDistanceKm, setDriverDistanceKm] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState("");
  const [sosMessage, setSosMessage] = useState("");

  useEffect(() => {
    if (!rideId) return;
    let active = true;
    const tick = async () => {
      try {
        const r = await api.track(rideId);
        if (!active) return;
        setRide(r.ride);
        setDriverDistanceKm(r.driverDistanceKm);
        setElapsed(r.elapsedSeconds);
      } catch (e) {
        if (active) setError((e as Error).message);
      }
    };
    tick();
    const id = setInterval(tick, 3000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [rideId]);

  async function onCancel() {
    if (!rideId) return;
    if (!confirm("Cancel this ride? A fee may apply.")) return;
    try {
      const r = await api.cancel(rideId);
      setRide(r);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function onSos() {
    if (!rideId) return;
    try {
      const r = await api.sos(rideId);
      setSosMessage(
        `SOS dispatched. ${r.notifiedContacts.length} contact(s) notified. Emergency line: ${r.emergencyNumber}.`,
      );
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (error) return <div className="text-red-600">{error}</div>;
  if (!ride) return <div className="text-neutral-500">Loading tracking…</div>;

  const progress =
    ride.status === "booked" ? Math.max(0.05, 1 - driverDistanceKm / 2) : 1 + Math.min(1, elapsed / 120 - 0.25);

  return (
    <div className="max-w-4xl mx-auto grid md:grid-cols-[1fr_320px] gap-6">
      <MiniMap
        pickup={ride.pickup}
        drop={ride.drop}
        driverProgress={progress}
        className="aspect-square md:aspect-auto md:min-h-[480px] w-full"
      />

      <aside className="space-y-4">
        <div className="card p-4">
          <div className="text-xs uppercase tracking-wide text-neutral-500 mb-1">
            Status
          </div>
          <div className="text-xl font-bold capitalize">{ride.status}</div>
          {ride.status === "booked" && (
            <div className="text-sm text-neutral-600 mt-1">
              Driver is {driverDistanceKm.toFixed(1)} km away.
            </div>
          )}
          {ride.status === "ongoing" && (
            <div className="text-sm text-neutral-600 mt-1">
              On the way to {ride.drop.label}.
            </div>
          )}
          {ride.status === "completed" && (
            <div className="text-sm text-neutral-600 mt-1">
              Trip finished. {ride.pointsEarned} reward points earned.
            </div>
          )}
        </div>

        <div className="card p-4 space-y-2">
          <div className="font-semibold">{providerLabel(ride.provider)} · {ride.vehicleType}</div>
          <div className="text-sm text-neutral-500">
            {ride.driver?.name} · ★ {ride.driver?.rating}
          </div>
          <div className="text-sm">{ride.driver?.vehicleModel} · {ride.driver?.vehicleNumber}</div>
          <div className="text-sm text-neutral-600">
            Fare: {rupee(ride.fareEstimate)}
          </div>
        </div>

        {sosMessage && (
          <div className="card p-4 bg-red-50 border-red-200 text-sm text-red-700">
            {sosMessage}
          </div>
        )}

        {ride.status !== "completed" && ride.status !== "cancelled" && (
          <div className="flex flex-col gap-2">
            <button onClick={onSos} className="btn bg-red-600 text-white hover:bg-red-700">
              🚨 SOS
            </button>
            <button onClick={onCancel} className="btn-outline">
              Cancel ride
            </button>
          </div>
        )}

        {ride.status === "completed" && (
          <button
            onClick={() => navigate(`/app/rides/${ride.id}`)}
            className="btn-primary w-full"
          >
            Rate ride
          </button>
        )}
      </aside>
    </div>
  );
}
