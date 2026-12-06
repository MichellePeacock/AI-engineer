import { BrowserRouter } from "react-router";
import { AuthProvider } from "./auth/AuthContext.jsx";
import AppRoutes from "./AppRoutes.jsx";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
