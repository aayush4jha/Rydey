import { useEffect, useState } from "react";
import type { RewardsEntry } from "@rydey/shared";
import { api } from "../lib/api";
import { relativeTime } from "../lib/format";

export default function Rewards() {
  const [points, setPoints] = useState(0);
  const [history, setHistory] = useState<RewardsEntry[]>([]);
  const [offers, setOffers] = useState<Array<{ id: string; title: string; cost: number }>>([]);
  const [voucher, setVoucher] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    refresh();
    api.offers().then(setOffers);
  }, []);

  async function refresh() {
    const b = await api.rewardsBalance();
    setPoints(b.points);
    setHistory(b.history);
  }

  async function redeem(id: string) {
    setError("");
    try {
      const r = await api.redeem(id);
      setVoucher(r.voucherCode);
      await refresh();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="card p-6 bg-gradient-to-br from-brand-500 to-brand-700 text-white">
        <div className="text-sm opacity-80">Rydey Points</div>
        <div className="text-5xl font-bold mt-1">{points.toLocaleString("en-IN")}</div>
        <div className="text-sm mt-2 opacity-90">Earn 1 point per ₹10 spent.</div>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}
      {voucher && (
        <div className="card p-4 bg-brand-50 border-brand-200">
          Voucher: <span className="font-mono font-bold">{voucher}</span>
        </div>
      )}

      <div>
        <h2 className="font-semibold mb-2">Redeem offers</h2>
        <div className="space-y-2">
          {offers.map((o) => (
            <div key={o.id} className="card p-4 flex items-center justify-between">
              <div>
                <div className="font-medium">{o.title}</div>
                <div className="text-xs text-neutral-500">{o.cost} points</div>
              </div>
              <button
                disabled={points < o.cost}
                onClick={() => redeem(o.id)}
                className="btn-primary disabled:opacity-50"
              >
                Redeem
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-semibold mb-2">History</h2>
        {history.length === 0 && (
          <div className="text-sm text-neutral-500">No activity yet.</div>
        )}
        <div className="space-y-2">
          {history.map((h) => (
            <div key={h.id} className="card p-3 flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">{h.reason}</div>
                <div className="text-xs text-neutral-500">{relativeTime(h.createdAt)}</div>
              </div>
              <div
                className={`font-bold ${
                  h.pointsDelta >= 0 ? "text-brand-600" : "text-neutral-700"
                }`}
              >
                {h.pointsDelta > 0 ? "+" : ""}
                {h.pointsDelta}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
