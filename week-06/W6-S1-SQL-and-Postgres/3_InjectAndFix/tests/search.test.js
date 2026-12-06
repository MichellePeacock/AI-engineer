const request = require("supertest");
const app = require("../app");
const pool = require("../db");

afterAll(() => pool.end());

test("finds a customer by exact name", async () => {
  const res = await request(app).get("/api/customers").query({ name: "Alice Johnson" });
  expect(res.status).toBe(200);
  expect(res.body).toHaveLength(1);
});

test("treats a classic injection as a plain name", async () => {
  const res = await request(app).get("/api/customers").query({ name: "x' OR '1'='1" });
  expect(res.status).toBe(200);
  expect(res.body).toHaveLength(0);
});

test("a stacked DROP TABLE does nothing", async () => {
  await request(app).get("/api/customers").query({ name: "x'; DROP TABLE order_items; --" });
  const check = await pool.query("SELECT to_regclass('public.order_items') AS t");
  expect(check.rows[0].t).not.toBeNull();
});

test("sorts by an allowed column", async () => {
  const res = await request(app).get("/api/customers").query({ name: "Alice Johnson", sort: "country" });
  expect(res.status).toBe(200);
});

test("falls back to a safe sort for unknown values", async () => {
  const res = await request(app).get("/api/customers").query({ name: "Alice Johnson", sort: "nonsense" });
  expect(res.status).toBe(200);
  expect(res.body).toHaveLength(1);
});

test("an injection through the sort option does nothing", async () => {
  await request(app).get("/api/customers").query({ name: "Alice Johnson", sort: "country; DROP TABLE order_items" });
  const check = await pool.query("SELECT to_regclass('public.order_items') AS t");
  expect(check.rows[0].t).not.toBeNull();
});
