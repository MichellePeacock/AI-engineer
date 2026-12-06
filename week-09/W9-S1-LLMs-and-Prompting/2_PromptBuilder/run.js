// Send a built prompt to Claude and print the reply and its cost (needs a key in .env).
const Anthropic = require("@anthropic-ai/sdk");
const { buildPrompt } = require("./src/buildPrompt");

const prompt = buildPrompt({
  role: "a friendly senior web developer who mentors career changers",
  task: "Explain what an HTTP status code is.",
  context: "The learner has just finished week 3 of a coding course and has used fetch.",
  format: "Two short paragraphs, then one example",
  constraints: ["Under 120 words", "UK English", "No jargon without a plain explanation"],
});

new Anthropic()
  // Thinking tokens count towards max_tokens. Low effort keeps this short reply from being cut off.
  .messages.create({ model: process.env.ANTHROPIC_MODEL, max_tokens: 400, output_config: { effort: "low" }, ...prompt })
  .then((res) => {
    console.log(res.content.filter((b) => b.type === "text").map((b) => b.text).join(""));
    console.log(`\n${res.usage.input_tokens} tokens in, ${res.usage.output_tokens} tokens out`);
  })
  .catch((err) => console.error(err.message));
