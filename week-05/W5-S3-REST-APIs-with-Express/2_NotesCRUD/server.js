const app = require("./app");

const PORT = process.env.PORT ?? 3001;
app.listen(PORT, () => {
  console.log(`Notes API running at http://localhost:${PORT}/api/notes`);
});
