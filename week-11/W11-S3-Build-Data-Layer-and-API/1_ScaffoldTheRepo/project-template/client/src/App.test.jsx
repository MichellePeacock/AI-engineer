import { render, screen } from "@testing-library/react";
import App from "./App.jsx";

beforeEach(() => { vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true }))); });
afterEach(() => { vi.unstubAllGlobals(); });

test("shows the API status", async () => {
  render(<App />);
  expect(await screen.findByText("API: up")).toBeInTheDocument();
  expect(fetch).toHaveBeenCalledWith("/api/health");
});
