const express = require("express");

// The Anthropic client is passed in, so tests can use a fake one
function createApp({ client, model } = {}) {
  const app = express();
  app.use(express.json({ limit: "20kb" }));

  app.get("/api/health", (req, res) => res.json({ ok: true }));

  // TODO: POST /api/ai/summarise. See the challenge README for the requirements.

  app.use((req, res) => res.status(404).json({ error: "Not found" }));
  return app;
}

module.exports = { createApp };
