const express = require("express");
const cors = require("cors");

// fetchImpl is passed in so the tests can replace the real network call
function createApp({ origins = ["http://localhost:5173"], quotesUrl, quotesKey, fetchImpl = fetch } = {}) {
  const app = express();

  // TODO 1: add security headers with helmet: app.use(helmet())
  //   It sets Content-Security-Policy, X-Content-Type-Options and more,
  //   and removes the X-Powered-By header that tells attackers you run Express.

  app.use(cors({ origin: origins }));

  // TODO 2: GET /api/quote
  //   Call `${quotesUrl}/v1/random` with fetchImpl, sending the header "x-api-key": quotesKey.
  //   If the upstream reply isn't ok, or the call throws, respond 502 with
  //   { error: "Quote service unavailable" }. Never send the key, or the upstream error, to the client.
  //   On success, respond with { text, author } only.
  app.get("/api/quote", (req, res) => {
    res.status(501).json({ error: "Not implemented" });
  });

  app.use((req, res) => res.status(404).json({ error: "Not found" }));
  return app;
}

module.exports = { createApp };
