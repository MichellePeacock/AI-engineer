import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";
import { contacts } from "./data/contacts.js";

const names = () => within(screen.getByRole("list")).getAllByRole("listitem").map((li) => li.querySelector("strong").textContent);

test("shows the starting contacts", () => {
  render(<App />);
  expect(names()).toEqual(["Sam Taylor", "Joe Bloggs", "Ana Silva", "Jordan Lee"]);
});

test("adds a valid contact and clears the form", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText("Name"), "  Priya Shah ");
  await user.type(screen.getByLabelText("Email"), "priya@example.com");
  await user.click(screen.getByRole("button", { name: "Add contact" }));
  expect(names()).toContain("Priya Shah");
  expect(screen.getByLabelText("Name")).toHaveValue("");
  expect(screen.getByLabelText("Email")).toHaveValue("");
});

test("requires a name", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText("Email"), "priya@example.com");
  await user.click(screen.getByRole("button", { name: "Add contact" }));
  expect(screen.getByText("Name is required")).toBeInTheDocument();
  expect(names()).toHaveLength(4);
});

test("requires a valid email", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText("Name"), "Priya Shah");
  await user.type(screen.getByLabelText("Email"), "not-an-email");
  await user.click(screen.getByRole("button", { name: "Add contact" }));
  expect(screen.getByText("Enter a valid email")).toBeInTheDocument();
  expect(names()).toHaveLength(4);
});

test("deletes a contact", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Delete Ana Silva" }));
  expect(names()).toEqual(["Sam Taylor", "Joe Bloggs", "Jordan Lee"]);
});

test("filters by name as you type, ignoring case", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText("Search"), "JO");
  expect(names()).toEqual(["Joe Bloggs", "Jordan Lee"]);
  await user.clear(screen.getByLabelText("Search"));
  expect(names()).toHaveLength(4);
});

test("sorts A to Z", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Sort A to Z" }));
  expect(names()).toEqual(["Ana Silva", "Joe Bloggs", "Jordan Lee", "Sam Taylor"]);
});

test("never changes the original data", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText("Name"), "Priya Shah");
  await user.type(screen.getByLabelText("Email"), "priya@example.com");
  await user.click(screen.getByRole("button", { name: "Add contact" }));
  await user.click(screen.getByRole("button", { name: "Sort A to Z" }));
  expect(contacts.map((c) => c.name)).toEqual(["Sam Taylor", "Joe Bloggs", "Ana Silva", "Jordan Lee"]);
});
