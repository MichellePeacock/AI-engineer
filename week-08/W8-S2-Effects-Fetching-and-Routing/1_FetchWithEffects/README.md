# Exercise 1: Fetch with effects

20 minutes · individual or pairs

## User story

As a reader, I want to search for books and always see what's happening, so I'm never left staring at a blank page or the wrong results.

## Brief

Complete useBookSearch so it fetches from the Open Library search API when the query changes, with an AbortController and a cleanup function.

Then make BookSearch show exactly one of five states. The last test fires two searches and makes the first one answer last.

## Acceptance criteria

- No request until the user searches
- The query is encoded, and an AbortSignal is passed to fetch
- Loading, error, "No books found." and results are each shown at the right time
- res.ok is checked, so a 500 shows the error state
- An old, slow response never replaces newer results

## Suggested steps

1. Run the app and the tests
2. Write the effect for the happy path
3. Add error handling and res.ok
4. Add the AbortController and the aborted check
5. Render the five states, then commit

## Run it

```bash
npm install
npm test
npm run dev
```

The app uses the free Open Library search API, which needs no key: https://openlibrary.org/search.json?q=dune. The tests replace `fetch` with a fake, so they run offline and can control timing.

## Why the last test matters

Search for "dune", then quickly for "hobbit". If the dune reply arrives second, a naive effect shows dune results under a hobbit search. That's a race condition, and it's one of the most common React bugs.
