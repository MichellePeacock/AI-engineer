# Session challenge: A multi-user notes API

25 minutes to start  ·  individual  ·  finish before Session 3

Finish the multi-user notes API: registration, login, and notes that belong to their owners, all tested. Add categories as a second model, so users can file and filter their notes.

## What you need to deliver

- Register and login with bcrypt and JWTs, with the secret from the environment
- Notes CRUD scoped to the logged-in user, with 401 and 404 used correctly
- A Category model, with GET /api/notes?category=work filtering by category
- Supertest tests for auth, ownership and filtering, all passing

## Stretch goal

Add express-rate-limit to the login route, and a test that the sixth quick attempt gets 429.

## This challenge brings together

1. Sequelize models and relationships
2. Password hashing and login
3. JWTs and access control

## Submission

Share the link to your GitHub repository with your trainer.
