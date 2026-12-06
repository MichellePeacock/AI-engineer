const request = require("supertest");
const app = require("../app");
const sequelize = require("../db");
const { User } = require("../models");

beforeEach(() => sequelize.sync({ force: true }));
afterAll(() => sequelize.close());

const register = (email = "alice@example.com", password = "a-long-test-password") =>
  request(app).post("/api/auth/register").send({ email, password });

test("registers a user without returning the password", async () => {
  const res = await register();
  expect(res.status).toBe(201);
  expect(res.body.email).toBe("alice@example.com");
  expect(res.body.password).toBeUndefined();
});

test("stores a bcrypt hash, not the password", async () => {
  await register();
  const user = await User.scope("withPassword").findOne({ where: { email: "alice@example.com" } });
  expect(user.password).not.toBe("a-long-test-password");
  expect(user.password).toMatch(/^\$2[aby]\$12\$/);
});

test("does not re-hash when other fields change", async () => {
  await register();
  const user = await User.scope("withPassword").findOne({ where: { email: "alice@example.com" } });
  const before = user.password;
  user.email = "alice2@example.com";
  await user.save();
  await user.reload();
  expect(user.password).toBe(before);
});

test("rejects a duplicate email and a short password", async () => {
  await register();
  expect((await register()).status).toBe(409);
  expect((await register("bob@example.com", "short")).status).toBe(400);
});

test("logs in with the right password", async () => {
  await register();
  const res = await request(app).post("/api/auth/login").send({ email: "alice@example.com", password: "a-long-test-password" });
  expect(res.status).toBe(200);
  expect(res.body.password).toBeUndefined();
});

test("gives the same answer for a wrong email and a wrong password", async () => {
  await register();
  const wrongPassword = await request(app).post("/api/auth/login").send({ email: "alice@example.com", password: "nope-nope-nope" });
  const wrongEmail = await request(app).post("/api/auth/login").send({ email: "nobody@example.com", password: "a-long-test-password" });
  expect(wrongPassword.status).toBe(401);
  expect(wrongEmail.status).toBe(401);
  expect(wrongPassword.body).toEqual(wrongEmail.body);
});

test("never lists the hash, even in findAll", async () => {
  await register();
  const users = await User.findAll();
  expect(users[0].password).toBeUndefined();
});
