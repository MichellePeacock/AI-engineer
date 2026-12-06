// Stands in for a paid third-party API that needs a secret key. Run: npm run upstream
const express = require("express");

const QUOTES = [
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "Simplicity is prerequisite for reliability.", author: "Edsger W. Dijkstra" },
  { text: "Security is a process, not a product.", author: "Bruce Schneier" },
];

const app = express();
app.get("/v1/random", (req, res) => {
  if (req.get("x-api-key") !== process.env.QUOTES_API_KEY) {
    return res.status(401).json({ error: "Invalid API key" });
  }
  res.json(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
});

app.listen(4010, () => console.log("Pretend quotes API on http://localhost:4010"));
