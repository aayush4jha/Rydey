export const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function providerLabel(provider: string): string {
  return provider.charAt(0).toUpperCase() + provider.slice(1);
}

export function providerBg(provider: string): string {
  switch (provider) {
    case "ola":
      return "#facc15";
    case "uber":
      return "#111827";
    case "rapido":
      return "#f59e0b";
    default:
      return "#e5e7eb";
  }
}

export function providerFg(provider: string): string {
  switch (provider) {
    case "ola":
      return "#78350f";
    case "uber":
      return "#ffffff";
    case "rapido":
      return "#ffffff";
    default:
      return "#111827";
  }
}

export function relativeTime(iso: string): string {
  const d = new Date(iso);
  const delta = (Date.now() - d.getTime()) / 1000;
  if (delta < 60) return "just now";
  if (delta < 3600) return `${Math.floor(delta / 60)}m ago`;
  if (delta < 86400) return `${Math.floor(delta / 3600)}h ago`;
  return d.toLocaleDateString();
}
