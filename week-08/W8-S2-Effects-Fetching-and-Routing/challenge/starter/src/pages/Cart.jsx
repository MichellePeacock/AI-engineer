import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../data/products.js";

export default function Cart() {
  const { items } = useCart();
  if (items.length === 0) return <h1>Your cart is empty</h1>;
  return (
    <>
      <h1>Your cart</h1>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} × {item.quantity}: {formatPrice(item.price * item.quantity)}
          </li>
        ))}
      </ul>
    </>
  );
}
