import type { Location } from "@rydey/shared";

// Hardcoded India-centric place database for demo (replace with Google Places later)
export const PLACES: Location[] = [
  { label: "Home", address: "Koramangala 5th Block, Bangalore", lat: 12.9352, lng: 77.6142 },
  { label: "Work", address: "Manyata Tech Park, Bangalore", lat: 13.0487, lng: 77.6213 },
  { label: "Indiranagar", address: "100 Feet Rd, Indiranagar, Bangalore", lat: 12.9716, lng: 77.6412 },
  { label: "MG Road Metro", address: "MG Road Metro Station, Bangalore", lat: 12.9756, lng: 77.6068 },
  { label: "Kempegowda Airport", address: "KIAL, Devanahalli, Bangalore", lat: 13.1986, lng: 77.7066 },
  { label: "HSR Layout", address: "HSR Layout Sector 7, Bangalore", lat: 12.9121, lng: 77.6446 },
  { label: "Whitefield", address: "Whitefield, Bangalore", lat: 12.9698, lng: 77.7499 },
  { label: "Electronic City", address: "Electronic City Phase 1, Bangalore", lat: 12.8452, lng: 77.6602 },
  { label: "Cubbon Park", address: "Cubbon Park, Bangalore", lat: 12.9763, lng: 77.5929 },
  { label: "Connaught Place", address: "CP, New Delhi", lat: 28.6304, lng: 77.2177 },
  { label: "Gurugram Cyber Hub", address: "Cyber Hub, Gurugram", lat: 28.4951, lng: 77.0886 },
  { label: "Bandra Kurla Complex", address: "BKC, Mumbai", lat: 19.0662, lng: 72.8686 },
  { label: "Juhu Beach", address: "Juhu, Mumbai", lat: 19.0999, lng: 72.8264 },
];

export function searchPlaces(query: string, limit = 6): Location[] {
  const q = query.trim().toLowerCase();
  if (!q) return PLACES.slice(0, limit);
  return PLACES.filter(
    (p) =>
      p.label.toLowerCase().includes(q) || p.address.toLowerCase().includes(q),
  ).slice(0, limit);
}
