const { toAnthropicTools } = require("../src/mcpTools");

test("converts MCP tool listings into Messages API tools", () => {
  const mcp = [{ name: "list_bookings", description: "List bookings", inputSchema: { type: "object", properties: {} } }];
  expect(toAnthropicTools(mcp)).toEqual([{ name: "list_bookings", description: "List bookings", input_schema: { type: "object", properties: {} } }]);
});

// Add tests for your agent: which tools need approval, and what happens when it's declined.
