# Exercise 2: A bookshop GraphQL server

20 minutes · individual or pairs

## User story

As a front-end developer, I want a GraphQL API for books and authors, so I can fetch exactly the data each page needs.

## Brief

The starter Apollo server has a Book type and a books query. Add the Author type, the book(id) and authors queries, and the nested resolvers in both directions.

Make the tests pass, then try your queries in Apollo Sandbox.

## Acceptance criteria

- An Author type with id, name and books
- book(id: ID!) returns one book, or null if it doesn't exist
- Book.author and Author.books resolvers link the two types
- A query for books with their authors' names works in Sandbox
- npm test passes

## Suggested steps

1. Run npm install and npm test
2. Add the Author type and the queries to the schema
3. Write the resolvers
4. Run the tests until they pass
5. Try a nested query in Sandbox, then commit

## Run

```bash
npm install
npm test
npm start      # then open http://localhost:4000 for Apollo Sandbox
```

## Try in Sandbox

```graphql
query {
  books {
    title
    author { name }
  }
}
```
