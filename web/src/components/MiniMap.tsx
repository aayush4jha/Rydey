import type { Location } from "@rydey/shared";

interface Props {
  pickup: Location;
  drop: Location;
  driverProgress?: number; // 0..1 driver→pickup; >1 ongoing toward drop
  className?: string;
}

// Simple SVG map stand-in (no external map SDK needed for demo)
export default function MiniMap({ pickup, drop, driverProgress = 0, className }: Props) {
  const latMin = Math.min(pickup.lat, drop.lat);
  const latMax = Math.max(pickup.lat, drop.lat);
  const lngMin = Math.min(pickup.lng, drop.lng);
  const lngMax = Math.max(pickup.lng, drop.lng);
  const pad = 0.01;
  const projX = (lng: number) =>
    ((lng - (lngMin - pad)) / (lngMax - lngMin + 2 * pad)) * 100;
  const projY = (lat: number) =>
    100 - ((lat - (latMin - pad)) / (latMax - latMin + 2 * pad)) * 100;

  const px = projX(pickup.lng);
  const py = projY(pickup.lat);
  const dx = projX(drop.lng);
  const dy = projY(drop.lat);

  // driver: starts offset from pickup
  let drvX: number;
  let drvY: number;
  if (driverProgress <= 1) {
    const t = 1 - driverProgress;
    drvX = px + (Math.cos(pickup.lat) * 10 - 5) * t;
    drvY = py + (Math.sin(pickup.lng) * 10 - 5) * t;
  } else {
    const t = Math.min(1, driverProgress - 1);
    drvX = px + (dx - px) * t;
    drvY = py + (dy - py) * t;
  }

  return (
    <div className={`bg-gradient-to-br from-emerald-50 to-sky-50 rounded-xl border border-neutral-200 ${className ?? ""}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
        <g opacity="0.25">
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1="0"
              x2="100"
              y1={i * 20}
              y2={i * 20}
              stroke="#94a3b8"
              strokeWidth="0.2"
            />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={`v${i}`}
              y1="0"
              y2="100"
              x1={i * 20}
              x2={i * 20}
              stroke="#94a3b8"
              strokeWidth="0.2"
            />
          ))}
        </g>
        <line
          x1={px}
          y1={py}
          x2={dx}
          y2={dy}
          stroke="#059669"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <circle cx={px} cy={py} r="2.5" fill="#059669" />
        <circle cx={dx} cy={dy} r="2.5" fill="#ea580c" />
        <circle cx={drvX} cy={drvY} r="2" fill="#0284c7">
          <animate attributeName="r" from="2" to="3" dur="1s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}
