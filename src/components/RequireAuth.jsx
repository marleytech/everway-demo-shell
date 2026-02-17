import { Navigate, useLocation } from "react-router-dom";
import { getDemoUser } from "../auth/demoAuth";

export default function RequireAuth({ children }) {
  const loc = useLocation();
  const user = getDemoUser();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  }
  return children;
}
