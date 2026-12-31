export const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function providerColor(provider: string): string {
  switch (provider) {
    case "ola":
      return "bg-yellow-400 text-yellow-900";
    case "uber":
      return "bg-neutral-900 text-white";
    case "rapido":
      return "bg-amber-500 text-white";
    default:
      return "bg-neutral-200";
  }
}

export function providerLabel(provider: string): string {
  return provider.charAt(0).toUpperCase() + provider.slice(1);
}

export function relativeTime(iso: string): string {
  const d = new Date(iso);
  const delta = (Date.now() - d.getTime()) / 1000;
  if (delta < 60) return "just now";
  if (delta < 3600) return `${Math.floor(delta / 60)}m ago`;
  if (delta < 86400) return `${Math.floor(delta / 3600)}h ago`;
  return d.toLocaleDateString();
}
