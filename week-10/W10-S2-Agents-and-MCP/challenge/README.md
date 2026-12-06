# Session challenge: Agent plus MCP

25 minutes to start  ·  individual  ·  finish before Session 3

Connect your agent loop to your MCP server: list the server's tools, give them to the agent, and call them through the MCP client. Mark create_booking as needing approval. The starter has the MCP client code; you wire it into the loop and test the approval path.

## What you need to deliver

- The agent gets its tools from the MCP server's tool list
- Tool calls go through the MCP client, and tool errors reach the model
- create_booking needs approval; list_bookings doesn't
- Tests for the approval path with a fake model

## Stretch goal

Add a second MCP server (for example the official filesystem server, limited to one folder) and let the agent use both.

## This challenge brings together

1. The agent loop
2. MCP servers and clients
3. Least privilege

## Submission

Share the link to your GitHub repository with your trainer.
