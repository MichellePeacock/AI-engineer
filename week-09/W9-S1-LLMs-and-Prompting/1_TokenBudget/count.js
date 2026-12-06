// Compare your estimate with the real token count from the API (needs a key in .env).
const Anthropic = require("@anthropic-ai/sdk");
const { estimateTokens } = require("./src/budget");

const text = process.argv.slice(2).join(" ") || "Explain what a token is to a new developer, in two sentences.";
const client = new Anthropic();

client.messages
  .countTokens({ model: process.env.ANTHROPIC_MODEL, messages: [{ role: "user", content: text }] })
  .then(({ input_tokens }) => {
    console.log(`Characters: ${text.length}`);
    console.log(`Your estimate: ${estimateTokens(text)} tokens`);
    console.log(`The API says: ${input_tokens} tokens (including a little request overhead)`);
  })
  .catch((err) => console.error(err.message));
