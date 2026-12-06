// The same call through the official SDK, which adds retries, timeouts and typed errors.
const Anthropic = require("@anthropic-ai/sdk");

// TODO 5: call client.messages.create with the model, max_tokens and one user message,
//   and return the same { text, usage, stopReason } shape as askRaw.
async function ask(prompt, { client = new Anthropic(), model, maxTokens = 300 } = {}) {
  throw new Error("Not implemented");
}

module.exports = { ask };
