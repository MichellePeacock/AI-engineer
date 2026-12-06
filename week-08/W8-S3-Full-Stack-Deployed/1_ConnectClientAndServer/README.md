# Exercise 1: Connect client and server

20 minutes · individual or pairs

## User story

As a developer, I want my React app to talk to my API in development and production, without letting other websites use it.

## Brief

Fix the server's CORS so only origins from CLIENT_ORIGINS are allowed, and make the server tests pass.

Then add the Vite proxy and write addNote in the client's api.js, and run both together.

## Acceptance criteria

- Listed origins get their own origin back; others get no CORS header and no wildcard
- The preflight for a JSON POST with Authorization is approved for listed origins only
- The Vite proxy forwards /api in development
- addNote posts JSON and throws the server's error message
- Server and client tests pass; you can add a note in the browser

## Suggested steps

1. Run the starter and try the console fetch from another website
2. Write parseOrigins and fix cors()
3. Run the server tests
4. Add the proxy and addNote
5. Run both and add a note

## Run it

```bash
# terminal 1
cd server
cp .env.example .env
npm install
npm test
npm start

# terminal 2
cd client
cp .env.example .env
npm install
npm test
npm run dev
```

## Two ways to connect

- **Development, with the proxy:** the browser calls `localhost:5173/api/notes`, and Vite passes it on to `localhost:3001`. One origin, so no CORS.
- **Production, with VITE_API_URL:** the browser calls `https://your-api.onrender.com/api/notes` from `https://your-client.onrender.com`. Two origins, so the API must allow the client with CORS.

## See CORS in action

With the server running and no proxy, open any other website, open its console, and run:

```js
fetch("http://localhost:3001/api/notes").then((r) => r.json()).then(console.log)
```

With the starter, it works: any site can read your API through a visitor's browser. After the fix, the browser blocks it.
