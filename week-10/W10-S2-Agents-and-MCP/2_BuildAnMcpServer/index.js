// Runs the server over stdio, which is how Claude Code and Claude Desktop start local MCP servers.
// stdout carries the protocol, so log with console.error, never console.log.
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { createServer } = require("./src/server");
const { createStore } = require("./src/store");

createServer(createStore())
  .connect(new StdioServerTransport())
  .then(() => console.error("bookings MCP server running on stdio"));
