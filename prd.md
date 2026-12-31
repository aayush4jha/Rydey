# Rydey — Product Requirements Document (PRD)

**Version:** 1.0
**Last Updated:** 2026-04-18
**Status:** Draft → Review
**Owner:** Aayush Jha
**Document Type:** End-to-end PRD (Web + Mobile)

---

## 1. Executive Summary

**Rydey** is a multi-platform ride aggregator that lets users compare real-time fares, ETAs, and vehicle options across **Ola, Uber, and Rapido** in a single interface, then book the optimal ride without switching apps. Rydey replaces the frustrating "open three apps and compare manually" workflow with a unified, intelligent booking experience powered by live pricing, smart recommendations, and a full-stack user account system.

### 1.1 Elevator Pitch
> *"One search. Three providers. The cheapest ride in two taps."*

### 1.2 Key Differentiators
| # | Differentiator | Why It Matters |
|---|----------------|----------------|
| 1 | Unified comparison across Ola/Uber/Rapido | Saves 2–5 min of app-switching per booking |
| 2 | ML-based fare prediction | Users avoid surge windows, save 15–30% |
| 3 | Split fare + group rides | Unique social layer no provider offers |
| 4 | Loyalty that works across providers | First cross-provider rewards program in India |
| 5 | Carbon footprint transparency | Appeals to ESG-conscious segment |

---

## 2. Problem Statement

Urban commuters in India routinely open **2–3 ride-hailing apps**, manually compare prices and ETAs, and pick the cheapest or fastest — a process that takes 2–5 minutes and is error-prone. Surge pricing, dynamic ETAs, and inconsistent vehicle availability make this comparison painful and repetitive. No unified aggregator exists that offers:
- Real-time multi-provider price comparison
- Seamless one-tap booking
- A loyalty/rewards layer decoupled from any single provider
- Smart features like fare prediction, price alerts, and split fare

**Rydey solves this** by serving as a neutral, user-first aggregator layer on top of existing providers.

---

## 3. Goals & Non-Goals

### 3.1 Goals
- **G1:** Reduce average "time-to-book" from 3+ minutes (multi-app workflow) to under 30 seconds.
- **G2:** Save users an average of ≥10% on ride fares via intelligent comparison and alerts.
- **G3:** Achieve 50,000 monthly active users (MAU) within 6 months of launch.
- **G4:** Maintain ≥4.5 app-store rating across iOS and Android.
- **G5:** Build a sustainable revenue model via provider commissions and affiliate partnerships.

### 3.2 Non-Goals (Out of Scope for v1.0)
- Becoming a ride *provider* (owning drivers or vehicles)
- Food / grocery / package delivery (out-of-scope verticals)
- International markets (India-first; global expansion in v3+)
- Intercity / outstation rides (v2+)
- B2B/corporate fleet management (v2+)

---

## 4. Target Users & Personas

### 4.1 Primary Personas

#### Persona 1 — **Priya, 26, Urban Professional**
- **Context:** Bangalore, works in tech, books 10–15 rides/week
- **Pain:** Manually compares Ola/Uber every morning; hates surge
- **Needs:** Fastest booking, transparent pricing, expense tracking for reimbursement
- **Goal in Rydey:** Save time and track office commute expenses

#### Persona 2 — **Rahul, 22, College Student**
- **Context:** Delhi, price-sensitive, uses Rapido often for short trips
- **Pain:** Budgets tightly; surge pricing ruins his plans
- **Needs:** Cheapest option, price alerts, split fare with friends
- **Goal in Rydey:** Maximize savings, share costs socially

#### Persona 3 — **Anita, 42, Frequent Traveler**
- **Context:** Sales role, travels to 5+ cities/month
- **Pain:** Different apps dominate different cities; inconsistent UX
- **Needs:** One app that works everywhere, receipts for claims
- **Goal in Rydey:** Unified history, one-click expense reports

