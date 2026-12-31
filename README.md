# Rydey

**One search. Three providers. The cheapest ride in two taps.**

Rydey is a multi-platform ride aggregator that compares real-time fares, ETAs, and vehicle options across Ola, Uber, and Rapido in a unified interface. See [prd.md](./prd.md) for the full product spec.

This repo is an end-to-end MVP scaffold: backend API, web app, and mobile app — all sharing TypeScript types.

---

## Repository layout

```
rydey/
├── prd.md                 ← Product Requirements Document (source of truth)
├── package.json           ← npm workspaces root
├── shared/                ← Shared TypeScript types (@rydey/shared)
│   └── src/index.ts
├── backend/               ← Node + Express API (port 4000)
│   └── src/
│       ├── server.ts
│       ├── routes/        ← auth, users, rides, rewards, price-alerts
│       ├── providers/     ← Ola / Uber / Rapido mock adapters
│       ├── services/      ← aggregator, rides
│       ├── data/store.ts  ← in-memory store (swap for Postgres later)
│       └── middleware/    ← auth, error
├── web/                   ← React 18 + Vite + Tailwind (port 5173)
│   └── src/
│       ├── App.tsx, main.tsx
│       ├── pages/         ← Landing, Login, Signup, Home, Compare, Booking,
│       │                     Tracking, History, RideDetail, Rewards, Alerts, Profile
│       ├── components/    ← Layout, PlacePicker, QuoteCard, MiniMap
│       ├── store/auth.ts  ← Zustand auth store
│       └── lib/           ← api.ts, places.ts, format.ts
└── mobile/                ← Expo (React Native) + TS
    └── src/
        ├── screens/       ← feature-parity screens + bottom-tab nav
        ├── components/    ← PlacePicker, QuoteRow
        ├── store/auth.ts
        └── lib/           ← api.ts, places.ts, format.ts, theme.ts
```

---

## Quick start

Requirements: **Node 20+** and **npm 10+**.

```bash
# from repo root
npm install
```

### Run the backend (required for web & mobile)

```bash
npm run dev:backend
# → listening on http://localhost:4000
```

Quick sanity check:
```bash
curl http://localhost:4000/health
```

### Run the web app

In a second terminal:
```bash
npm run dev:web
# → open http://localhost:5173
```

On the landing page click **Sign in → Continue as Demo User** for a zero-config session.

### Run the mobile app

In a third terminal:
```bash
npm run dev:mobile
```
Expo will print a QR code. Open it with the **Expo Go** app on your phone (iOS/Android), or press `i` / `a` to launch a simulator.

If your phone is on a different network from your dev machine, set the backend URL:
```bash
EXPO_PUBLIC_API_URL=http://<your-laptop-ip>:4000 npm run dev:mobile
```

---

## What's implemented (P0 from the PRD)

| PRD User Story | Status |
|----------------|--------|
| US-01 Multi-method sign-up | Email + password + demo login (OAuth stub) |
| US-02 Pickup / drop entry | Autocomplete over seeded Indian places |
| US-03 Real-time multi-provider compare | Parallel adapters (Ola, Uber, Rapido) with 2s timeout |
| US-04 ETA, vehicle, surge visibility | On every quote card |
| US-05 One-tap booking + pay | Booking flow + payment selector (UPI/card/wallet/cash stub) |
| US-06 Live ride tracking | Polling /track endpoint; SVG mini-map on web |
| US-07 Ride history + receipts | History list + per-ride detail |

### P1 partially wired

- Price alerts (CRUD API + UI)
- SOS button (logs + contact notify stub)
- Rewards ledger (earn on complete, redeem offers)
- Fare prediction (`POST /rides/predict`)

---

## Key API endpoints

```
GET    /health
POST   /auth/signup              name, email, password, [phone]
POST   /auth/login               email, password
POST   /auth/demo                [email]  ← zero-config demo session
GET    /users/me
POST   /rides/quote              pickup, drop   → quotes[] from 3 providers
POST   /rides/predict            pickup, drop, inMinutes
POST   /rides/book               quoteId, paymentMethod, pickup, drop
GET    /rides/history
GET    /rides/:id/track          simulated progression
POST   /rides/:id/cancel
POST   /rides/:id/rate           rating, [feedback]
POST   /rides/:id/sos
GET    /rewards/balance
GET    /rewards/offers
POST   /rewards/redeem           offerId
GET    /price-alerts
POST   /price-alerts             from, to, threshold
```

All authed endpoints require a `Bearer <token>` header (issued by `/auth/login`, `/auth/signup`, or `/auth/demo`).

---

## Known limitations (by design, in this scaffold)

- **Provider adapters are mocked.** Real Ola/Uber/Rapido APIs require BD partnerships (see PRD §13). The adapter interface is stable — plug in a real client behind `providers/*.ts` and the rest of the stack is unchanged.
- **In-memory store.** Restarting the backend wipes users, rides, and rewards. Swap `data/store.ts` for Postgres + Redis as the PRD specifies.
- **No real payments.** Razorpay / Stripe integration deferred — booking returns a mock ride immediately.
- **No live WebSocket.** Tracking uses HTTP polling every 3s; swap for Socket.io when a driver-feed source exists.
- **No Google Maps SDK.** Places are a seeded in-memory list; mini-map is an SVG stand-in. Wire in `@googlemaps/js-api-loader` + `react-native-maps` for production.
- **No push notifications.** FCM / APNs integration is deferred.

---

## Next steps to reach a shippable v1

1. Swap the in-memory store for Postgres (Prisma recommended).
2. Replace provider mocks with either real APIs or deep-link fallbacks per PRD §8.3.
3. Integrate Razorpay (web) + native SDK (mobile).
4. Wire Google Places autocomplete and react-native-maps.
5. Move tracking to Socket.io (server) + native WebSocket (clients).
6. Add FCM/APNs push.
7. Deploy: backend to AWS ECS, web to CloudFront, mobile to TestFlight/Play Console.

---

Licence: private. Not affiliated with Ola, Uber, or Rapido.
