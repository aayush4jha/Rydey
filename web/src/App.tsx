import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Compare from "./pages/Compare";
import Booking from "./pages/Booking";
import Tracking from "./pages/Tracking";
import History from "./pages/History";
import RideDetail from "./pages/RideDetail";
import Rewards from "./pages/Rewards";
import Profile from "./pages/Profile";
import Alerts from "./pages/Alerts";
import { useAuth } from "./store/auth";

function Protected({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-neutral-400">
        Loading…
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return <>{children}</>;
}

export default function App() {
  const init = useAuth((s) => s.init);
  useEffect(() => {
    init();
  }, [init]);

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        element={
          <Protected>
            <Layout />
          </Protected>
        }
      >
        <Route path="/app" element={<Home />} />
        <Route path="/app/compare" element={<Compare />} />
        <Route path="/app/booking/:rideId" element={<Booking />} />
        <Route path="/app/track/:rideId" element={<Tracking />} />
        <Route path="/app/rides" element={<History />} />
        <Route path="/app/rides/:rideId" element={<RideDetail />} />
        <Route path="/app/rewards" element={<Rewards />} />
        <Route path="/app/alerts" element={<Alerts />} />
        <Route path="/app/profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
