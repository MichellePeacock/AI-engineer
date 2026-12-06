const request = require("supertest");
const { createApp } = require("../src/app");
const store = require("../src/store");

const app = createApp();
const as = (user) => ({ "x-user-id": user });
const BOOKING = { room: "Ada", date: "2026-12-01", slot: "09:00" };

beforeEach(() => store.reset());

test("needs a logged-in user", async () => {
  expect((await request(app).get("/api/bookings")).status).toBe(401);
});

test("books a room", async () => {
  const res = await request(app).post("/api/bookings").set(as("alice")).send(BOOKING);
  expect(res.status).toBe(201);
  expect(res.body).toMatchObject({ id: 1, ...BOOKING, userId: "alice", status: "confirmed" });
});

test.each([
  [{ ...BOOKING, room: "Kitchen" }, /room/],
  [{ ...BOOKING, date: "01/12/2026" }, /date/],
  [{ ...BOOKING, slot: "10:00" }, /slot/],
])("rejects invalid bookings", async (body, message) => {
  const res = await request(app).post("/api/bookings").set(as("alice")).send(body);
  expect(res.status).toBe(400);
  expect(res.body.error).toMatch(message);
});

test("won't double-book a slot", async () => {
  await request(app).post("/api/bookings").set(as("alice")).send(BOOKING);
  const res = await request(app).post("/api/bookings").set(as("bob")).send(BOOKING);
  expect(res.status).toBe(409);
});

test("users only see their own bookings", async () => {
  await request(app).post("/api/bookings").set(as("alice")).send(BOOKING);
  await request(app).post("/api/bookings").set(as("bob")).send({ ...BOOKING, room: "Turing" });
  const res = await request(app).get("/api/bookings").set(as("bob"));
  expect(res.body.map((b) => b.room)).toEqual(["Turing"]);
});
