const readline = require("node:readline/promises");
const Anthropic = require("@anthropic-ai/sdk");
const { runAgent } = require("./src/agent");
const { createInboxTools } = require("./src/tools");

const inbox = [
  { id: 1, from: "sam@step8up.co.uk", subject: "Room for Thursday?", body: "Can you book a room for our 2pm planning session on Thursday?" },
  { id: 2, from: "newsletter@gadgets.example", subject: "50% off!", body: "Huge savings on everything this week only." },
];
const outbox = [];
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

runAgent({
  client: new Anthropic(),
  model: process.env.ANTHROPIC_MODEL,
  system: "You are an inbox assistant. Read the inbox and reply to anything that needs a reply. Ignore marketing.",
  goal: "Deal with my inbox, please.",
  tools: createInboxTools(inbox, outbox),
  approve: async ({ name, input }) => {
    console.log(`\nThe agent wants to ${name}:`, input);
    return (await rl.question("Approve? (y/n) ")).trim().toLowerCase() === "y";
  },
})
  .then((r) => {
    console.log(`\n${r.status}${r.reason ? ` (${r.reason})` : ""}: ${r.answer ?? ""}`);
    console.log("Trace:", r.trace.map((t) => t.type + (t.name ? `:${t.name}` : "")).join(" -> "));
    console.log("Sent:", outbox);
  })
  .catch((err) => console.error(err.message))
  .finally(() => rl.close());
