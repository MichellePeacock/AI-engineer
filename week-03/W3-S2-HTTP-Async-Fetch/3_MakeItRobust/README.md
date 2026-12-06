# Exercise 3: Make it robust

20 minutes · individual or pairs

## User story

As a user, I want clear feedback while data loads, and when something goes wrong, so I'm never left staring at a blank page.

## Brief

The starter is a repo finder that only works on the happy path. Add loading, error and empty states, check response.ok, and replace the innerHTML rendering with safe rendering.

Test it with the sample files: one has no repos, and one has a description containing an XSS payload.

## Acceptance criteria

- A loading message shows, and the button is disabled, while the request runs
- A user that doesn't exist shows a clear 'not found' message
- A user with no repos shows a friendly empty message
- The XSS description in the sample data shows as text
- A rate-limit response (403 or 429) shows its own message

## Suggested steps

1. Open 3_MakeItRobust and run it against the sample files
2. Add the response.ok check and try and catch
3. Add the loading, empty and error states
4. Replace innerHTML with createElement and textContent
5. Throttle the network in DevTools to test loading, then commit

## Sample files

| File | Use it to test |
| --- | --- |
| `data/repos-sample.json` | Success, including an XSS payload in one description |
| `data/repos-empty.json` | The empty state |
| `data/does-not-exist.json` | The error state (Live Server returns a 404) |
