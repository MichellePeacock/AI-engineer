// A small example API. In your project, point the contract tests at your real createApp.
const express = require("express");

function createApp() {
  const app = express();
  app.use(express.json());
  const items = [];

  app.get("/api/health", (req, res) => res.json({ ok: true }));
  app.get("/api/items", (req, res) => res.json(items));
  app.post("/api/items", (req, res) => {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    if (!name) return res.status(400).json({ error: "name is required" });
    const item = { id: items.length + 1, name, done: false };
    items.push(item);
    res.status(201).json(item);
  });
  app.use((req, res) => res.status(404).json({ error: "Not found" }));
  return app;
}

module.exports = { createApp };
