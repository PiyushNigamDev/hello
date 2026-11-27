import { Navigate, useLocation } from "react-router-dom";
import { LOGIN_PATH, dashboardByType, getToken, getUserType, isTokenExpired } from "./auth.js";

// <ProtectedRoute allowed={[1]}> ... </ProtectedRoute>
// Not signed in or session expired -> login page.
// Signed in with the wrong role      -> that person's own dashboard.
// The server still checks the role on every API request; this only controls what the browser shows.
export default function ProtectedRoute({ allowed, children }) {
  const location = useLocation();
  const token = getToken();
  const type = getUserType();

  if (!token || isTokenExpired(token) || !type) {
    return <Navigate to={LOGIN_PATH} replace state={{ from: location.pathname }} />;
  }

  if (!allowed.includes(type)) {
    return <Navigate to={dashboardByType[type] || LOGIN_PATH} replace />;
  }

  return children;
}
