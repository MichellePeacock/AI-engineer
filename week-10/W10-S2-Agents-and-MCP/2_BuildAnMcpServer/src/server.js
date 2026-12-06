const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js");
const { z } = require("zod");

const SLOTS = ["09:00", "11:00", "14:00", "16:00"];
const json = (value) => ({ content: [{ type: "text", text: JSON.stringify(value, null, 2) }] });

function createServer(store) {
  const server = new McpServer({ name: "bookings", version: "1.0.0" });

  // TODO 1: a tool called "list_bookings"
  //   description: "List room bookings, optionally for one date (YYYY-MM-DD)."
  //   inputSchema: { date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional() }
  //   returns json(store.list(date))
  //
  //   server.registerTool(name, { description, inputSchema }, async (args) => result)

  // TODO 2: a tool called "create_booking"
  //   description: "Book a room for a slot. Rooms: Ada, Turing, Hopper. Slots: 09:00, 11:00, 14:00, 16:00."
  //   inputSchema: room (one of the room names), date (YYYY-MM-DD), slot (one of SLOTS),
  //                guest (a string of 1 to 60 characters)
  //   returns json(store.add({ room, date, slot, guest }))
  //   If store.add throws, return { content: [{ type: "text", text: err.message }], isError: true }

  // TODO 3: a resource called "rooms" at the URI "bookings://rooms"
  //   server.registerResource("rooms", "bookings://rooms",
  //     { description: "The rooms that can be booked", mimeType: "application/json" },
  //     async (uri) => ({ contents: [{ uri: uri.href, mimeType: "application/json", text: JSON.stringify(store.rooms()) }] }))

  return server;
}

module.exports = { createServer, SLOTS };
