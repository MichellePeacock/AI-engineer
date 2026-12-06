// A pretend third-party API, standing in for a real paid service.
// It only answers requests that carry the right x-api-key header.
// Don't change this file: treat it as someone else's server.
const express = require("express");

const app = express();
const KEY = "sk_test_step8up_123";
const QUOTES = [
  "Make it work, make it right, make it fast.",
  "Simple is better than complex.",
  "Code is read much more often than it is written.",
  "Never trust the client.",
];

app.get("/quote", (req, res) => {
  if (req.get("x-api-key") !== KEY) {
    return res.status(401).json({ error: "Invalid or missing API key" });
  }
  const text = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  res.json({ quote: text });
});

app.listen(4000, () => console.log("Upstream quotes API on http://localhost:4000"));
