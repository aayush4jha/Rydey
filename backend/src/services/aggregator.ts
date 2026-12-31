import type { Location, Quote } from "@rydey/shared";
import { olaAdapter } from "../providers/ola";
import { uberAdapter } from "../providers/uber";
import { rapidoAdapter } from "../providers/rapido";
import { store } from "../data/store";

const adapters = [olaAdapter, uberAdapter, rapidoAdapter];

const PROVIDER_TIMEOUT_MS = 2000;

function withTimeout<T>(p: Promise<T>, ms: number, fallback: T): Promise<T> {
  return new Promise((resolve) => {
    const t = setTimeout(() => resolve(fallback), ms);
    p.then((v) => {
      clearTimeout(t);
      resolve(v);
    }).catch(() => {
      clearTimeout(t);
      resolve(fallback);
    });
  });
}

export async function getAggregatedQuotes(
  pickup: Location,
  drop: Location,
): Promise<{ quotes: Quote[]; historicalAverage: number }> {
  const results = await Promise.all(
    adapters.map((a) => withTimeout(a.fetchQuotes(pickup, drop), PROVIDER_TIMEOUT_MS, [] as Quote[])),
  );
  let quotes = results.flat();

  if (quotes.length > 0) {
    const cheapest = quotes.reduce((m, q) => (q.fare < m.fare ? q : m));
    const fastest = quotes.reduce((m, q) =>
      q.etaMinutes + q.durationMinutes < m.etaMinutes + m.durationMinutes ? q : m,
    );
    const greenest = quotes.reduce((m, q) => (q.co2Kg < m.co2Kg ? q : m));
    cheapest.tags.push("cheapest");
    if (fastest.id !== cheapest.id) fastest.tags.push("fastest");
    if (greenest.id !== cheapest.id && greenest.id !== fastest.id) {
      greenest.tags.push("greenest");
    }
  }

  // sort by fare asc by default
  quotes = quotes.sort((a, b) => a.fare - b.fare);

  // cache quotes for booking lookup
  for (const q of quotes) store.quotes.set(q.id, q);

  const historicalAverage =
    quotes.length > 0
      ? Math.round(quotes.reduce((s, q) => s + q.baseFare, 0) / quotes.length)
      : 0;

  return { quotes, historicalAverage };
}
