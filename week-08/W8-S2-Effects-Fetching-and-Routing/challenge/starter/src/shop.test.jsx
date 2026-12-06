import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { CartProvider } from "./context/CartContext.jsx";
import { AppRoutes } from "./App.jsx";

function renderShop(path = "/") {
  return render(
    <CartProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </CartProvider>
  );
}

test("adding a product updates the cart count", async () => {
  const user = userEvent.setup();
  renderShop();
  await user.click(screen.getByRole("button", { name: "Add Hoodie to cart" }));
  await user.click(screen.getByRole("button", { name: "Add Hoodie to cart" }));
  expect(screen.getByRole("link", { name: "Cart (2)" })).toBeInTheDocument();
});

// Add tests for: removing items, changing quantities, the total, the theme toggle,
// and the product detail page.
