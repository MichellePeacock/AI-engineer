import { getNotes, addNote } from "./api.js";

beforeEach(() => { vi.stubGlobal("fetch", vi.fn()); });
afterEach(() => { vi.unstubAllGlobals(); });

test("getNotes calls /api/notes", async () => {
  fetch.mockResolvedValue({ ok: true, json: async () => [{ id: 1, title: "Hi" }] });
  expect(await getNotes()).toEqual([{ id: 1, title: "Hi" }]);
  expect(fetch).toHaveBeenCalledWith("/api/notes");
});

test("addNote POSTs JSON and returns the note", async () => {
  fetch.mockResolvedValue({ ok: true, status: 201, json: async () => ({ id: 2, title: "New" }) });
  expect(await addNote("New")).toEqual({ id: 2, title: "New" });
  const [url, options] = fetch.mock.calls[0];
  expect(url).toBe("/api/notes");
  expect(options.method).toBe("POST");
  expect(options.headers["Content-Type"]).toBe("application/json");
  expect(JSON.parse(options.body)).toEqual({ title: "New" });
});

test("addNote throws the server's error message", async () => {
  fetch.mockResolvedValue({ ok: false, status: 400, json: async () => ({ error: "Title is required" }) });
  await expect(addNote("")).rejects.toThrow("Title is required");
});
