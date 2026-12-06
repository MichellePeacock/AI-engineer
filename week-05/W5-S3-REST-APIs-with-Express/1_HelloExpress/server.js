const express = require("express");

const app = express();
const PORT = process.env.PORT ?? 3001;

// Reads JSON request bodies into req.body
app.use(express.json());

// TODO 1: logging middleware: console.log the method and URL, then call next()

app.get("/", (req, res) => {
  res.json({ message: "Welcome to your first Express server" });
});

// TODO 2: GET /hello/:name  ->  { message: "Hello, Sam" }

// TODO 3: GET /add?a=2&b=3  ->  { result: 5 }
//         If either isn't a number, respond 400 with { error: "a and b must be numbers" }

// TODO 4: POST /echo  ->  { received: <the JSON body> }

// TODO 5: 404 for anything else. This must come last.
// Note: app.all("*", ...) throws an error in Express 5. Use app.use((req, res) => { ... }) instead.

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
