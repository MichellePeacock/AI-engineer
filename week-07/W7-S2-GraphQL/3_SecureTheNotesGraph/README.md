# Exercise 3: Secure the notes graph

20 minutes · individual or pairs

## User story

As a notes app user, I want to manage my notes through GraphQL, knowing nobody else can see or change them.

## Brief

The starter has a notes graph with a working myNotes query. Add addNote and deleteNote mutations, require a logged-in user, enforce ownership, and add a depth limit of 5.

The tests act as two users and send an overly deep query.

## Acceptance criteria

- addNote and deleteNote mutations with a NoteInput type
- Unauthenticated requests get an UNAUTHENTICATED error
- A user can't delete someone else's note
- Empty titles are rejected with a BAD_USER_INPUT error
- A query deeper than 5 levels is rejected, and npm test passes

## Suggested steps

1. Run npm test and read the failures
2. Add the mutations to the schema
3. Write the resolvers with auth and ownership checks
4. Add the depth limit
5. Run the tests, then commit

## Run

```bash
npm install
npm test
npm start
```

In Sandbox, add a header `Authorization: Bearer alice-token` (or `bob-token`) to act as a user.

## A query that's too deep

```graphql
query {
  myNotes { owner { notes { owner { notes { owner { notes { title } } } } } } }
}
```
