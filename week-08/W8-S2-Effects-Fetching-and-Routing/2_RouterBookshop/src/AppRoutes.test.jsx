import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import AppRoutes from "./AppRoutes.jsx";

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>
  );
}
const h1 = () => screen.getByRole("heading", { level: 1 });

test("home page", () => {
  renderAt("/");
  expect(h1()).toHaveTextContent("Welcome to the bookshop");
});

test("the book list links to each book", async () => {
  const user = userEvent.setup();
  renderAt("/books");
  expect(within(screen.getByRole("main")).getAllByRole("link")).toHaveLength(5);
  await user.click(screen.getByRole("link", { name: "Dune" }));
  expect(h1()).toHaveTextContent("Dune");
  expect(screen.getByText(/Frank Herbert/)).toBeInTheDocument();
});

test("a book page reads its id from the URL", () => {
  renderAt("/books/martian");
  expect(h1()).toHaveTextContent("The Martian");
  expect(screen.getByText(/Andy Weir/)).toBeInTheDocument();
});

test("an unknown book says so", () => {
  renderAt("/books/nope");
  expect(h1()).toHaveTextContent("Book not found");
  expect(within(screen.getByRole("main")).getByRole("link")).toHaveAttribute("href", "/books");
});

test("search reads q from the query string, ignoring case", () => {
  renderAt("/search?q=THE");
  expect(h1()).toHaveTextContent('Results for "THE"');
  const results = within(screen.getByRole("main")).getAllByRole("listitem").map((li) => li.textContent);
  expect(results).toEqual(["The Hobbit", "The Martian"]);
});

test("search with no q asks for input", () => {
  renderAt("/search");
  expect(screen.getByText("Type something to search.")).toBeInTheDocument();
});

test("the search form updates the URL and the results", async () => {
  const user = userEvent.setup();
  renderAt("/search");
  await user.type(screen.getByLabelText("Search titles"), "dune");
  await user.click(screen.getByRole("button", { name: "Go" }));
  expect(h1()).toHaveTextContent('Results for "dune"');
  expect(within(screen.getByRole("main")).getByRole("listitem")).toHaveTextContent("Dune");
});

test("unknown paths show the 404 page, inside the layout", () => {
  renderAt("/nope/really");
  expect(h1()).toHaveTextContent("Page not found");
  expect(within(screen.getByRole("navigation", { name: "Main" })).getByRole("link", { name: "Books" })).toBeInTheDocument();
});
