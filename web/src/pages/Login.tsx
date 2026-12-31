import { FormEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from || "/app";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const login = useAuth((s) => s.login);
  const demoLogin = useAuth((s) => s.demoLogin);
  const loading = useAuth((s) => s.loading);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function onDemo() {
    setError("");
    try {
      await demoLogin();
      navigate("/app", { replace: true });
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md card p-8">
        <Link to="/" className="text-2xl font-bold text-brand-600">
          Rydey
        </Link>
        <h1 className="mt-6 text-2xl font-bold">Sign in</h1>
        <p className="text-sm text-neutral-500 mb-6">Welcome back.</p>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="label">Email</label>
            <input
              type="email"
              required
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              type="password"
              required
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <div className="my-5 text-center text-xs text-neutral-400">— OR —</div>

        <button onClick={onDemo} className="btn-outline w-full">
          Continue as Demo User
        </button>

        <div className="mt-6 text-sm text-neutral-600 text-center">
          New to Rydey?{" "}
          <Link to="/signup" className="text-brand-600 font-medium">
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
}
