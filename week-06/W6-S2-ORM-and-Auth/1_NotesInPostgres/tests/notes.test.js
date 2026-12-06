const request = require("supertest");
const app = require("../app");
const sequelize = require("../db");
require("../models");

beforeEach(() => sequelize.sync({ force: true }));   // a clean test database for every test
afterAll(() => sequelize.close());

const create = (note = { title: "Shopping", body: "Milk" }) =>
  request(app).post("/api/notes").send(note).then((r) => r.body);

test("lists notes", async () => {
  await create();
  const res = await request(app).get("/api/notes");
  expect(res.status).toBe(200);
  expect(res.body).toHaveLength(1);
});

test("rejects an invalid note", async () => {
  const res = await request(app).post("/api/notes").send({ title: "" });
  expect(res.status).toBe(400);
});

test("gets one note, or 404", async () => {
  const note = await create();
  expect((await request(app).get(`/api/notes/${note.id}`)).status).toBe(200);
  expect((await request(app).get("/api/notes/99999")).status).toBe(404);
});

test("updates a note", async () => {
  const note = await create();
  const res = await request(app).put(`/api/notes/${note.id}`).send({ title: "Groceries", body: "Eggs" });
  expect(res.status).toBe(200);
  expect(res.body.title).toBe("Groceries");
});

test("deletes a note", async () => {
  const note = await create();
  expect((await request(app).delete(`/api/notes/${note.id}`)).status).toBe(204);
  expect((await request(app).get(`/api/notes/${note.id}`)).status).toBe(404);
});
