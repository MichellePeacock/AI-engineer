const express = require("express");
const { Note } = require("./models");
const { validateNote } = require("./validateNote");

const app = express();
app.use(express.json());

app.get("/api/notes", async (req, res) => {
  const notes = await Note.findAll({ order: [["createdAt", "DESC"]] });
  res.json(notes);
});

app.post("/api/notes", async (req, res) => {
  const { valid, errors } = validateNote(req.body);
  if (!valid) return res.status(400).json({ errors });
  const note = await Note.create({ title: req.body.title.trim(), body: req.body.body ?? "" });
  res.status(201).json(note);
});

// TODO 1: GET /api/notes/:id with Note.findByPk: 404 if not found

// TODO 2: PUT /api/notes/:id: validate, findByPk (404), then note.update({ title, body }) and return it

// TODO 3: DELETE /api/notes/:id: findByPk (404), then note.destroy() and send 204

app.use((req, res) => res.status(404).json({ error: "Not found" }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

module.exports = app;
