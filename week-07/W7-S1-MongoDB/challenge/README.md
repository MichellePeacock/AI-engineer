# Session challenge: Notes on MongoDB

25 minutes to start  ·  individual  ·  finish before Session 2

Port your week 6 multi-user notes API from Postgres to MongoDB with Mongoose, keeping the same routes, auth and ownership rules, so the same Supertest tests pass. Then write a short comparison of the two versions.

## What you need to deliver

- User and Note models in Mongoose, with notes referencing their owner
- The same REST routes, JWT auth and ownership checks as week 6
- Your week 6 Supertest tests passing against MongoDB, with only setup changes
- COMPARISON.md: what got easier, what got harder, and which you'd pick for this app

## Stretch goal

Add full-text search on notes with a text index and GET /api/notes?q=...

## This challenge brings together

1. Documents and queries
2. Mongoose models
3. Injection-safe queries

## Submission

Share the link to your GitHub repository with your trainer.
