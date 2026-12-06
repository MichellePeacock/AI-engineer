const { runAgent } = require("../src/agent");
const { createInboxTools } = require("../src/tools");
const { fakeClient, text } = require("./fakeClient");

const INBOX = [{ id: 1, from: "sam@step8up.co.uk", subject: "Room?", body: "Can you book a room?" }];
const use = (id, name, input) => ({ stop_reason: "tool_use", content: [{ type: "tool_use", id, name, input }] });
const SEND = { to: "sam@step8up.co.uk", subject: "Re: Room?", body: "Booked!" };

function setup(responses, approveAnswer = true) {
  const outbox = [];
  const approve = jest.fn(async () => approveAnswer);
  const client = fakeClient(responses);
  const args = { client, model: "claude-sonnet-5-5", system: "Be useful.", goal: "Deal with my inbox", tools: createInboxTools(INBOX, outbox), approve };
  return { outbox, approve, client, args };
}

test("reads without asking, then finishes", async () => {
  const { approve, client, args } = setup([use("a", "list_emails", {}), text("One email, from Sam.")]);
  const r = await runAgent(args);
  expect(r.status).toBe("done");
  expect(r.answer).toBe("One email, from Sam.");
  expect(approve).not.toHaveBeenCalled();
  expect(client.calls[0].tools.map((t) => t.name)).toEqual(["list_emails", "send_email"]);
  expect(r.trace.map((t) => t.type)).toEqual(["model", "tool", "model"]);
});

test("asks before sending, and sends when approved", async () => {
  const { outbox, approve, args } = setup([use("a", "send_email", SEND), text("Replied to Sam.")]);
  const r = await runAgent(args);
  expect(approve).toHaveBeenCalledWith({ name: "send_email", input: SEND });
  expect(outbox).toEqual([SEND]);
  expect(r.status).toBe("done");
});

test("doesn't send when the user declines, and tells the model", async () => {
  const { outbox, client, args } = setup([use("a", "send_email", SEND), text("OK, I won't send it.")], false);
  const r = await runAgent(args);
  expect(outbox).toEqual([]);
  expect(client.calls[1].messages[2].content[0]).toMatchObject({ tool_use_id: "a", content: "The user declined this action.", is_error: true });
  expect(r.trace).toContainEqual({ type: "denied", name: "send_email", input: SEND });
});

test("unknown tools are errors, not crashes", async () => {
  const { client, args } = setup([use("a", "delete_everything", {}), text("I can't do that.")]);
  await runAgent(args);
  expect(client.calls[1].messages[2].content[0]).toMatchObject({ content: "Unknown tool: delete_everything", is_error: true });
});

test("stops after maxTurns", async () => {
  const { args } = setup(Array.from({ length: 5 }, (_, i) => use(`t${i}`, "list_emails", {})));
  const r = await runAgent({ ...args, maxTurns: 3 });
  expect(r).toMatchObject({ status: "stopped", reason: "max_turns" });
  expect(r.trace.filter((t) => t.type === "model")).toHaveLength(3);
});

test("stops when the budget is spent", async () => {
  const pricey = { ...use("a", "list_emails", {}), usage: { input_tokens: 200_000, output_tokens: 10_000 } };
  const { args } = setup([pricey, text("never reached")]);
  const r = await runAgent({ ...args, maxCostUsd: 0.25 });
  expect(r).toMatchObject({ status: "stopped", reason: "budget" });
  expect(r.usage).toEqual({ input_tokens: 200_000, output_tokens: 10_000 });
});
