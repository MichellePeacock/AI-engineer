# Session challenge: An AI endpoint in your API

25 minutes to start  ·  individual  ·  finish before Session 3

Add POST /api/ai/summarise to an Express API: it takes text, returns a structured summary (a one-line summary, three key points and a sentiment), and protects itself with input limits, rate limiting, a server-side key and per-request cost logging. Test it with a fake client.

## What you need to deliver

- The route returns { summary, key_points, sentiment }, validated with zod
- 400 for missing or over-long text (more than 5,000 characters), before any model call
- Rate limiting on the route, and the key read only from the environment
- Tests with fakeClient for success, validation, a bad model reply and the cost log

## Stretch goal

Add the route to your group project, run redact() over the text first, and show the summary in your React front end.

## This challenge brings together

1. The Messages API
2. Structured output
3. Cost and safety

## Submission

Share the link to your GitHub repository with your trainer.
