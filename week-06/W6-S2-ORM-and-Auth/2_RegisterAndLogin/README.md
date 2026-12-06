# Exercise 2: Register and log in

20 minutes · individual or pairs

## User story

As a new user, I want to create an account and log in, knowing my password is stored safely.

## Brief

Add a User model with an email and a bcrypt-hashed password, and register and login routes. Registration is done; complete the hashing hook, the default scope and the login route.

Make the tests pass, then look at the users table in psql to see what's actually stored.

## Acceptance criteria

- Passwords are hashed with bcrypt in a beforeSave hook, and only re-hashed when changed
- No route ever returns the password hash
- Login returns 200 for correct details, and the same 401 message for a wrong email or a wrong password
- Registration rejects a duplicate email with 409 and a short password with 400
- npm test passes

## Suggested steps

1. Run the tests and read the failures
2. Add the beforeSave hook with user.changed
3. Add the default scope that hides the password
4. Complete the login route
5. Check the users table in psql, then commit

## Setup

Same databases as Exercise 1. Copy `.env.example` to `.env`, then:

```bash
npm install
npm test
```

After registering a user, run `SELECT email, password FROM "Users";` in psql and look at what's stored.
