const express = require("express");
const { randomUUID } = require("crypto");
const { readNotes, writeNotes } = require("./store");
const { validateNote } = require("./validateNote");

const app = express();
app.use(express.json());

// GET /api/notes: list every note
app.get("/api/notes", async (req, res) => {
  res.json(await readNotes());
});

// GET /api/notes/:id: one note, or 404
app.get("/api/notes/:id", async (req, res) => {
  const notes = await readNotes();
  const note = notes.find((n) => n.id === req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found" });
  res.json(note);
});

// POST /api/notes: validate, then save only the fields we expect
app.post("/api/notes", async (req, res) => {
  const { valid, errors } = validateNote(req.body);
  if (!valid) return res.status(400).json({ errors });

  const now = new Date().toISOString();
  const note = {
    id: randomUUID(),
    title: req.body.title.trim(),
    body: req.body.body ?? "",
    createdAt: now,
    updatedAt: now,
  };
  const notes = await readNotes();
  notes.push(note);
  await writeNotes(notes);
  res.status(201).json(note);
});

// TODO 1: PUT /api/notes/:id
//   - validate the body (400 with errors if invalid)
//   - 404 if the note doesn't exist
//   - replace title and body only, update updatedAt, save, and return 200 with the note

// TODO 2: DELETE /api/notes/:id
//   - 404 if the note doesn't exist
//   - otherwise remove it, save, and return 204 with no body: res.status(204).end()

// 404 for unknown API routes
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Last resort: never send stack traces to the client
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

module.exports = app;
