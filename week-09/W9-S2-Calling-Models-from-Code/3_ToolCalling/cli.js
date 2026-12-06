const Anthropic = require("@anthropic-ai/sdk");
const { runToolLoop } = require("./src/loop");
const { TOOLS, HANDLERS } = require("./src/orders");

const question = process.argv.slice(2).join(" ") || "Where's my order ORD-1002, and when will it arrive?";

runToolLoop({
  client: new Anthropic(),
  model: process.env.ANTHROPIC_MODEL,
  system: "You are a helpful order-tracking assistant for a small online shop. Use the tools to answer. Be brief.",
  question,
  tools: TOOLS,
  handlers: HANDLERS,
})
  .then((r) => {
    console.log(r.answer);
    console.log(`\n${r.turns} turns, tools used: ${r.toolCalls.map((c) => c.name).join(", ") || "none"}, cost $${r.cost.toFixed(5)}`);
  })
  .catch((err) => console.error(err.message));
