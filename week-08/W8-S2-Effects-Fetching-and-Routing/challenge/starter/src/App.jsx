import { BrowserRouter, Routes, Route } from "react-router";
import { CartProvider } from "./context/CartContext.jsx";
import Header from "./components/Header.jsx";
import Shop from "./pages/Shop.jsx";
import Cart from "./pages/Cart.jsx";

export function AppRoutes() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </CartProvider>
  );
}
