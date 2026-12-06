const { createApp } = require("./src/app");

const origins = (process.env.CLIENT_ORIGINS ?? "http://localhost:5173").split(",").map((o) => o.trim());
const port = process.env.PORT ?? 3001;
createApp({ origins }).listen(port, () => console.log(`API on http://localhost:${port}`));
