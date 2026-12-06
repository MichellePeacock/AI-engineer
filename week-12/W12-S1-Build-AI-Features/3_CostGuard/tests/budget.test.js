const request = require("supertest");
const { createApp } = require("../src/app");
const { createBudgetStore } = require("../src/budget");
const { fakeClient, text } = require("./fakeClient");

// Each fake reply costs (100 x 2 + 20 x 10) / 1,000,000 = $0.0004 on claude-sonnet-5-5
const reply = () => text("Sure.", { usage: { input_tokens: 100, output_tokens: 20 } });
let day = new Date("2026-12-01T10:00:00Z");
const now = () => day;

function setup(limit, replies = 10) {
  const store = createBudgetStore();
  const client = fakeClient(Array.from({ length: replies }, reply));
  return { store, client, app: createApp({ client, model: "claude-sonnet-5-5", store, dailyLimitUsd: limit, now }) };
}
const ask = (app, user = "alice") => request(app).post("/api/ai/ask").set("x-user-id", user).send({ question: "Hi" });

beforeEach(() => { day = new Date("2026-12-01T10:00:00Z"); });

test("records the cost of each answer", async () => {
  const { app, store } = setup(1);
  await ask(app);
  await ask(app);
  expect(store.spent("alice", "2026-12-01")).toBeCloseTo(0.0008, 10);
});

test("blocks a user who has spent their daily budget, without calling the model", async () => {
  const { app, client } = setup(0.0008);
  expect((await ask(app)).status).toBe(200);
  expect((await ask(app)).status).toBe(200);
  const blocked = await ask(app);
  expect(blocked.status).toBe(429);
  expect(blocked.body.error).toBe("Daily AI budget reached. Try again tomorrow.");
  expect(client.calls).toHaveLength(2);
});

test("budgets are per user", async () => {
  const { app } = setup(0.0004);
  await ask(app, "alice");
  expect((await ask(app, "alice")).status).toBe(429);
  expect((await ask(app, "bob")).status).toBe(200);
});

test("budgets reset the next day", async () => {
  const { app } = setup(0.0004);
  await ask(app);
  expect((await ask(app)).status).toBe(429);
  day = new Date("2026-12-02T09:00:00Z");
  expect((await ask(app)).status).toBe(200);
});
