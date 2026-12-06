const { costOf } = require("./pricing");

// An agent: a goal, a model, tools, and a loop that stops for the right reasons.
//
// TODO: runAgent({ client, model, system, goal, tools, approve, maxTurns = 6, maxCostUsd = 0.5 })
//   tools is an object like createInboxTools() returns: { name: { definition, sideEffect, handler } }
//   approve is an async function ({ name, input }) => true or false
//
//   messages starts as [{ role: "user", content: goal }]; trace starts as []
//   Each turn:
//     1. call client.messages.create({ model, max_tokens: 1024, system, tools: <all the definitions>, messages })
//        add up the usage; push { type: "model", stopReason } onto the trace
//     2. if the total cost is now over maxCostUsd, return { status: "stopped", reason: "budget", trace, usage }
//     3. push the assistant message; if stop_reason isn't "tool_use", return
//        { status: "done", answer: <joined text>, trace, usage }
//     4. for each tool_use block:
//          unknown tool                   -> is_error result `Unknown tool: ${name}`
//          sideEffect and approve says no -> is_error result "The user declined this action."
//                                            and push { type: "denied", name, input } onto the trace
//          otherwise run the handler      -> JSON result (or an is_error result if it throws)
//                                            and push { type: "tool", name, input } onto the trace
//        push one user message with all the results
//   If the loop runs out of turns: return { status: "stopped", reason: "max_turns", trace, usage }
async function runAgent({ client, model, system, goal, tools, approve, maxTurns = 6, maxCostUsd = 0.5 }) {
  throw new Error("Not implemented");
}

module.exports = { runAgent };
