const { costOf } = require("./pricing");

// Run a conversation in which Claude may call tools, until it gives a final answer.
//
// TODO 2: runToolLoop({ client, model, system, question, tools, handlers, maxTurns = 5 })
//   messages starts as [{ role: "user", content: question }]
//   Repeat:
//     - call client.messages.create({ model, max_tokens: 1024, system, tools, messages })
//     - add the usage to a running total, and count the turn
//     - push { role: "assistant", content: response.content } onto messages
//     - if response.stop_reason isn't "tool_use", return the final answer (see below)
//     - otherwise, for every block of type "tool_use" in response.content, run the handler:
//         unknown tool   -> { type: "tool_result", tool_use_id, content: `Unknown tool: ${name}`, is_error: true }
//         handler throws -> { ..., content: err.message, is_error: true }
//         success        -> { ..., content: JSON.stringify(result) }
//       record each call in toolCalls as { name, input, isError }
//     - push ONE user message whose content is the array of all the tool_result blocks
//     - if you've used maxTurns turns and Claude still wants tools, throw new Error(`Stopped after ${maxTurns} turns`)
//   Return { answer, turns, usage: { input_tokens, output_tokens }, cost: costOf(usage, model), toolCalls }
//   where answer joins the text blocks of the last response.
async function runToolLoop({ client, model, system, question, tools, handlers, maxTurns = 5 }) {
  throw new Error("Not implemented");
}

module.exports = { runToolLoop };
