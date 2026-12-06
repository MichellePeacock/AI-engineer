const router = require("express").Router();
const { Note } = require("../models");
const { validateNote } = require("../validateNote");
const { requireAuth } = require("../auth");

// TODO 2: protect every route in this router: router.use(requireAuth)

// TODO 3: scope every query to the logged-in user (req.user.id).
//         The ids in the URL and the body come from the client: never trust them for ownership.

router.get("/", async (req, res) => {
  const notes = await Note.findAll({ order: [["createdAt", "DESC"]] });
  res.json(notes);
});

router.get("/:id", async (req, res) => {
  const note = await Note.findByPk(req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found" });
  res.json(note);
});

router.post("/", async (req, res) => {
  const { valid, errors } = validateNote(req.body);
  if (!valid) return res.status(400).json({ errors });
  const note = await Note.create({ title: req.body.title.trim(), body: req.body.body ?? "", userId: req.body.userId });
  res.status(201).json(note);
});

router.put("/:id", async (req, res) => {
  const { valid, errors } = validateNote(req.body);
  if (!valid) return res.status(400).json({ errors });
  const note = await Note.findByPk(req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found" });
  await note.update({ title: req.body.title.trim(), body: req.body.body ?? "" });
  res.json(note);
});

router.delete("/:id", async (req, res) => {
  const note = await Note.findByPk(req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found" });
  await note.destroy();
  res.status(204).end();
});

module.exports = router;
