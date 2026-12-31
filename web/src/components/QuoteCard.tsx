import type { Quote } from "@rydey/shared";
import { providerColor, providerLabel, rupee } from "../lib/format";

interface Props {
  quote: Quote;
  selected?: boolean;
  onClick?: () => void;
}

export default function QuoteCard({ quote, selected, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`card w-full text-left p-4 flex items-center justify-between transition ${
        selected ? "ring-2 ring-brand-500 border-brand-300" : "hover:bg-neutral-50"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${providerColor(
            quote.provider,
          )}`}
        >
          {providerLabel(quote.provider).slice(0, 4)}
        </div>
        <div className="min-w-0">
          <div className="font-semibold text-sm truncate">{quote.displayName}</div>
          <div className="text-xs text-neutral-500 flex flex-wrap gap-x-2 gap-y-1 mt-0.5">
            <span>{quote.etaMinutes} min away</span>
            <span>·</span>
            <span>{quote.durationMinutes} min trip</span>
            <span>·</span>
            <span>{quote.distanceKm} km</span>
          </div>
          <div className="flex gap-1.5 mt-1 flex-wrap">
            {quote.tags.includes("cheapest") && (
              <span className="tag bg-brand-100 text-brand-700">Cheapest</span>
            )}
            {quote.tags.includes("fastest") && (
              <span className="tag bg-sky-100 text-sky-700">Fastest</span>
            )}
            {quote.tags.includes("greenest") && (
              <span className="tag bg-emerald-100 text-emerald-700">Greenest</span>
            )}
            {quote.surgeMultiplier >= 1.25 && (
              <span className="tag bg-red-100 text-red-700">
                Surge {quote.surgeMultiplier.toFixed(2)}×
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="text-right shrink-0 pl-2">
        <div className="text-lg font-bold">{rupee(quote.fare)}</div>
        <div className="text-[11px] text-neutral-500">{quote.co2Kg} kg CO₂</div>
      </div>
    </button>
  );
}
