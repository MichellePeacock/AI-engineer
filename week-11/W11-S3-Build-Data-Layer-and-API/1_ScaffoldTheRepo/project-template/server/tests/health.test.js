const request = require("supertest");
const { createApp } = require("../src/app");

test("health check", async () => {
  const res = await request(createApp()).get("/api/health");
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ ok: true });
  expect(res.headers["x-powered-by"]).toBeUndefined();
});

test("unknown routes are JSON 404s", async () => {
  const res = await request(createApp()).get("/nope");
  expect(res.status).toBe(404);
  expect(res.body.error).toBe("Not found");
});
