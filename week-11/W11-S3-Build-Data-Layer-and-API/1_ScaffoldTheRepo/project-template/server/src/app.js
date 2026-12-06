const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

function createApp({ origins = ["http://localhost:5173"] } = {}) {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: origins }));
  app.use(express.json({ limit: "50kb" }));

  app.get("/api/health", (req, res) => res.json({ ok: true }));

  // Your routes go here, each in its own file under src/routes/

  app.use((req, res) => res.status(404).json({ error: "Not found" }));
  // Errors: log the detail on the server, send a generic message to the client
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  });
  return app;
}

module.exports = { createApp };
