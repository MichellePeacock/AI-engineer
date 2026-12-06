const { Client } = require("@modelcontextprotocol/sdk/client/index.js");
const { InMemoryTransport } = require("@modelcontextprotocol/sdk/inMemory.js");
const { createServer } = require("../src/server");
const { createStore } = require("../src/store");

let client;
beforeEach(async () => {
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
  await createServer(createStore()).connect(serverSide);
  client = new Client({ name: "test", version: "1.0.0" });
  await client.connect(clientSide);
});
afterEach(() => client.close());

const call = (name, args) => client.callTool({ name, arguments: args });
const body = (result) => JSON.parse(result.content[0].text);
const BOOKING = { room: "Ada", date: "2026-12-01", slot: "09:00", guest: "Sam" };

test("advertises both tools with descriptions and schemas", async () => {
  const { tools } = await client.listTools();
  expect(tools.map((t) => t.name).sort()).toEqual(["create_booking", "list_bookings"]);
  const create = tools.find((t) => t.name === "create_booking");
  expect(create.description).toMatch(/Ada/);
  expect(create.inputSchema.required.sort()).toEqual(["date", "guest", "room", "slot"]);
});

test("creates a booking", async () => {
  const result = await call("create_booking", BOOKING);
  expect(result.isError).toBeFalsy();
  expect(body(result)).toEqual({ id: 1, ...BOOKING });
});

test("rejects invalid input before the tool runs", async () => {
  for (const bad of [{ ...BOOKING, room: "Kitchen" }, { ...BOOKING, date: "1 Dec" }, { ...BOOKING, slot: "10:00" }, { ...BOOKING, guest: "" }]) {
    expect((await call("create_booking", bad)).isError).toBe(true);
  }
});

test("reports a double booking as a tool error", async () => {
  await call("create_booking", BOOKING);
  const result = await call("create_booking", { ...BOOKING, guest: "Ana" });
  expect(result.isError).toBe(true);
  expect(result.content[0].text).toMatch(/already booked/);
});

test("lists bookings, optionally by date", async () => {
  await call("create_booking", BOOKING);
  await call("create_booking", { ...BOOKING, date: "2026-12-02" });
  expect(body(await call("list_bookings", {}))).toHaveLength(2);
  expect(body(await call("list_bookings", { date: "2026-12-02" }))).toEqual([{ id: 2, ...BOOKING, date: "2026-12-02" }]);
});

test("serves the rooms as a resource", async () => {
  const { resources } = await client.listResources();
  expect(resources.map((r) => r.uri)).toContain("bookings://rooms");
  const { contents } = await client.readResource({ uri: "bookings://rooms" });
  expect(JSON.parse(contents[0].text).map((r) => r.name)).toEqual(["Ada", "Turing", "Hopper"]);
});
