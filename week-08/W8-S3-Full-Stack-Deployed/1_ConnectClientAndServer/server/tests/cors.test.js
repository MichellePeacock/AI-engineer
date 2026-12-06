const request = require("supertest");
const { createApp } = require("../app");
const { parseOrigins } = require("../origins");

const CLIENT = "http://localhost:5173";
const LIVE = "https://notes-client.onrender.com";
const EVIL = "https://evil.example";
const app = createApp({ origins: [CLIENT, LIVE] });

describe("parseOrigins", () => {
  test("splits, trims and drops empty entries", () => {
    expect(parseOrigins(` ${CLIENT} , ${LIVE},`)).toEqual([CLIENT, LIVE]);
  });

  test("defaults to the Vite dev server", () => {
    expect(parseOrigins(undefined)).toEqual([CLIENT]);
  });
});

describe("CORS", () => {
  test.each([CLIENT, LIVE])("allows %s", async (origin) => {
    const res = await request(app).get("/api/notes").set("Origin", origin);
    expect(res.status).toBe(200);
    expect(res.headers["access-control-allow-origin"]).toBe(origin);
  });

  test("doesn't allow other websites", async () => {
    const res = await request(app).get("/api/notes").set("Origin", EVIL);
    expect(res.headers["access-control-allow-origin"]).toBeUndefined();
  });

  test("never answers with a wildcard", async () => {
    const res = await request(app).get("/api/notes").set("Origin", CLIENT);
    expect(res.headers["access-control-allow-origin"]).not.toBe("*");
  });

  test("answers the preflight for a JSON POST with a token", async () => {
    const res = await request(app)
      .options("/api/notes")
      .set("Origin", CLIENT)
      .set("Access-Control-Request-Method", "POST")
      .set("Access-Control-Request-Headers", "content-type,authorization");
    expect(res.status).toBe(204);
    expect(res.headers["access-control-allow-origin"]).toBe(CLIENT);
    expect(res.headers["access-control-allow-headers"]).toMatch(/authorization/i);
  });

  test("doesn't approve a preflight from other websites", async () => {
    const res = await request(app)
      .options("/api/notes")
      .set("Origin", EVIL)
      .set("Access-Control-Request-Method", "POST");
    expect(res.headers["access-control-allow-origin"]).toBeUndefined();
  });
});

test("the API still works", async () => {
  const res = await request(app).post("/api/notes").send({ title: "  Hi " });
  expect(res.status).toBe(201);
  expect(res.body.title).toBe("Hi");
});
