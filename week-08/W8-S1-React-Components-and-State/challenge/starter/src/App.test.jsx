import { render, screen } from "@testing-library/react";
import App from "./App.jsx";

test("shows the title", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "Reading list" })).toBeInTheDocument();
});

// Write at least five more tests: adding a valid book, rejecting an invalid one,
// filtering by status, changing a book's status and removing a book.
