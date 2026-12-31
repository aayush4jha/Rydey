import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const signup = useAuth((s) => s.signup);
  const loading = useAuth((s) => s.loading);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await signup({ name, email, password, phone: phone || undefined });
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
        <h1 className="mt-6 text-2xl font-bold">Create your account</h1>
        <p className="text-sm text-neutral-500 mb-6">
          Start comparing rides in seconds.
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="label">Full name</label>
            <input
              required
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Priya Sharma"
            />
          </div>
          <div>
            <label className="label">Email</label>
            <input
              required
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="label">Phone (optional)</label>
            <input
              className="input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 99999 00000"
            />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              required
              type="password"
              className="input"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
            />
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
          <button disabled={loading} className="btn-primary w-full">
            {loading ? "Creating…" : "Create account"}
          </button>
        </form>

        <div className="mt-6 text-sm text-neutral-600 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-brand-600 font-medium">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
