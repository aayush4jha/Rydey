import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";

const navItems = [
  { to: "/app", label: "Book", end: true },
  { to: "/app/rides", label: "My Rides" },
  { to: "/app/alerts", label: "Alerts" },
  { to: "/app/rewards", label: "Rewards" },
  { to: "/app/profile", label: "Profile" },
];

export default function Layout() {
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex">
      <aside className="hidden md:flex md:w-64 bg-white border-r border-neutral-200 flex-col">
        <Link
          to="/app"
          className="px-6 py-5 text-2xl font-bold tracking-tight text-brand-600"
        >
          Rydey
        </Link>
        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.end}
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-50 text-brand-700"
                    : "text-neutral-700 hover:bg-neutral-100"
                }`
              }
            >
              {i.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-neutral-200">
          <div className="text-sm font-medium truncate">{user?.name}</div>
          <div className="text-xs text-neutral-500 truncate">{user?.email}</div>
          <button
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="mt-3 btn-outline w-full"
          >
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-neutral-200">
          <Link to="/app" className="text-xl font-bold text-brand-600">
            Rydey
          </Link>
          <button
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="text-sm text-neutral-600"
          >
            Sign out
          </button>
        </header>
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          <Outlet />
        </main>
        <nav className="md:hidden flex border-t border-neutral-200 bg-white">
          {navItems.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.end}
              className={({ isActive }) =>
                `flex-1 text-center py-3 text-xs font-medium ${
                  isActive ? "text-brand-600" : "text-neutral-500"
                }`
              }
            >
              {i.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
