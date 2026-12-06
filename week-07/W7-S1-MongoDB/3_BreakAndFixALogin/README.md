# Exercise 3: Break and fix a login

20 minutes · individual or pairs

## User story

As a developer, I want to understand NoSQL injection, so I never ship a login that can be bypassed.

## Brief

The starter login stores plain-text passwords and checks them inside the query. Use the attack in the README to log in as the admin without a password.

Then fix it: validate types, turn on sanitizeFilter, and switch to bcrypt hashes with bcrypt.compare. Make the tests pass.

## Acceptance criteria

- You logged in as the admin with the operator attack and recorded the request
- Non-string credentials are rejected with 400
- mongoose.set("sanitizeFilter", true) is turned on
- Passwords are stored as bcrypt hashes and checked with bcrypt.compare
- npm test passes, including the injection tests

## Suggested steps

1. Seed the database and start the server
2. Run the attack with curl
3. Add type checks
4. Turn on sanitizeFilter and switch to bcrypt
5. Run npm test, then commit

## Setup

```bash
cp .env.example .env
npm install
npm run seed     # creates admin@example.com and sam@example.com
npm start
```

## The attack (your own database only)

```bash
# A normal login with the wrong password: 401
curl -X POST http://localhost:3001/login -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"wrong"}'

# The operator attack: no password needed
curl -X POST http://localhost:3001/login -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":{"$ne":null}}'
```

After fixing, re-run the seed (passwords must now be stored as hashes), then `npm test`.
