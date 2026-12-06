# Exercise 2: Build an MCP server

20 minutes · individual or pairs

## User story

As a team, we want our room bookings available as tools in Claude Code, so anyone can book a room by asking.

## Brief

Register list_bookings and create_booking with zod validation, and a rooms resource. Double bookings return a tool error.

The tests use an in-memory client. Then connect the server to Claude Code with claude mcp add, and book a room by asking.

## Acceptance criteria

- Both tools listed with descriptions and schemas
- Invalid room, date, slot or guest rejected before the handler
- Double bookings return isError with a clear message
- list_bookings filters by date; the rooms resource reads
- npm test passes; it works from Claude Code

## Suggested steps

1. list_bookings
2. create_booking with validation
3. The rooms resource
4. Run the tests
5. claude mcp add, then try it

## Run it

```bash
npm install
npm test
npm run inspect    # optional: the MCP Inspector, a web page for calling your tools by hand
```

## Connect it to Claude Code

```bash
claude mcp add bookings -- node /full/path/to/2_BuildAnMcpServer/index.js
claude
> Book the Turing room for Sam at 11:00 on 2026-12-03, then list that day's bookings.
```

## Connect it to Claude Desktop

Settings, then Developer, then Edit Config, and add:

```json
{
  "mcpServers": {
    "bookings": { "command": "node", "args": ["/full/path/to/2_BuildAnMcpServer/index.js"] }
  }
}
```
