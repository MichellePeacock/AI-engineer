import { render, screen } from "@testing-library/react";
import App from "./App.jsx";

beforeEach(() => { vi.stubGlobal("fetch", vi.fn()); });
afterEach(() => { vi.unstubAllGlobals(); });

test("asks our own server for the quote, with no key", async () => {
  fetch.mockResolvedValue({ ok: true, json: async () => ({ text: "Ship it.", author: "Sam" }) });
  render(<App />);
  expect(await screen.findByText("Ship it.")).toBeInTheDocument();
  const [url, options] = fetch.mock.calls[0];
  expect(url).toBe("/api/quote");
  expect(JSON.stringify(options ?? {})).not.toMatch(/key/i);
});
