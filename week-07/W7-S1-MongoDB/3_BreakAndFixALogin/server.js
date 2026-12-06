const app = require("./app");
const db = require("./db");

const PORT = process.env.PORT ?? 3001;
db.connect().then(() => app.listen(PORT, () => console.log(`Login demo on http://localhost:${PORT}`)));
