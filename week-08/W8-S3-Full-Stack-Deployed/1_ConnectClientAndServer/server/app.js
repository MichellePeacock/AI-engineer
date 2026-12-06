const express = require("express");
const cors = require("cors");

function createApp({ origins = [] } = {}) {
  const app = express();

  // The starter reflects whatever Origin the browser sends, with credentials allowed.
  // That means ANY website can call this API from a visitor's browser and read the reply.
  // TODO 2: allow only the origins passed in. The cors package accepts an array:
  //   cors({ origin: origins, credentials: true })
  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json());

  const notes = [
    { id: 1, title: "Welcome", body: "Your API and your React app are talking." },
  ];

  app.get("/api/notes", (req, res) => res.json(notes));

  app.post("/api/notes", (req, res) => {
    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
    if (!title) return res.status(400).json({ error: "Title is required" });
    const note = { id: notes.length + 1, title, body: String(req.body.body ?? "") };
    notes.push(note);
    res.status(201).json(note);
  });

  app.use((req, res) => res.status(404).json({ error: "Not found" }));
  return app;
}

module.exports = { createApp };
