import { useEffect, useState } from "react";
import type { Location, PriceAlert } from "@rydey/shared";
import PlacePicker from "../components/PlacePicker";
import { api } from "../lib/api";
import { rupee } from "../lib/format";

export default function Alerts() {
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [from, setFrom] = useState<Location | null>(null);
  const [to, setTo] = useState<Location | null>(null);
  const [threshold, setThreshold] = useState(300);
  const [error, setError] = useState("");

  useEffect(() => {
    api.listAlerts().then(setAlerts);
  }, []);

  async function create() {
    if (!from || !to) {
      setError("Select both locations.");
      return;
    }
    setError("");
    const a = await api.createAlert({ from, to, threshold });
    setAlerts([a, ...alerts]);
    setFrom(null);
    setTo(null);
  }

  async function remove(id: string) {
    await api.deleteAlert(id);
    setAlerts(alerts.filter((a) => a.id !== id));
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <h1 className="text-2xl font-bold">Price alerts</h1>
      <p className="text-sm text-neutral-500">
        We'll notify you when a saved route drops below your threshold.
      </p>

      <div className="card p-5 space-y-3">
        <PlacePicker label="From" value={from} onChange={setFrom} />
        <PlacePicker label="To" value={to} onChange={setTo} />
        <div>
          <label className="label">Threshold (₹)</label>
          <input
            type="number"
            className="input"
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            min={50}
          />
        </div>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button onClick={create} className="btn-primary w-full">
          Create alert
        </button>
      </div>

      <div className="space-y-2">
        {alerts.map((a) => (
          <div key={a.id} className="card p-4 flex items-center justify-between">
            <div>
              <div className="font-medium text-sm">
                {a.from.label} → {a.to.label}
              </div>
              <div className="text-xs text-neutral-500">
                Alert below {rupee(a.threshold)}
              </div>
            </div>
            <button
              onClick={() => remove(a.id)}
              className="text-sm text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        ))}
        {alerts.length === 0 && (
          <div className="text-sm text-neutral-500">No alerts yet.</div>
        )}
      </div>
    </div>
  );
}
