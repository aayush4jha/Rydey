import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <header className="max-w-6xl mx-auto flex items-center justify-between px-6 py-5">
        <div className="text-2xl font-bold text-brand-600">Rydey</div>
        <nav className="flex items-center gap-2">
          <Link to="/login" className="btn-ghost">
            Sign in
          </Link>
          <Link to="/signup" className="btn-primary">
            Get started
          </Link>
        </nav>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="tag bg-brand-100 text-brand-700 mb-4">
            Multi-provider ride aggregator
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            One search. Three providers.
            <br />
            <span className="text-brand-600">The cheapest ride in two taps.</span>
          </h1>
          <p className="mt-5 text-lg text-neutral-600">
            Compare real-time fares, ETAs, and vehicle options across Ola, Uber, and
            Rapido. Book the optimal ride — no app-switching.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/signup" className="btn-primary">
              Create account
            </Link>
            <Link to="/login" className="btn-outline">
              Sign in
            </Link>
          </div>
          <div className="mt-6 text-sm text-neutral-500">
            Try the demo — no signup required. Click{" "}
            <Link to="/login" className="text-brand-600 font-medium underline">
              Continue as Demo User
            </Link>
            .
          </div>
        </div>

        <div className="card p-6 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-neutral-500">Koramangala → Airport</div>
              <div className="font-semibold">29 km · 55 min</div>
            </div>
            <span className="tag bg-neutral-100 text-neutral-600">Live</span>
          </div>
          {[
            { p: "ola", label: "Ola Mini", price: 612, eta: 4, tag: null },
            { p: "rapido", label: "Rapido Cab", price: 548, eta: 6, tag: "Cheapest" },
            { p: "uber", label: "UberGo", price: 634, eta: 3, tag: "Fastest" },
            { p: "uber", label: "Uber Green", price: 660, eta: 8, tag: "Greenest" },
          ].map((r) => (
            <div
              key={r.label}
              className="flex items-center justify-between rounded-lg border border-neutral-200 p-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-[11px] ${
                    r.p === "ola"
                      ? "bg-yellow-400 text-yellow-900"
                      : r.p === "uber"
                        ? "bg-neutral-900 text-white"
                        : "bg-amber-500 text-white"
                  }`}
                >
                  {r.p.slice(0, 4).toUpperCase()}
                </div>
                <div>
                  <div className="font-medium text-sm">{r.label}</div>
                  <div className="text-xs text-neutral-500">{r.eta} min away</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold">₹{r.price}</div>
                {r.tag && (
                  <span className="tag bg-brand-100 text-brand-700 mt-1">{r.tag}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-neutral-200">
        <h2 className="text-2xl font-bold mb-8">Why Rydey</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              t: "Real-time comparison",
              d: "Prices and ETAs from Ola, Uber, and Rapido, side-by-side.",
            },
            {
              t: "Fare prediction",
              d: "Our ML model tells you when to wait and when to book now.",
            },
            {
              t: "Cross-provider rewards",
              d: "Earn points on every ride. Redeem them anywhere.",
            },
            {
              t: "Split fare & group rides",
              d: "Share a link; contacts pay their share via UPI.",
            },
            {
              t: "Carbon footprint",
              d: "See CO₂ per ride. Choose an EV with one tap.",
            },
            {
              t: "SOS & safety",
              d: "One-tap emergency; live location shared with trusted contacts.",
            },
          ].map((f) => (
            <div key={f.t} className="card p-5">
              <div className="font-semibold mb-1">{f.t}</div>
              <div className="text-sm text-neutral-600">{f.d}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-6 py-10 text-sm text-neutral-500 border-t border-neutral-200">
        © {new Date().getFullYear()} Rydey. Demo build — not affiliated with Ola,
        Uber, or Rapido.
      </footer>
    </div>
  );
}
