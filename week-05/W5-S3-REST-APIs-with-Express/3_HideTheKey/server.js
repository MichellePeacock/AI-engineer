const express = require("express");

const app = express();
const PORT = process.env.PORT ?? 3001;

// TODO 1: serve the files in ./public with express.static

// TODO 2: GET /api/quote
//   - call process.env.QUOTES_API_URL with fetch, sending the header
//     { "x-api-key": process.env.QUOTES_API_KEY }
//   - if the upstream response is ok, send its JSON to the browser
//   - if the key is missing, the upstream fails, or fetch throws,
//     respond 502 with { error: "Quote service unavailable" } and log the details on the server
//   - never send the key, or the upstream's error details, to the browser

app.listen(PORT, () => {
  console.log(`Open http://localhost:${PORT}`);
});
