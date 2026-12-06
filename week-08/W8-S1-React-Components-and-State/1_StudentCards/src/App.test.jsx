import { render, screen } from "@testing-library/react";
import App from "./App.jsx";
import Student from "./components/Student.jsx";

describe("Student", () => {
  test("shows the name, age and course from its props", () => {
    render(<Student name="Zara Ali" age={20} course="Data" />);
    expect(screen.getByRole("heading", { name: "Zara Ali" })).toBeInTheDocument();
    expect(screen.getByText("Age: 20")).toBeInTheDocument();
    expect(screen.getByText("Data")).toBeInTheDocument();
  });

  test("shows the badge only for students over 21", () => {
    const { rerender } = render(<Student name="Zara Ali" age={22} course="Data" />);
    expect(screen.getByText("Mature student")).toBeInTheDocument();
    rerender(<Student name="Zara Ali" age={21} course="Data" />);
    expect(screen.queryByText("Mature student")).not.toBeInTheDocument();
  });
});

describe("App", () => {
  // React only warns about a missing key once, so this test must render App first
  test("gives every list item a key", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<App />);
    const messages = spy.mock.calls.flat().join(" ");
    spy.mockRestore();
    expect(messages).not.toMatch(/key/);
  });

  test("renders one list item per student", () => {
    render(<App />);
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
  });

  test("shows how many students there are", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "5 students" })).toBeInTheDocument();
  });

  test("marks the two students over 21", () => {
    render(<App />);
    expect(screen.getAllByText("Mature student")).toHaveLength(2);
  });
});
