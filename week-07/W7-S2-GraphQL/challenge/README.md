# Session challenge: A GraphQL notes API

25 minutes to start  ·  individual  ·  finish before Session 3

Put a GraphQL API in front of your MongoDB notes from Session 1, with real JWT authentication from week 6, ownership checks in every resolver and a depth limit. Keep the REST API too: both should use the same models.

## What you need to deliver

- /graphql served alongside your REST routes, using the same Mongoose models
- Queries me and myNotes; mutations addNote, updateNote and deleteNote
- JWT read in the context; UNAUTHENTICATED and ownership errors handled
- Tests with executeOperation for auth, ownership and the depth limit

## Stretch goal

Use DataLoader to batch a Note.owner resolver, and show the query count before and after.

## This challenge brings together

1. GraphQL queries and variables
2. Schemas and resolvers
3. Auth, ownership and depth limits

## Submission

Share the link to your GitHub repository with your trainer.
