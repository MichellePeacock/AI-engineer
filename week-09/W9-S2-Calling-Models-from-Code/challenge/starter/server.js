const Anthropic = require("@anthropic-ai/sdk");
const { createApp } = require("./app");

const app = createApp({ client: new Anthropic(), model: process.env.ANTHROPIC_MODEL });
const port = process.env.PORT ?? 3001;
app.listen(port, () => console.log(`API on http://localhost:${port}`));
