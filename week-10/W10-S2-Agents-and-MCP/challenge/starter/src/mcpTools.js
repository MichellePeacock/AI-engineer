// Connects to an MCP server and turns its tools into the shape the Messages API expects,
// so the agent loop from Exercise 1 can use them.
const { Client } = require("@modelcontextprotocol/sdk/client/index.js");
const { StdioClientTransport } = require("@modelcontextprotocol/sdk/client/stdio.js");

async function connectMcp(command, args) {
  const client = new Client({ name: "my-agent", version: "1.0.0" });
  await client.connect(new StdioClientTransport({ command, args }));
  return client;
}

function toAnthropicTools(mcpTools) {
  return mcpTools.map((t) => ({ name: t.name, description: t.description ?? "", input_schema: t.inputSchema }));
}

// Calls a tool on the MCP server and returns the text, plus whether it was an error
async function callMcpTool(client, name, input) {
  const result = await client.callTool({ name, arguments: input });
  return { text: result.content.map((c) => c.text ?? "").join("\n"), isError: Boolean(result.isError) };
}

module.exports = { connectMcp, toAnthropicTools, callMcpTool };
