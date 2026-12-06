import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookSearch from "./BookSearch.jsx";

const ok = (docs) => ({ ok: true, status: 200, json: async () => ({ docs }) });
const DUNE = { key: "/works/1", title: "Dune", author_name: ["Frank Herbert"], first_publish_year: 1965 };
const HOBBIT = { key: "/works/2", title: "The Hobbit", author_name: ["J. R. R. Tolkien"], first_publish_year: 1937 };

function deferred() {
  let resolve;
  const promise = new Promise((r) => { resolve = r; });
  return { promise, resolve };
}

async function search(user, text) {
  const box = screen.getByLabelText("Search books");
  await user.clear(box);
  await user.type(box, text);
  await user.click(screen.getByRole("button", { name: "Search" }));
}

beforeEach(() => { vi.stubGlobal("fetch", vi.fn()); });
afterEach(() => { vi.unstubAllGlobals(); });

test("waits for a search before fetching", () => {
  render(<BookSearch />);
  expect(screen.getByText("Search for a book to begin.")).toBeInTheDocument();
  expect(fetch).not.toHaveBeenCalled();
});

test("shows loading, then the results", async () => {
  const user = userEvent.setup();
  fetch.mockResolvedValue(ok([DUNE]));
  render(<BookSearch />);
  await search(user, "dune");
  expect(await screen.findByText("Dune")).toBeInTheDocument();
  expect(screen.getByText(/Frank Herbert/)).toBeInTheDocument();
  expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
});

test("shows loading while waiting", async () => {
  const user = userEvent.setup();
  fetch.mockReturnValue(new Promise(() => {}));
  render(<BookSearch />);
  await search(user, "dune");
  expect(screen.getByText("Loading...")).toBeInTheDocument();
});

test("encodes the query and passes an abort signal", async () => {
  const user = userEvent.setup();
  fetch.mockResolvedValue(ok([]));
  render(<BookSearch />);
  await search(user, "c++ & rust");
  const [url, options] = fetch.mock.calls[0];
  expect(url).toContain("q=c%2B%2B%20%26%20rust");
  expect(options.signal).toBeInstanceOf(AbortSignal);
});

test("says when nothing was found", async () => {
  const user = userEvent.setup();
  fetch.mockResolvedValue(ok([]));
  render(<BookSearch />);
  await search(user, "zzzz");
  expect(await screen.findByText("No books found.")).toBeInTheDocument();
});

test("shows an error when the server fails", async () => {
  const user = userEvent.setup();
  fetch.mockResolvedValue({ ok: false, status: 500, json: async () => ({}) });
  render(<BookSearch />);
  await search(user, "dune");
  expect(await screen.findByRole("alert")).toHaveTextContent("Something went wrong");
});

test("shows an error when the network fails", async () => {
  const user = userEvent.setup();
  fetch.mockRejectedValue(new TypeError("Failed to fetch"));
  render(<BookSearch />);
  await search(user, "dune");
  expect(await screen.findByRole("alert")).toBeInTheDocument();
});

test("an old, slow search never overwrites a newer one", async () => {
  const user = userEvent.setup();
  const slow = deferred();
  const fast = deferred();
  fetch.mockReturnValueOnce(slow.promise).mockReturnValueOnce(fast.promise);
  render(<BookSearch />);

  await search(user, "dune");
  await search(user, "hobbit");
  expect(fetch.mock.calls[0][1].signal.aborted).toBe(true);

  await act(async () => fast.resolve(ok([HOBBIT])));
  expect(await screen.findByText("The Hobbit")).toBeInTheDocument();

  await act(async () => slow.resolve(ok([DUNE])));
  expect(screen.queryByText("Dune")).not.toBeInTheDocument();
  expect(screen.getByText("The Hobbit")).toBeInTheDocument();
});
