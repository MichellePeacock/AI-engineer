// A stand-in for the Anthropic client, so tests run offline and without a key.
// Give it the responses the model "would" send, in order. It records every request.
function fakeClient(responses) {
  const queue = [...responses];
  const calls = [];
  return {
    calls,
    messages: {
      async create(params) {
        calls.push(JSON.parse(JSON.stringify(params)));
        if (queue.length === 0) throw new Error("fakeClient ran out of responses");
        const next = queue.shift();
        if (next instanceof Error) throw next;
        return { stop_reason: "end_turn", usage: { input_tokens: 100, output_tokens: 20 }, ...next };
      },
    },
  };
}

const text = (t, extra = {}) => ({ content: [{ type: "text", text: t }], ...extra });

module.exports = { fakeClient, text };
