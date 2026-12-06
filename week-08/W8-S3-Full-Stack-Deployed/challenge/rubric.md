# Week 8 rubric: Group project, part 2 (the front end)

Marked out of 100, with written feedback. Not a rubric checkpoint, but checkpoint 4 in Week 10 builds on this work. The team mark is adjusted for each member by their visible contribution.

## Features and routing: 25%

- Every page in the group's user journeys exists and is reachable through the router
- URL parameters and query strings used where they make sense; a 404 page
- Components are small, receive props, and keep shared state in context or a common parent

## Data and state: 20%

- Every fetch has loading, error and empty states
- Effects clean up; no stale or duplicated results
- State is never mutated; derived data is computed while rendering

## Security: 20%

- Token kept in memory or an httpOnly cookie, never localStorage
- No dangerouslySetInnerHTML without DOMPurify; URLs from data checked
- CORS allows only the client's origin; no secrets in any VITE_ variable, and the scan is clean

## Testing and CI: 15%

- Component tests for every page, finding elements by role or label
- Contract tests run against the mock (and the real API for the stretch)
- CI runs server and client tests on every pull request, passing on main

## Deployment: 10%

- Both services live on Render, with the URLs in the README
- Refreshing a deep link works; environment variables set in the dashboard, not the repo

## Explain-it check: 10%

- Each member explains a part of the front end they didn't write, including one security decision
