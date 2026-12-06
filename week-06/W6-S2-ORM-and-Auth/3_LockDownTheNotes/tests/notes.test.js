const request = require("supertest");
const app = require("../app");
const sequelize = require("../db");
require("../models");

beforeEach(() => sequelize.sync({ force: true }));
afterAll(() => sequelize.close());

async function signUp(email) {
  const res = await request(app).post("/api/auth/register").send({ email, password: "a-long-test-password" });
  return { id: res.body.user.id, auth: { Authorization: `Bearer ${res.body.token}` } };
}

test("rejects requests with no token", async () => {
  expect((await request(app).get("/api/notes")).status).toBe(401);
});

test("rejects a forged token", async () => {
  const res = await request(app).get("/api/notes").set({ Authorization: "Bearer not.a.token" });
  expect(res.status).toBe(401);
});

test("users only see their own notes", async () => {
  const alice = await signUp("alice@example.com");
  const bob = await signUp("bob@example.com");
  await request(app).post("/api/notes").set(alice.auth).send({ title: "Alice's note" });
  await request(app).post("/api/notes").set(bob.auth).send({ title: "Bob's note" });

  const res = await request(app).get("/api/notes").set(alice.auth);
  expect(res.body.map((n) => n.title)).toEqual(["Alice's note"]);
});

test("the owner comes from the token, not the body", async () => {
  const alice = await signUp("alice@example.com");
  const bob = await signUp("bob@example.com");
  const res = await request(app).post("/api/notes").set(alice.auth).send({ title: "Sneaky", userId: bob.id });
  expect(res.status).toBe(201);
  expect(res.body.userId).toBe(alice.id);
});

test("users can't read, change or delete someone else's note", async () => {
  const alice = await signUp("alice@example.com");
  const bob = await signUp("bob@example.com");
  const note = (await request(app).post("/api/notes").set(bob.auth).send({ title: "Bob's note" })).body;

  expect((await request(app).get(`/api/notes/${note.id}`).set(alice.auth)).status).toBe(404);
  expect((await request(app).put(`/api/notes/${note.id}`).set(alice.auth).send({ title: "Hacked" })).status).toBe(404);
  expect((await request(app).delete(`/api/notes/${note.id}`).set(alice.auth)).status).toBe(404);

  const stillThere = await request(app).get(`/api/notes/${note.id}`).set(bob.auth);
  expect(stillThere.body.title).toBe("Bob's note");
});
