# Runbook

What to do when something goes wrong in production.

## Where things are

| What | Where |
| --- | --- |
| Client | (Render static site URL) |
| API | (Render web service URL) |
| Logs | Render dashboard, API service, Logs |
| Database | |
| Model usage and spend | platform.claude.com, Usage |

## The site is down

1. Check the health endpoint: `/api/health`
2. Check the Render logs for the last deploy and any errors
3. If the last deploy broke it, roll back in Render (Manual deploy, then pick the previous commit)

## AI answers are failing

1. Check the logs for 401 (key), 429 (rate limit) or 529 (overloaded)
2. Check the spend limit and usage in the console
3. The app should be showing its fallback message; confirm it is

## A key may have leaked

1. Revoke it in the provider's console immediately, and create a new one
2. Update the environment variable in Render and redeploy
3. Find out how it leaked, and fix that

## Someone reports a harmful or wrong AI answer

1. Find the request in the logs
2. Add it to the evaluation set as a failing case
3. Fix the prompt, retrieval or guard rail, and check the score doesn't regress
