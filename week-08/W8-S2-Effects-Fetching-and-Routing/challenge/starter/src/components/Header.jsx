import { Link } from "react-router";
import { useCart } from "../context/CartContext.jsx";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="site-header">
      <Link to="/">Step8Up shop</Link>
      <Link to="/cart">Cart ({count})</Link>
    </header>
  );
}
