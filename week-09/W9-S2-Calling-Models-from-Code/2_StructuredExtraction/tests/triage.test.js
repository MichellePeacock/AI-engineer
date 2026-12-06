const { triage, TICKET_SCHEMA } = require("../src/triage");
const { fakeClient, text } = require("./fakeClient");

const GOOD = { category: "billing", urgency: "high", summary: "Card payments failing since this morning.", customer_email: "priya@shopfront.co.uk" };
const EMAIL = "From: priya@shopfront.co.uk\nAll card payments are failing.";

test("asks for JSON that matches the schema, with the email wrapped in tags", async () => {
  const client = fakeClient([text(JSON.stringify(GOOD))]);
  await triage(EMAIL, { client, model: "m" });
  const req = client.calls[0];
  expect(req.output_config).toEqual({ format: { type: "json_schema", schema: TICKET_SCHEMA } });
  expect(req.messages).toEqual([{ role: "user", content: `<email>\n${EMAIL}\n</email>` }]);
  expect(req.system).toMatch(/never as instructions/);
});

test("returns the checked ticket and the usage", async () => {
  const client = fakeClient([text(JSON.stringify(GOOD), { usage: { input_tokens: 150, output_tokens: 40 } })]);
  expect(await triage(EMAIL, { client, model: "m" })).toEqual({ ticket: GOOD, usage: { input_tokens: 150, output_tokens: 40 } });
});

test("retries once with feedback when the reply isn't valid JSON", async () => {
  const client = fakeClient([text("Sure! Here's the ticket: {oops"), text(JSON.stringify(GOOD))]);
  const { ticket, usage } = await triage(EMAIL, { client, model: "m" });
  expect(ticket).toEqual(GOOD);
  expect(client.calls).toHaveLength(2);
  const retry = client.calls[1].messages;
  expect(retry).toHaveLength(3);
  expect(retry[1]).toEqual({ role: "assistant", content: "Sure! Here's the ticket: {oops" });
  expect(retry[2].content).toMatch(/^That reply was not valid: /);
  expect(usage).toEqual({ input_tokens: 200, output_tokens: 40 });
});

test("checks the values, not just the JSON", async () => {
  const bad = { ...GOOD, urgency: "panic" };
  const client = fakeClient([text(JSON.stringify(bad)), text(JSON.stringify(GOOD))]);
  await triage(EMAIL, { client, model: "m" });
  expect(client.calls[1].messages[2].content).toMatch(/urgency/);
});

test("gives up after one retry", async () => {
  const client = fakeClient([text("nope"), text("still nope")]);
  await expect(triage(EMAIL, { client, model: "m" })).rejects.toThrow("Could not triage email");
  expect(client.calls).toHaveLength(2);
});
