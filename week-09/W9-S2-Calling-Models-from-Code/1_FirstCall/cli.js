const { askRaw } = require("./src/raw");
const { ask } = require("./src/sdk");

const prompt = process.argv.slice(2).join(" ") || "In one sentence, what is an API?";
const model = process.env.ANTHROPIC_MODEL;

(async () => {
  const raw = await askRaw(prompt, { apiKey: process.env.ANTHROPIC_API_KEY, model });
  console.log("fetch:", raw.text, raw.usage);
  const viaSdk = await ask(prompt, { model });
  console.log("SDK:  ", viaSdk.text, viaSdk.usage);
})().catch((err) => console.error(err.message));
