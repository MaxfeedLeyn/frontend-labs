import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "./AuthContext";

function RequireAuth() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;
}

export default RequireAuth;
