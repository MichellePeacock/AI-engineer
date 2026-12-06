import { products, formatPrice } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";

export default function Shop() {
  const { addItem } = useCart();
  return (
    <>
      <h1>Shop</h1>
      <ul className="products">
        {products.map((product) => (
          <li key={product.id}>
            <h2>{product.name}</h2>
            <p>{formatPrice(product.price)}</p>
            <button onClick={() => addItem(product)} aria-label={`Add ${product.name} to cart`}>
              Add to cart
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
