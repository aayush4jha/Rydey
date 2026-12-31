import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { Location, Quote } from "@rydey/shared";
import MiniMap from "../components/MiniMap";
import QuoteCard from "../components/QuoteCard";
import { api } from "../lib/api";
import { rupee } from "../lib/format";

type SortKey = "price" | "eta" | "eco";

export default function Compare() {
  const navigate = useNavigate();
  const route = useMemo(() => {
    const raw = sessionStorage.getItem("rydey.lastRoute");
    return raw ? (JSON.parse(raw) as { pickup: Location; drop: Location }) : null;
  }, []);

  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [historicalAverage, setHistoricalAverage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sort, setSort] = useState<SortKey>("price");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [payment, setPayment] = useState<"upi" | "card" | "wallet" | "cash">("upi");
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    if (!route) {
      navigate("/app", { replace: true });
      return;
    }
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const r = await api.quotes(route.pickup, route.drop);
        if (cancelled) return;
        setQuotes(r.quotes);
        setHistoricalAverage(r.historicalAverage);
        setSelectedId(r.quotes[0]?.id ?? null);
      } catch (err) {
        if (!cancelled) setError((err as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [route, navigate]);

  const sorted = useMemo(() => {
    const list = [...quotes];
    if (sort === "price") list.sort((a, b) => a.fare - b.fare);
    if (sort === "eta") list.sort((a, b) => a.etaMinutes - b.etaMinutes);
    if (sort === "eco") list.sort((a, b) => a.co2Kg - b.co2Kg);
    return list;
  }, [quotes, sort]);

  async function onBook() {
    if (!route || !selectedId) return;
    setBooking(true);
    setError("");
    try {
      const ride = await api.book({
        quoteId: selectedId,
        paymentMethod: payment,
        pickup: route.pickup,
        drop: route.drop,
      });
      navigate(`/app/booking/${ride.id}`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBooking(false);
    }
  }

  if (!route) return null;

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <Link to="/app" className="text-sm text-brand-600">
        ← Change route
      </Link>

      <div className="grid md:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-4">
          <div className="card p-4">
            <div className="text-xs text-neutral-500">From</div>
            <div className="font-medium">{route.pickup.label}</div>
            <div className="text-xs text-neutral-500 mt-2">To</div>
            <div className="font-medium">{route.drop.label}</div>
          </div>

          {historicalAverage > 0 && (
            <div className="card p-4 bg-brand-50 border-brand-200">
              <div className="text-sm">
                <span className="font-semibold">Historical average:</span>{" "}
                {rupee(historicalAverage)} on this route.
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm">
            <span className="text-neutral-500">Sort by:</span>
            {(["price", "eta", "eco"] as const).map((k) => (
              <button
                key={k}
                onClick={() => setSort(k)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                  sort === k
                    ? "bg-brand-600 text-white"
                    : "bg-neutral-100 text-neutral-700"
                }`}
              >
                {k === "price" ? "Cheapest" : k === "eta" ? "Fastest" : "Greenest"}
              </button>
            ))}
          </div>

          {loading && <div className="text-sm text-neutral-500">Fetching quotes…</div>}
          {error && <div className="text-sm text-red-600">{error}</div>}

          <div className="space-y-2">
            {sorted.map((q) => (
              <QuoteCard
                key={q.id}
                quote={q}
                selected={selectedId === q.id}
                onClick={() => setSelectedId(q.id)}
              />
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <MiniMap
            pickup={route.pickup}
            drop={route.drop}
            className="aspect-square w-full"
          />
          <div className="card p-4 space-y-3">
            <div className="font-semibold">Payment method</div>
            <div className="grid grid-cols-2 gap-2">
              {(["upi", "card", "wallet", "cash"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setPayment(m)}
                  className={`py-2 rounded-lg text-xs font-medium border ${
                    payment === m
                      ? "border-brand-500 bg-brand-50 text-brand-700"
                      : "border-neutral-200 text-neutral-700"
                  }`}
                >
                  {m.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              disabled={!selectedId || booking}
              onClick={onBook}
              className="btn-accent w-full"
            >
              {booking ? "Booking…" : "Book ride"}
            </button>
            <div className="text-[11px] text-neutral-500">
              Demo build — no real charge. Integrate Razorpay/Stripe to go live.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
