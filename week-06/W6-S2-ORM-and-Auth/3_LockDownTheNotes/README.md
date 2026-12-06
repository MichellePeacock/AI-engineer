# Exercise 3: Lock down the notes

20 minutes · individual or pairs

## User story

As a user, I want my notes to be private, so no one else can read, change or delete them.

## Brief

Login now issues a JWT. Write the requireAuth middleware, protect every notes route, and scope every query to the logged-in user.

The tests log in as two users and check that neither can touch the other's notes.

## Acceptance criteria

- The app refuses to start without JWT_SECRET
- Every /api/notes route requires a valid token, with 401 otherwise
- New notes get their userId from the token, never from the request body
- Alice gets 404 for Bob's notes on GET, PUT and DELETE
- npm test passes, including the cross-user tests

## Suggested steps

1. Run the tests and read which fail
2. Write requireAuth
3. Apply it to the notes router
4. Add userId to every query and create
5. Decode a token at jwt.io, then commit

## Setup

Copy `.env.example` to `.env` and set `JWT_SECRET` to a long random string:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Then `npm install` and `npm test`.
