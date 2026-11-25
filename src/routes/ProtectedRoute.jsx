import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute({ role = "user" }) {
  const { user, admin } = useSelector((state) => state.auth);
  const location = useLocation();

  // ADMIN PROTECTION
  if (role === "admin") {
    if (user) {
      return <Navigate to="/" replace />;
    }

    if (!admin) {
      return <Navigate to="/admin/login" replace />;
    }
  }

  // USER PROTECTION
  if (role === "user") {
    if (admin) {
      return <Navigate to="/admin/dashboard" replace />;
    }

    if (!user) {
      return (
        <Navigate
          to="/login"
          state={{ from: location }}
          replace
        />
      );
    }
  }

  return <Outlet />;
}

export default ProtectedRoute;