import { Navigate } from "react-router";

// The starter trusts localStorage, which anyone can edit in DevTools.
// TODO 4: use useAuth() instead. If there's no user, redirect to /login and remember
//   where they were trying to go: <Navigate to="/login" replace state={{ from: location }} />
//   (location comes from useLocation()).
export default function ProtectedRoute({ children }) {
  const loggedIn = localStorage.getItem("token") !== null;
  return loggedIn ? children : <Navigate to="/login" replace />;
}
