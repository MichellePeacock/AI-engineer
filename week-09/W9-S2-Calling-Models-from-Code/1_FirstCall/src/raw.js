// Call the Messages API with nothing but fetch, so you can see exactly what goes over the wire.
const API_URL = "https://api.anthropic.com/v1/messages";
const ANTHROPIC_VERSION = "2026-10-21";

// TODO 1: if apiKey is missing, throw new Error("ANTHROPIC_API_KEY is not set") before calling fetch.
// TODO 2: POST to API_URL with these headers:
//     content-type: application/json
//     anthropic-version: ANTHROPIC_VERSION
//     authorization: Bearer <apiKey>
//   and a JSON body of { model, max_tokens: maxTokens, messages: [{ role: "user", content: prompt }] }
// TODO 3: if the response isn't ok, read the JSON body and
//     throw new Error(`Claude API error ${res.status}: ${body.error.message}`)
// TODO 4: return { text, usage, stopReason }, where text joins every block of type "text".
async function askRaw(prompt, { apiKey, model, maxTokens = 300, fetchImpl = fetch } = {}) {
  throw new Error("Not implemented");
}

module.exports = { askRaw, API_URL, ANTHROPIC_VERSION };
