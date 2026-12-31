import { useState } from "react";
import { useAuth } from "../store/auth";

export default function Profile() {
  const user = useAuth((s) => s.user);

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="card p-6 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-2xl font-bold">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <div className="text-xl font-bold">{user.name}</div>
          <div className="text-sm text-neutral-500">{user.email}</div>
          {user.phone && (
            <div className="text-sm text-neutral-500">{user.phone}</div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Stat label="Rewards" value={`${user.rewardsPoints} pts`} />
        <Stat label="Saved places" value={String(user.savedLocations.length)} />
        <Stat label="Emergency contacts" value={String(user.emergencyContacts.length)} />
        <Stat label="Member since" value={new Date(user.createdAt).toLocaleDateString()} />
      </div>

      <div className="card p-5">
        <div className="font-semibold mb-2">Preferences</div>
        <Toggle label="Dark mode" />
        <Toggle label="Email receipts" defaultOn />
        <Toggle label="Push notifications" defaultOn />
        <Toggle label="Share carbon footprint monthly" defaultOn />
      </div>

      <div className="card p-5 text-sm text-neutral-500">
        Demo profile — full KYC, payment methods, and emergency contacts are wired to
        the API and ready to be extended.
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card p-4">
      <div className="text-xs text-neutral-500">{label}</div>
      <div className="text-lg font-bold">{value}</div>
    </div>
  );
}

function Toggle({ label, defaultOn = false }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <label className="flex items-center justify-between py-2 cursor-pointer">
      <span className="text-sm">{label}</span>
      <span
        onClick={() => setOn((v) => !v)}
        className={`w-10 h-6 rounded-full relative transition ${
          on ? "bg-brand-500" : "bg-neutral-300"
        }`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition ${
            on ? "left-[18px]" : "left-0.5"
          }`}
        />
      </span>
    </label>
  );
}
