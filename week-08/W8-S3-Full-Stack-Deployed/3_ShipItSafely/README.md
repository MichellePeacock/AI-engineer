# Exercise 3: Ship it safely

20 minutes · individual or pairs

## User story

As the owner of a paid API key, I want my app live without anyone being able to find the key.

## Brief

Build the starter client and run the scan to find the leaked key. Then add the /api/quote route and helmet to the server, point the client at it, and prove the build is clean.

If time allows, deploy both with render.yaml.

## Acceptance criteria

- You found the key in dist/ and noted the file
- GET /api/quote calls the upstream with the key and returns only text and author
- Upstream failures are a 502 with a generic message; the key never reaches the client
- helmet's headers are present and X-Powered-By is gone
- The client calls /api/quote with no key, npm run scan is clean, and all tests pass

## Suggested steps

1. Build and scan the starter
2. Write the route and add helmet; run the server tests
3. Change the client and remove the VITE_ secrets
4. Build and scan again
5. Deploy with the Blueprint

## 1. See the leak

```bash
cd client
cp .env.example .env
npm install
npm run build
npm run scan        # finds the key inside dist/assets/*.js
```

Open the file it names and search for the key. Every visitor downloads that file.

## 2. Fix it

```bash
cd ../server
cp .env.example .env     # use the same key as the client's .env for now
npm install
npm test                 # make these pass: TODO 1 and 2
npm run upstream         # terminal 1: the pretend paid API
npm start                # terminal 2
```

Then do TODO 3 in the client, delete the two `VITE_QUOTES_` lines from `client/.env`, and run:

```bash
cd ../client
npm test
npm run build && npm run scan    # now clean
npm run dev
```

## 3. Deploy

Push to GitHub, then on Render choose New, then Blueprint, and pick the repo. `render.yaml` creates both services. Type the secret values into the dashboard when asked. Set `CLIENT_ORIGINS` on the API to the client's onrender.com URL, and `VITE_API_URL` on the client to the API's URL, then redeploy the client: `VITE_` values are baked in at build time.