### 4.2 Secondary Personas
- **Accessibility-first users** (visual/mobility impairments) — rely on screen readers, WCAG compliance
- **ESG-conscious riders** — value carbon footprint visibility and EV options
- **Admin/Ops team** — internal users of the admin dashboard

---

## 5. User Stories (Prioritized)

### P0 — Must-Have (MVP)
- **US-01:** As a user, I can sign up via phone/email/Google/Apple so that I can access the app securely.
- **US-02:** As a user, I can enter pickup and drop locations via text or map so that I get accurate fare quotes.
- **US-03:** As a user, I can view real-time prices from Ola, Uber, and Rapido side-by-side so that I can choose the best option.
- **US-04:** As a user, I can see ETA, vehicle type, and surge status for each option so that I make an informed decision.
- **US-05:** As a user, I can book a ride with one tap and pay in-app so that I don't need to switch apps.
- **US-06:** As a user, I can track my live ride on a map so that I know when the driver arrives.
- **US-07:** As a user, I can view my ride history and download receipts so that I can track spending.

### P1 — Should-Have (v1.1)
- **US-08:** As a user, I can set price alerts for frequent routes so that I'm notified of price drops.
- **US-09:** As a user, I can split a fare with friends via a shareable link so that we can share costs easily.
- **US-10:** As a user, I can trigger an SOS with one tap so that emergency contacts get my live location.
- **US-11:** As a user, I can save Home / Work / custom locations so that booking is faster.
- **US-12:** As an admin, I can view usage analytics so that I can make data-driven decisions.

### P2 — Nice-to-Have (v1.2+)
- **US-13:** As a user, I can plan multi-stop rides so that I can run errands in one trip.
- **US-14:** As a user, I can see my carbon footprint per ride so that I can choose greener options.
- **US-15:** As a user, I can earn loyalty points redeemable for discounts so that I'm rewarded for using Rydey.
- **US-16:** As a user, I can schedule a ride for later so that I can plan ahead.

---

## 6. Core Features — Detailed Specification

### 6.1 User Onboarding & Profile

| Feature | Description | Priority |
|---------|-------------|----------|
| Multi-method sign-up | Phone OTP, Email + password, Google OAuth, Apple Sign-In | P0 |
| KYC-lite verification | Phone + email verified before first booking | P0 |
| Profile management | Name, photo, DOB, gender (optional), emergency contacts | P0 |
| Saved locations | Home, Work, + unlimited custom labels | P1 |
| Payment methods | UPI (primary for India), debit/credit cards, wallets (Paytm, PhonePe), net banking | P0 |
| Preferences | Default vehicle type, accessibility needs (wheelchair-accessible, pet-friendly), language (English, Hindi, regional) | P1 |
| Ride history | Full history with filters (date, provider, amount), downloadable PDF receipts | P0 |
| Profile export | GDPR-compliant data export on request | P1 |

### 6.2 Ride Search & Comparison

**Flow:**
1. User opens app → location auto-detected via GPS
2. Enters drop location (autocomplete via Google Places / Mapbox)
3. Rydey hits Ola, Uber, Rapido APIs *in parallel* (with 2s timeout each)
4. Aggregates & normalizes results into a single list
5. Displays sorted by price (default); toggle to ETA, rating, or eco-score

**Comparison Card UI includes:**
- Provider logo
- Vehicle type (Mini, Sedan, Auto, Bike, Premium, EV)
- Price (with surge multiplier badge if applicable)
- ETA to pickup
- Distance + trip duration
- "Cheapest" / "Fastest" / "Greenest" tags
- Estimated arrival time at destination

**Smart Features:**
- **Surge transparency:** show baseline vs. surge price
- **Historical context:** "This route usually costs ₹X at this time"
- **Availability filtering:** hide providers with no cars in 10 min

### 6.3 Booking & Payment

- **Primary booking path:** Direct API integration (where provider partnership exists)
- **Fallback path:** Deep-link into the provider app with pre-filled trip details
- **Payment:**
  - In-app via Razorpay / Stripe (UPI, cards, wallets)
  - Provider wallets (Ola Money, Uber Cash) if linked
  - Option to pay driver directly (cash)
