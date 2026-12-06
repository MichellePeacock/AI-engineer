# Exercise 2: Router bookshop

20 minutes · individual or pairs

## User story

As a shopper, I want separate pages for browsing, book details and search, with links I can share.

## Brief

Set up nested routes inside the layout, then complete the book detail page with useParams and the search page with useSearchParams.

The tests render each URL in a MemoryRouter and check what appears.

## Acceptance criteria

- All routes nested in the layout, with an index route for home
- /books/:id shows the book, or "Book not found" with a link back
- /search?q=... shows results, ignoring case; no q asks for input
- The search form updates the query string
- Unknown paths show the 404 page, with the nav still visible

## Suggested steps

1. Add the routes and check the home and books tests
2. Build BookDetail
3. Build Search, then its form
4. Check the 404 route
5. Commit

## Run it

```bash
npm install
npm test
npm run dev
```

This course uses React Router 7, imported from `react-router`. Older tutorials import from `react-router-dom`, which is the same library under its old name.

The tests render `AppRoutes` inside a `MemoryRouter`, which keeps the URL in memory, so each test can start on any page.
