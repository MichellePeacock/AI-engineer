# Exercise 3: Hide the key

20 minutes · individual or pairs

## User story

As a developer, I want my front end to use an API that needs a secret key, without the key ever reaching the browser.

## Brief

The starter includes upstream.js, a pretend third-party quotes API that needs a key. Add a /api/quote route to server.js that calls it with the key from .env, and serve the front end in public/.

Then prove in DevTools that the key never reaches the browser.

## Acceptance criteria

- The key is read from process.env and the server is started with --env-file
- .env is in .gitignore and .env.example is committed
- GET /api/quote returns a quote, and the page shows it
- A missing key or an upstream failure returns 502 with a safe message
- A screenshot or note confirming no key appears in the Network tab

## Suggested steps

1. Copy .env.example to .env and start upstream.js in one terminal
2. Add express.static and the /api/quote route
3. Start the server with npm start and open the page
4. Check the Network tab for the key
5. Stop upstream.js, check the 502 handling, then commit

## Run it

```bash
npm install
cp .env.example .env        # then check the key matches upstream.js
npm run upstream            # terminal 1: the pretend third-party API on port 4000
npm start                   # terminal 2: your server on port 3001
```

Open http://localhost:3001 and click the button.