- **Booking confirmation:** Push notification + in-app toast + email receipt
- **Cancellation:** Respects provider's cancellation window and fee policy; Rydey shows the fee upfront before confirming cancel

### 6.4 Ride Tracking & Safety

- **Live map** with driver icon moving in real time (polling / WebSocket)
- **Driver info card:** name, photo, vehicle number, rating, phone (masked via provider)
- **Share trip:** shareable link with live ETA for trusted contacts
- **SOS button:**
  - One-tap trigger
  - Calls local emergency (112 in India)
  - Shares live location with pre-designated emergency contacts
  - Logs event to Rydey safety team
- **Post-ride:** rating (1–5 stars) + optional comment; rating aggregated per provider

### 6.5 Creative / Differentiating Features

| Feature | Description | Value Prop |
|---------|-------------|------------|
| **Fare Prediction** | ML model forecasts fare for a future time window (next 2 hours) | Avoid surges, plan better |
| **Price Alerts** | Notify when a saved route drops below a user-set threshold | Save money on recurring trips |
| **Split Fare** | Share trip link; contacts pay their share via UPI | Social / group rides |
| **Rydey Rewards** | Points per ride (1 point = ₹1 spent); redeem for discounts, coupons | Cross-provider loyalty (industry first) |
| **Carbon Footprint** | kg CO₂ per ride; monthly summary; offset via partner | ESG-conscious users |
| **Multi-stop Rides** | Up to 3 intermediate stops | Errand-friendly |
| **Scheduled Rides** | Book up to 7 days in advance | Predictability |
| **Night Mode / Dark Theme** | System-synced or manual | UX preference |
| **Offline mode** | Cached recent rides & receipts viewable without internet | Useful in poor connectivity |
| **Voice booking** | "Book a ride to Airport" via voice | Accessibility + convenience |

### 6.6 Admin & Analytics Dashboard (Web)

- User management (search, view, block, export)
- Feedback & complaints queue with SLA tracking
- Analytics: DAU/MAU, booking funnel, provider split, route heatmaps
- Revenue dashboard: commission earned per provider, per city
- Feature flag management (gradual rollouts)
- Push notification composer (targeted campaigns)

---

## 7. UI/UX Requirements

### 7.1 Design Principles
1. **Clarity over cleverness** — users should understand every screen in ≤2 seconds
2. **One primary action per screen** — no decision paralysis
3. **Reveal progressively** — advanced filters hidden by default
4. **Thumb-friendly** — core actions reachable with one hand on mobile
5. **Accessible-first** — WCAG 2.1 AA compliance, not bolted on

### 7.2 Visual Language
- **Color palette:** Primary brand (vibrant teal/green for freshness), accent (warm orange for CTAs), neutral grays
- **Typography:** Inter or SF Pro (system fonts for performance); 16px base
- **Iconography:** Consistent outlined style (Phosphor or Lucide)
- **Motion:** 200–300ms transitions; haptic feedback on key actions (mobile)

### 7.3 Key Screens (Mobile)
1. **Splash / Onboarding** (3-screen carousel)
2. **Home** — map + "Where to?" sheet
3. **Search** — location autocomplete
4. **Compare** — vertical list of ride options
5. **Booking Confirmation** — animated success
6. **Live Tracking** — full-screen map
7. **Profile** — tabs for history, payments, settings
8. **Rewards** — points balance, redeemable offers

### 7.4 Navigation
- **Mobile:** Bottom nav (Home, Rides, Rewards, Profile)
- **Web:** Left sidebar + top bar (search, notifications, profile menu)

### 7.5 Accessibility
- WCAG 2.1 AA minimum
- Screen reader labels on all interactive elements
- Minimum 4.5:1 contrast
- Dynamic type (respects OS font size)
- Reduce-motion support

---

## 8. Technical Architecture

### 8.1 High-Level Architecture

