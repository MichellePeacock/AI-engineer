const app = require("./app");

const PORT = process.env.PORT ?? 3001;
app.listen(PORT, () => console.log(`Customer search on http://localhost:${PORT}/api/customers?name=Alice%20Johnson`));
