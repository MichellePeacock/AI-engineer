import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { AuthProvider, useAuth } from "./auth/AuthContext.jsx";
import AppRoutes from "./AppRoutes.jsx";
import * as api from "./api.js";

vi.mock("./api.js", () => ({ login: vi.fn() }));

const ALICE = { token: "token-abc", user: { id: 1, name: "Alice", email: "alice@example.com" } };

function TokenProbe() {
  const { token } = useAuth();
  return <output aria-label="token">{token ?? "none"}</output>;
}

function renderAt(path) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
        <TokenProbe />
      </MemoryRouter>
    </AuthProvider>
  );
}

async function logIn(user, email = "alice@example.com", password = "password123") {
  await user.type(screen.getByLabelText("Email"), email);
  await user.type(screen.getByLabelText("Password"), password);
  await user.click(screen.getByRole("button", { name: "Log in" }));
}

beforeEach(() => {
  localStorage.clear();
  api.login.mockReset();
});

test("the dashboard redirects to login when logged out", () => {
  renderAt("/dashboard");
  expect(screen.getByRole("heading", { name: "Log in" })).toBeInTheDocument();
});

test("a fake token in localStorage doesn't unlock the dashboard", () => {
  localStorage.setItem("token", "made-up");
  renderAt("/dashboard");
  expect(screen.getByRole("heading", { name: "Log in" })).toBeInTheDocument();
});

test("logging in shows the dashboard", async () => {
  const user = userEvent.setup();
  api.login.mockResolvedValue(ALICE);
  renderAt("/dashboard");
  await logIn(user);
  expect(api.login).toHaveBeenCalledWith("alice@example.com", "password123");
  expect(await screen.findByRole("heading", { name: "Hello, Alice" })).toBeInTheDocument();
});

test("the token is kept in memory, not in localStorage", async () => {
  const user = userEvent.setup();
  api.login.mockResolvedValue(ALICE);
  renderAt("/login");
  await logIn(user);
  await screen.findByRole("heading", { name: "Hello, Alice" });
  expect(screen.getByLabelText("token")).toHaveTextContent("token-abc");
  expect(localStorage.length).toBe(0);
});

test("a failed login shows the error and stays on the login page", async () => {
  const user = userEvent.setup();
  api.login.mockRejectedValue(new Error("Email or password is incorrect"));
  renderAt("/login");
  await logIn(user, "alice@example.com", "wrong");
  expect(await screen.findByRole("alert")).toHaveTextContent("Email or password is incorrect");
  expect(screen.getByRole("heading", { name: "Log in" })).toBeInTheDocument();
});

test("logging out clears the user and the token", async () => {
  const user = userEvent.setup();
  api.login.mockResolvedValue(ALICE);
  renderAt("/dashboard");
  await logIn(user);
  await user.click(await screen.findByRole("button", { name: "Log out" }));
  expect(await screen.findByRole("heading", { name: "Log in" })).toBeInTheDocument();
  expect(screen.getByLabelText("token")).toHaveTextContent("none");
});

test("useAuth outside the provider explains the problem", () => {
  const spy = vi.spyOn(console, "error").mockImplementation(() => {});
  expect(() => render(<TokenProbe />)).toThrow("useAuth must be used inside <AuthProvider>");
  spy.mockRestore();
});
