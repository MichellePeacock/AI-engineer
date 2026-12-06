const request = require("supertest");
const { createApp } = require("../app");

const KEY = "test-key-9f8e7d6c5b4a";
const URL = "https://quotes.example";

function appWith(fetchImpl) {
  return createApp({ quotesUrl: URL, quotesKey: KEY, fetchImpl });
}
const reply = (status, body) => Promise.resolve({ ok: status < 400, status, json: async () => body });

test("gets a quote from the upstream API, sending the key", async () => {
  const fetchImpl = jest.fn(() => reply(200, { text: "Hi", author: "Me", internalId: 7 }));
  const res = await request(appWith(fetchImpl)).get("/api/quote");
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ text: "Hi", author: "Me" });
  const [url, options] = fetchImpl.mock.calls[0];
  expect(url).toBe(`${URL}/v1/random`);
  expect(options.headers["x-api-key"]).toBe(KEY);
});

test("never sends the key to the browser", async () => {
  const fetchImpl = jest.fn(() => reply(200, { text: "Hi", author: "Me" }));
  const res = await request(appWith(fetchImpl)).get("/api/quote");
  expect(JSON.stringify(res.headers) + res.text).not.toContain(KEY);
});

test("a failing upstream API is a 502, without its details", async () => {
  const fetchImpl = jest.fn(() => reply(401, { error: `Invalid API key ${KEY}` }));
  const res = await request(appWith(fetchImpl)).get("/api/quote");
  expect(res.status).toBe(502);
  expect(res.body).toEqual({ error: "Quote service unavailable" });
});

test("a network error is a 502", async () => {
  const fetchImpl = jest.fn(() => Promise.reject(new Error("ECONNREFUSED")));
  const res = await request(appWith(fetchImpl)).get("/api/quote");
  expect(res.status).toBe(502);
  expect(res.text).not.toContain("ECONNREFUSED");
});

test("sends security headers", async () => {
  const fetchImpl = jest.fn(() => reply(200, { text: "Hi", author: "Me" }));
  const res = await request(appWith(fetchImpl)).get("/api/quote");
  expect(res.headers["x-content-type-options"]).toBe("nosniff");
  expect(res.headers["content-security-policy"]).toBeDefined();
  expect(res.headers["x-powered-by"]).toBeUndefined();
});
