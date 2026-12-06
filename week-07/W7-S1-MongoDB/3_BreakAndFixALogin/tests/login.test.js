const bcrypt = require("bcryptjs");
const request = require("supertest");
const app = require("../app");
const db = require("../db");
const User = require("../models/user");

beforeAll(() => db.connect());
beforeEach(async () => {
  await User.deleteMany({});
  await User.create({ email: "admin@example.com", password: await bcrypt.hash("admin-very-secret-password", 12), role: "admin" });
});
afterAll(() => db.disconnect());

const login = (body) => request(app).post("/login").send(body);

test("logs in with the right password", async () => {
  const res = await login({ email: "admin@example.com", password: "admin-very-secret-password" });
  expect(res.status).toBe(200);
});

test("rejects the wrong password", async () => {
  expect((await login({ email: "admin@example.com", password: "wrong" })).status).toBe(401);
});

test.each([
  [{ $ne: null }],
  [{ $gt: "" }],
  [{ $regex: ".*" }],
])("rejects an operator in the password: %p", async (password) => {
  const res = await login({ email: "admin@example.com", password });
  expect([400, 401]).toContain(res.status);
});

test("rejects an operator in the email", async () => {
  const res = await login({ email: { $ne: null }, password: "admin-very-secret-password" });
  expect([400, 401]).toContain(res.status);
});

test("rejects non-string input with 400", async () => {
  expect((await login({ email: "admin@example.com", password: 12345 })).status).toBe(400);
});
