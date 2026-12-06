const fs = require("fs");
const os = require("os");
const path = require("path");
const request = require("supertest");
const app = require("../app");

// Each test gets its own empty data file.
beforeEach(() => {
  process.env.NOTES_FILE = path.join(os.tmpdir(), `notes-test-${Date.now()}-${Math.random()}.json`);
});
afterEach(() => {
  fs.rmSync(process.env.NOTES_FILE, { force: true });
});

async function createNote(note = { title: "Shopping", body: "Milk" }) {
  const res = await request(app).post("/api/notes").send(note);
  return res.body;
}

describe("GET /api/notes", () => {
  test("starts empty", async () => {
    const res = await request(app).get("/api/notes");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});

describe("POST /api/notes", () => {
  test("creates a note and returns 201", async () => {
    const res = await request(app).post("/api/notes").send({ title: "Shopping", body: "Milk" });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ title: "Shopping", body: "Milk" });
    expect(res.body.id).toBeDefined();
  });

  test("rejects an invalid note with 400", async () => {
    const res = await request(app).post("/api/notes").send({ title: "" });
    expect(res.status).toBe(400);
    expect(res.body.errors).toContain("Title is required");
  });

  test("ignores fields it doesn't expect", async () => {
    const res = await request(app).post("/api/notes").send({ title: "Hi", isAdmin: true });
    expect(res.body.isAdmin).toBeUndefined();
  });
});

describe("GET /api/notes/:id", () => {
  test("returns 404 for a note that doesn't exist", async () => {
    const res = await request(app).get("/api/notes/nope");
    expect(res.status).toBe(404);
  });

  test("returns a note that exists", async () => {
    const note = await createNote();
    const res = await request(app).get(`/api/notes/${note.id}`);
    expect(res.status).toBe(200);
    expect(res.body.title).toBe("Shopping");
  });
});

describe("PUT /api/notes/:id", () => {
  test("updates a note", async () => {
    const note = await createNote();
    const res = await request(app).put(`/api/notes/${note.id}`).send({ title: "Groceries", body: "Eggs" });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ id: note.id, title: "Groceries", body: "Eggs" });
  });

  // TODO: 400 for an invalid update, and 404 for a missing note
});

describe("DELETE /api/notes/:id", () => {
  test("deletes a note and returns 204", async () => {
    const note = await createNote();
    const res = await request(app).delete(`/api/notes/${note.id}`);
    expect(res.status).toBe(204);
    const after = await request(app).get(`/api/notes/${note.id}`);
    expect(after.status).toBe(404);
  });

  // TODO: 404 when deleting a note that doesn't exist
});
