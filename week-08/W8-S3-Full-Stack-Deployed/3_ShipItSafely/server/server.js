const { createApp } = require("./app");

const app = createApp({
  origins: (process.env.CLIENT_ORIGINS ?? "http://localhost:5173").split(",").map((o) => o.trim()),
  quotesUrl: process.env.QUOTES_API_URL,
  quotesKey: process.env.QUOTES_API_KEY,
});

const port = process.env.PORT ?? 3001;
app.listen(port, () => console.log(`API on http://localhost:${port}`));
