import { useEffect, useRef, useState } from "react";
import type { Location } from "@rydey/shared";
import { searchPlaces } from "../lib/places";

interface Props {
  label: string;
  value: Location | null;
  onChange: (loc: Location | null) => void;
  placeholder?: string;
}

export default function PlacePicker({ label, value, onChange, placeholder }: Props) {
  const [query, setQuery] = useState(value?.label ?? "");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  useEffect(() => {
    setQuery(value?.label ?? "");
  }, [value]);

  const results = searchPlaces(query);

  return (
    <div className="relative" ref={ref}>
      <label className="label">{label}</label>
      <input
        className="input"
        placeholder={placeholder}
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          if (!e.target.value) onChange(null);
        }}
      />
      {open && results.length > 0 && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-neutral-200 rounded-lg shadow-lg max-h-60 overflow-auto">
          {results.map((p) => (
            <button
              key={`${p.label}-${p.lat}`}
              type="button"
              onClick={() => {
                onChange(p);
                setQuery(p.label);
                setOpen(false);
              }}
              className="w-full text-left px-3 py-2 hover:bg-neutral-50"
            >
              <div className="text-sm font-medium">{p.label}</div>
              <div className="text-xs text-neutral-500 truncate">{p.address}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
