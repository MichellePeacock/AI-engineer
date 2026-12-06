const { runToolLoop } = require("../src/loop");
const { TOOLS, HANDLERS, getOrder } = require("../src/orders");
const { fakeClient, text } = require("./fakeClient");

const toolUse = (id, name, input) => ({
  stop_reason: "tool_use",
  content: [{ type: "text", text: "Let me check." }, { type: "tool_use", id, name, input }],
});
const base = { model: "claude-sonnet-5-5", system: "Be helpful.", tools: TOOLS, handlers: HANDLERS };

describe("getOrder", () => {
  test("hides the internal cost price", () => {
    const order = getOrder({ order_id: "ORD-1001" });
    expect(order.status).toBe("shipped");
    expect(order).not.toHaveProperty("cost_price");
  });
  test("checks the ID format and that it exists", () => {
    expect(() => getOrder({ order_id: "1001; DROP TABLE" })).toThrow("order_id must look like ORD-1234");
    expect(() => getOrder({ order_id: "ORD-9999" })).toThrow("No order ORD-9999");
  });
});

describe("runToolLoop", () => {
  test("answers directly when no tool is needed", async () => {
    const client = fakeClient([text("Hello! How can I help?")]);
    const r = await runToolLoop({ ...base, client, question: "Hi" });
    expect(r.answer).toBe("Hello! How can I help?");
    expect(r.turns).toBe(1);
    expect(r.toolCalls).toEqual([]);
  });

  test("runs the tool and sends the result back", async () => {
    const client = fakeClient([toolUse("tu_1", "get_order", { order_id: "ORD-1002" }), text("It's being processed, due 5 November.")]);
    const r = await runToolLoop({ ...base, client, question: "Where's ORD-1002?" });
    expect(r.answer).toBe("It's being processed, due 5 November.");
    expect(r.turns).toBe(2);
    const second = client.calls[1];
    expect(second.tools).toEqual(TOOLS);
    expect(second.messages).toHaveLength(3);
    expect(second.messages[1].role).toBe("assistant");
    const [result] = second.messages[2].content;
    expect(result).toMatchObject({ type: "tool_result", tool_use_id: "tu_1" });
    expect(JSON.parse(result.content)).toMatchObject({ id: "ORD-1002", status: "processing" });
    expect(result.content).not.toMatch(/cost_price/);
  });

  test("reports tool errors to the model instead of crashing", async () => {
    const client = fakeClient([toolUse("tu_1", "get_order", { order_id: "banana" }), text("That doesn't look like an order ID.")]);
    const r = await runToolLoop({ ...base, client, question: "Where's banana?" });
    const [result] = client.calls[1].messages[2].content;
    expect(result).toEqual({ type: "tool_result", tool_use_id: "tu_1", content: "order_id must look like ORD-1234", is_error: true });
    expect(r.toolCalls).toEqual([{ name: "get_order", input: { order_id: "banana" }, isError: true }]);
  });

  test("handles unknown tools", async () => {
    const client = fakeClient([toolUse("tu_1", "refund_order", { order_id: "ORD-1001" }), text("I can't do refunds.")]);
    await runToolLoop({ ...base, client, question: "Refund me" });
    expect(client.calls[1].messages[2].content[0]).toMatchObject({ content: "Unknown tool: refund_order", is_error: true });
  });

  test("runs every tool call in one turn and replies in one message", async () => {
    const both = { stop_reason: "tool_use", content: [
      { type: "tool_use", id: "a", name: "get_order", input: { order_id: "ORD-1001" } },
      { type: "tool_use", id: "b", name: "get_order", input: { order_id: "ORD-1002" } },
    ] };
    const client = fakeClient([both, text("Both found.")]);
    await runToolLoop({ ...base, client, question: "Both orders?" });
    expect(client.calls[1].messages[2].content.map((r) => r.tool_use_id)).toEqual(["a", "b"]);
  });

  test("stops runaway loops", async () => {
    const forever = Array.from({ length: 5 }, (_, i) => toolUse(`tu_${i}`, "get_order", { order_id: "ORD-1001" }));
    const client = fakeClient(forever);
    await expect(runToolLoop({ ...base, client, question: "Loop", maxTurns: 3 })).rejects.toThrow("Stopped after 3 turns");
    expect(client.calls).toHaveLength(3);
  });

  test("adds up usage and cost across turns", async () => {
    const client = fakeClient([toolUse("tu_1", "get_order", { order_id: "ORD-1001" }), text("Shipped.")]);
    const r = await runToolLoop({ ...base, client, question: "ORD-1001?" });
    expect(r.usage).toEqual({ input_tokens: 200, output_tokens: 40 });
    expect(r.cost).toBeCloseTo((200 * 2 + 40 * 10) / 1_000_000, 10);
  });
});