```
┌──────────────┐   ┌──────────────┐
│  Web (React) │   │ Mobile (RN)  │
└──────┬───────┘   └──────┬───────┘
       │                  │
       └────────┬─────────┘
                │  HTTPS / WebSocket
         ┌──────▼──────┐
         │  API Gateway│  (Kong / AWS API GW)
         └──────┬──────┘
                │
     ┌──────────┼──────────┬──────────┬──────────┐
     │          │          │          │          │
 ┌───▼───┐ ┌───▼────┐ ┌───▼────┐ ┌──▼───┐ ┌────▼────┐
 │ Auth  │ │ Search │ │Booking │ │Users │ │ Rewards │
 │Service│ │Service │ │Service │ │ Svc  │ │ Service │
 └───┬───┘ └───┬────┘ └───┬────┘ └──┬───┘ └────┬────┘
     │        │           │         │           │
     └────────┴─────┬─────┴─────────┴───────────┘
                    │
           ┌────────┴────────┐
           │   PostgreSQL    │  (primary data)
           │   Redis (cache) │
           │   MongoDB (logs)│
           └─────────────────┘
                    │
         ┌──────────┴──────────┐
         │  External APIs      │
         │  Ola │ Uber │ Rapido│
         │  Google Maps/Mapbox │
         │  Razorpay / Stripe  │
         │  FCM / APNs         │
         └─────────────────────┘
```

### 8.2 Technology Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Web Frontend** | React 18 + TypeScript + Vite, TailwindCSS, Zustand | Modern, fast, type-safe |
| **Mobile** | React Native + TypeScript (Expo where possible) | Cross-platform, shared logic with web |
| **Backend** | Node.js + NestJS (TypeScript) | Structured, testable, same language as FE |
| **Database** | PostgreSQL (primary), Redis (cache/sessions), MongoDB (event logs) | Relational + cache + flexible logs |
| **Auth** | JWT + refresh tokens; OAuth2 for social | Industry standard |
| **Maps** | Google Maps (primary), Mapbox (fallback) | Accuracy in Indian cities |
| **Payments** | Razorpay (India primary), Stripe (future intl.) | UPI-native, well-supported |
| **Push** | FCM (Android), APNs (iOS) | Native reliability |
| **Real-time** | Socket.io for live tracking | Simple, reliable |
| **Infra** | AWS (ECS Fargate, RDS, ElastiCache, S3, CloudFront) | Managed, scalable |
| **CI/CD** | GitHub Actions + Terraform | Declarative, auditable |
| **Monitoring** | Sentry (errors), Datadog (APM), CloudWatch (logs) | Full observability |
| **Analytics** | Mixpanel (product), GA4 (web), PostHog (self-host option) | Product + marketing insights |

### 8.3 Third-Party Integrations

| Provider | Purpose | Fallback |
|----------|---------|----------|
| **Ola API** | Price quotes, booking | Deep-link to app |
| **Uber API** | Price quotes, booking | Deep-link to app |
| **Rapido API** | Price quotes, booking | Deep-link to app |
| **Google Maps** | Geocoding, directions, map tiles | Mapbox |
| **Razorpay** | In-app payments | Stripe |
| **Twilio** | SMS OTP | MSG91 |
| **SendGrid** | Transactional email | AWS SES |
| **Firebase** | Push notifications, analytics | APNs direct |

> ⚠️ **Critical Risk:** Ola/Uber/Rapido public APIs are historically restricted. Rydey may need BD partnerships, affiliate programs, or — as an interim measure — web-scraping + deep-linking. **See §13 Risks.**

### 8.4 Data Model (Core Entities)

