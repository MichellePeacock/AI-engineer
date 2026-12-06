# Exercise 3: Auth with context

20 minutes · individual or pairs

## User story

As a user, I want to log in once and stay recognised across the app, without my session being easy to steal.

## Brief

Break the starter first: find the token in localStorage, then bypass the protected route by setting a fake one.

Then fix it: keep the token in context state, protect the route with useAuth, show login errors and send users back where they were going.

## Acceptance criteria

- Logged-out visits to /dashboard redirect to /login; a fake localStorage token doesn't help
- A successful login shows the dashboard
- The token is available from useAuth and nothing is written to localStorage
- A failed login shows the error and stays on the login page
- Log out clears the user and the token; useAuth outside the provider throws a clear error

## Suggested steps

1. Run the mock API and the app; try both attacks
2. Move the token into state
3. Rewrite ProtectedRoute
4. Handle errors and the redirect in Login
5. Run the tests, then commit

## Run it

```bash
npm install
npm run api     # terminal 1: a mock API on port 3001
npm run dev     # terminal 2: log in as alice@example.com / password123
npm test
```

## Break the starter first

1. Log in, then open DevTools, Application, Local Storage. There's your token, readable by any script on the page.
2. Log out, run `localStorage.setItem("token", "anything")` in the console, and go to `/dashboard`. You're in.

The fix keeps the token in React state. Remember that the client-side check only decides what to show: your API must still check the token on every request.
