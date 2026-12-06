const request = require("supertest");
const { createApp } = require("../app");
const { fakeClient } = require("./fakeClient");

test("health check", async () => {
  const res = await request(createApp({ client: fakeClient([]), model: "m" })).get("/api/health");
  expect(res.body).toEqual({ ok: true });
});

// Write your tests for POST /api/ai/summarise here, using fakeClient so no real calls are made.
