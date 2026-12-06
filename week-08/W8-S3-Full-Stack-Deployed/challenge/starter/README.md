# Group project, part 2: the front end

Add a `client/` folder to your group repo, next to `server/`:

```bash
npm create vite@latest client -- --template react
cd client
npm install react-router
npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

Then copy `vite.config.js` and `src/setupTests.js` from any Week 8 exercise.

## Suggested layout

```
.github/workflows/ci.yml    runs server AND client tests (see templates/github)
docs/
server/
client/
  src/
    api/            http.js, mock.js, contract tests
    auth/           AuthContext, ProtectedRoute
    components/
    pages/
render.yaml         both services, as in W8-S3/3_ShipItSafely
```

## Definition of done

- Every page in your contract's user journeys exists and is reachable through the router
- Log in, log out and protected routes work, with the token kept in memory
- Every fetch has loading, error and empty states
- Nothing from users is rendered as HTML without DOMPurify, and links pass a URL check
- Component tests for every page, run by CI next to the server tests
- Both services deployed on Render; CORS allows only your client's URL; `npm run scan` finds no secrets
- Each member has authored at least two front-end pull requests and reviewed at least two
