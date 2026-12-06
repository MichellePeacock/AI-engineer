# Weekly challenge: Group project, part 2: the front end

Start now  ·  groups of three  ·  due before Week 9, Session 1

In your groups, build the React front end for your group project on top of the back end from Week 7. Work from the contract and a mock, then switch to the real API. Ship both services on Render with CORS locked down and no secrets in the build. This is the last week of the AI-as-tutor rule: from Week 9 you'll build with AI tools.

## What you need to deliver

- A client/ folder with routing, login and logout, protected routes and every page in your user journeys
- Loading, error and empty states for every fetch; safe rendering of user content
- Component tests for every page plus contract tests, run by CI next to the server tests
- Both services live on Render; CORS allows only your client; npm run scan is clean

## Stretch goal

Move the token to an httpOnly, SameSite cookie set by the server, and add a Content-Security-Policy to the client.

## This challenge brings together

1. React components, state and safe rendering
2. Effects, routing and auth context
3. Full-stack connection, mocking and deployment

## Submission

Share the link to your GitHub repository and your live client and API URLs with your trainer.
