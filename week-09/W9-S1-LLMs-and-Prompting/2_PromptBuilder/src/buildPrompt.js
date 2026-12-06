// Turn an R-T-C-F-C brief into the system prompt and messages the Messages API expects.
//
// buildPrompt({
//   role: "a senior B2B copywriter",
//   task: "Write three subject lines for our launch email.",
//   context: "The product is a bookkeeping app for UK sole traders.",
//   format: "A numbered list",
//   constraints: ["Under 50 characters each", "UK English", "No emojis"],
//   examples: [{ input: "...", output: "..." }],   // optional few-shot examples
// })
//
// returns
// {
//   system: "You are a senior B2B copywriter.\n\n<context>\nThe product is...\n</context>\n\nFormat: A numbered list\n\nRules:\n- Under 50 characters each\n- UK English\n- No emojis",
//   messages: [ ...each example as a user message then an assistant message..., { role: "user", content: task } ],
// }
//
// TODO 1: throw new Error("role is required") or new Error("task is required") if either is missing or blank.
// TODO 2: build the system prompt from the parts in that order, separated by a blank line.
//   Leave out any part that wasn't given: the word "undefined" must never appear.
// TODO 3: turn each example into two messages, then add the task as the final user message.
function buildPrompt({ role, task, context, format, constraints = [], examples = [] } = {}) {
  return { system: "", messages: [] };
}

module.exports = { buildPrompt };
