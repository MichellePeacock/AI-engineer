# CLAUDE.md

## Commands

- Server: `cd server && npm install && npm test && npm start` (port 3001)
- Client: `cd client && npm install && npm test && npm run dev` (port 5173, proxies /api)

## Architecture

(Fill in from docs/ARCHITECTURE.md: two or three lines.)

## Conventions

- Server: CommonJS, Express 5, routes in src/routes/, errors as { error }
- Client: React with Vite, React Router, API calls only in src/api/

## Testing

- Write or update tests before changing behaviour
- AI features are tested with fake model clients: tests must never call a real model

## Security rules

- Every route that touches user data checks the logged-in user and ownership
- Validate every request body on the server
- Keys and secrets only in .env on the server; never in VITE_ variables, code or logs
- Model output is untrusted: validate it, and render it safely
