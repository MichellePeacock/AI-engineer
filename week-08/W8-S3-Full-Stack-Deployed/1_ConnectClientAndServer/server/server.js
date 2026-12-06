const { createApp } = require("./app");
const { parseOrigins } = require("./origins");

const port = process.env.PORT ?? 3001;
const origins = parseOrigins(process.env.CLIENT_ORIGINS);

createApp({ origins }).listen(port, () => {
  console.log(`API on http://localhost:${port}, allowing ${origins.join(", ")}`);
});
