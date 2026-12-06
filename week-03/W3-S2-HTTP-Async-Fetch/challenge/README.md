# Session challenge: GitHub profile card

25 minutes to start  ·  individual  ·  finish before Session 3

Build a page that takes a GitHub username and shows a profile card (avatar, name, bio, followers) with their repositories underneath, sorted by stars. Handle every state: loading, not found, no repos, rate-limited and network failure.

## What you need to deliver

- Two API calls: one for the profile and one for the repos, each in its own function
- Repos sorted by stars, showing name, language, stars and a link
- Loading, error and empty states, each with a clear message
- All API data rendered with textContent, and the image alt text set

## Stretch goal

Run both requests at the same time with Promise.all, and add a language filter built from the repos' languages.

## This challenge brings together

1. HTTP: requests, responses and status codes
2. fetch with async and await
3. Robust, safe rendering of API data

## Submission

Share the link to your GitHub repository with your trainer.