```
User
├── id (uuid)
├── email, phone, name, photo_url
├── saved_locations[] (Location)
├── payment_methods[] (PaymentMethod)
├── emergency_contacts[] (Contact)
└── preferences (jsonb)

Ride
├── id (uuid)
├── user_id → User
├── provider (enum: ola, uber, rapido)
├── provider_ride_id (external)
├── pickup (Location)
├── drop (Location)
├── stops[] (Location)
├── status (enum: searching, booked, ongoing, completed, cancelled)
├── fare_estimate, fare_final
├── started_at, ended_at
├── driver (jsonb: name, phone_masked, vehicle, rating)
└── rating, feedback

PriceQuote (ephemeral, cached 60s)
├── provider, vehicle_type
├── fare, surge_multiplier
├── eta_pickup, duration
└── expires_at

RewardsLedger
├── user_id, ride_id
├── points_delta, reason
└── balance_after

PriceAlert
├── user_id
├── from_location, to_location
├── threshold_amount
└── active (bool)
```

### 8.5 Key API Endpoints (REST)

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/auth/signup` | Create account |
| POST | `/auth/login` | Authenticate |
| POST | `/auth/otp/verify` | Phone verification |
| GET | `/users/me` | Fetch profile |
| POST | `/rides/quote` | Get multi-provider quotes |
| POST | `/rides/book` | Book a ride |
| GET | `/rides/:id/track` | Live status (WebSocket for updates) |
| POST | `/rides/:id/cancel` | Cancel |
| POST | `/rides/:id/sos` | Emergency trigger |
| GET | `/rides/history` | Past rides |
| POST | `/fare/predict` | Predicted fare for future time |
| POST | `/price-alerts` | Create alert |
| GET | `/rewards/balance` | Points |
| POST | `/rewards/redeem` | Redeem offer |

---

## 9. Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| **Performance** | Price comparison API response <2s (p95); app cold start <3s |
| **Availability** | 99.9% uptime SLA (max 43 min downtime/month) |
| **Scalability** | Support 100k concurrent users; horizontally scalable backend |
| **Security** | HTTPS everywhere; OWASP Top 10 mitigations; encrypted PII at rest (AES-256); secrets in AWS Secrets Manager |
| **Privacy** | GDPR + India DPDP Act 2023 compliance; explicit consent; data export/delete flows |
| **Payments** | PCI-DSS compliance via tokenization (no raw card storage) |
| **Observability** | Structured logs, distributed tracing, error rate alerts |
| **Localization** | English + Hindi at launch; framework for regional languages (Tamil, Telugu, Marathi, Bengali) |
| **Offline** | Last 10 rides + receipts cached locally |

---

## 10. Analytics & Success Metrics

### 10.1 North Star Metric
**Number of rides booked via Rydey per week** — this captures engagement, monetization, and user value simultaneously.

### 10.2 Primary KPIs

| KPI | Target (6 months) | Target (12 months) |
|-----|------|------|
| Monthly Active Users (MAU) | 50,000 | 250,000 |
| Weekly bookings | 25,000 | 150,000 |
| Avg. time-to-book | <45s | <30s |
| D30 retention | 25% | 35% |
| App rating (iOS/Android) | 4.3 | 4.6 |
| NPS | 40 | 55 |
| Gross booking value (GBV) | ₹5 Cr | ₹30 Cr |
| Commission revenue | ₹25 L | ₹1.5 Cr |

### 10.3 Secondary Metrics
- Provider split (% bookings via Ola vs. Uber vs. Rapido) — health of aggregation
- Fare savings per user (vs. provider's quoted price)
- Price alert → booking conversion rate
- Split-fare usage & viral coefficient
- SOS trigger rate (should be <0.01%; spike = red flag)

### 10.4 Event Tracking Plan
Key events: `app_open`, `search_started`, `quote_received`, `ride_booked`, `ride_cancelled`, `ride_completed`, `payment_completed`, `rating_submitted`, `sos_triggered`, `alert_created`, `reward_redeemed`.

---

## 11. Release Plan & Milestones

### Phase 0 — Foundations (Weeks 1–2)
- Finalize PRD, wireframes, design system
- Set up monorepo, CI/CD, infra baseline (staging)
- Secure provider API access / BD conversations

### Phase 1 — Backend Core (Weeks 3–5)
- Auth service (signup, login, OTP)
- User profile + saved locations
- Provider integration layer (adapter pattern per provider)
- Price comparison service
- Database schema + migrations

### Phase 2 — Web MVP (Weeks 4–7, parallel)
- Landing page + auth flows
- Search & compare screens
- Booking flow + payment (Razorpay)
- Ride history & profile

### Phase 3 — Mobile MVP (Weeks 6–9)
- React Native app (iOS + Android)
- Feature parity with web
- Push notifications
- Live tracking

### Phase 4 — Differentiators (Weeks 8–11)
- Fare prediction (ML model v0)
- Price alerts
- Split fare
- Rewards system
- Admin dashboard

### Phase 5 — QA & Beta (Weeks 11–13)
- Closed beta (500 users)
- Bug bash, performance tuning
- Security audit (external pen-test)
- Accessibility audit

### Phase 6 — Launch (Week 14)
- Public launch (Bangalore + Delhi first)
- Marketing: referral program, influencer partnerships, PR
- 24/7 on-call rotation

### Phase 7 — Post-Launch (Weeks 15+)
- Weekly iteration based on analytics
- Expand to 5 more cities by month 4
- v1.1 features: multi-stop, scheduled rides, voice booking

---

## 12. Monetization Strategy

| Stream | Description | Est. Contribution (Y1) |
|--------|-------------|------------------------|
| **Provider commissions** | 2–5% affiliate commission on bookings | 70% |
| **Premium subscription** | "Rydey Plus" — no ads, priority support, bonus points | 15% |
| **Sponsored placements** | Providers pay for featured positioning (transparent label) | 10% |
| **Enterprise** (v2) | B2B plans for companies managing employee travel | 5% |

Rydey remains **free for end users** in v1.

---

## 13. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| **Ola/Uber/Rapido restrict API access** | High | Critical | Start BD early; build deep-link fallback; explore partnership/affiliate programs; consider official ride-aggregator registration |
| **Provider pricing API rate limits** | Med | High | Aggressive caching (60s), circuit breakers, graceful degradation |
| **Surge prediction model inaccuracy** | Med | Med | Start with simple heuristics; label model outputs as "estimates"; A/B test before full rollout |
| **Payment failures** | Med | High | Retry logic, fallback payment methods, clear user messaging |
| **Regulatory — aggregator rules (India)** | Med | High | Engage legal counsel early; comply with Motor Vehicle Aggregator Guidelines 2020 |
| **User safety incidents** | Low | Critical | SOS feature, 24/7 safety ops team, provider escalation SLAs |
| **Data breach** | Low | Critical | Security audit, pen-test, bug bounty, encryption at rest + transit |
| **Low provider availability in tier-2 cities** | High | Med | Launch tier-1 first; phased geographic rollout |

---

## 14. Open Questions

1. **Provider partnerships** — can we secure official API access with Ola/Uber/Rapido, or launch with deep-link fallback?
2. **Commission model** — do providers pay us per booking, or do we add a (transparent) small service fee?
3. **City launch order** — Bangalore + Delhi first, or Mumbai + Bangalore?
4. **Native vs. React Native** — commit to RN for speed, or native for performance?
5. **Brand name** — is "Rydey" final? Trademark clearance needed.

---

## 15. Appendix

### 15.1 Glossary
- **Aggregator:** platform combining multiple service providers
- **ETA:** Estimated Time of Arrival
- **Surge:** dynamic price multiplier during high demand
- **DAU/MAU:** Daily / Monthly Active Users
- **NPS:** Net Promoter Score
- **GBV:** Gross Booking Value

### 15.2 References
- Motor Vehicle Aggregator Guidelines 2020 (Govt. of India)
- India DPDP Act 2023
- WCAG 2.1 Accessibility Guidelines
- OWASP Top 10 (2021)

### 15.3 Revision History
| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 0.1 | 2026-04-10 | A. Jha | Initial draft |
| 1.0 | 2026-04-18 | A. Jha | Expanded to full PRD with personas, architecture, risks, metrics |

---

*End of document.*
