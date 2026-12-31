import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Location } from "@rydey/shared";
import PlacePicker from "../components/PlacePicker";
import { PLACES } from "../lib/places";
import { api } from "../lib/api";
import { rupee } from "../lib/format";

export default function Home() {
  const navigate = useNavigate();
  const [pickup, setPickup] = useState<Location | null>(PLACES[0]);
  const [drop, setDrop] = useState<Location | null>(null);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");
  const [prediction, setPrediction] = useState<{
    currentEstimate: number;
    predictedEstimate: number;
    recommendation: string;
  } | null>(null);

  async function onCompare() {
    if (!pickup || !drop) {
      setError("Pick both pickup and drop locations.");
      return;
    }
    setError("");
    setSearching(true);
    try {
      sessionStorage.setItem("rydey.lastRoute", JSON.stringify({ pickup, drop }));
      navigate("/app/compare");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSearching(false);
    }
  }

  async function onPredict() {
    if (!pickup || !drop) return;
    const p = await api.predict(pickup, drop, 60);
    setPrediction(p);
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Where to?</h1>
        <p className="text-sm text-neutral-500">
          Compare Ola, Uber, and Rapido in one tap.
        </p>
      </div>

      <div className="card p-5 space-y-4">
        <PlacePicker
          label="Pickup"
          value={pickup}
          onChange={setPickup}
          placeholder="Current location"
        />
        <PlacePicker
          label="Drop"
          value={drop}
          onChange={setDrop}
          placeholder="Search destination"
        />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <div className="flex gap-2">
          <button
            className="btn-primary flex-1"
            onClick={onCompare}
            disabled={searching}
          >
            {searching ? "Searching…" : "Compare rides"}
          </button>
          <button
            type="button"
            className="btn-outline"
            disabled={!pickup || !drop}
            onClick={onPredict}
          >
            Predict fare
          </button>
        </div>
      </div>

      {prediction && (
        <div className="card p-5">
          <div className="text-sm font-semibold mb-2">Fare prediction (next hour)</div>
          <div className="flex items-center gap-6">
            <div>
              <div className="text-xs text-neutral-500">Now</div>
              <div className="text-xl font-bold">{rupee(prediction.currentEstimate)}</div>
            </div>
            <div className="text-neutral-400">→</div>
            <div>
              <div className="text-xs text-neutral-500">In 60 min</div>
              <div className="text-xl font-bold">
                {rupee(prediction.predictedEstimate)}
              </div>
            </div>
          </div>
          <div className="mt-3 text-sm text-brand-700 font-medium">
            {prediction.recommendation}
          </div>
        </div>
      )}

      <div>
        <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2">
          Quick picks
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {PLACES.slice(0, 6).map((p) => (
            <button
              key={p.label}
              onClick={() => setDrop(p)}
              className="card p-3 text-left hover:bg-neutral-50"
            >
              <div className="font-medium text-sm">{p.label}</div>
              <div className="text-xs text-neutral-500 truncate">{p.address}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
