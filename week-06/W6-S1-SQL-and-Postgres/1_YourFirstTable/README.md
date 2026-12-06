# Exercise 1: Your first table

20 minutes · individual or pairs

## User story

As a course organiser, I want a table of learners and their favourite technologies, so I can find people with shared interests.

## Brief

Create a course database, then complete schema.sql to create a students table with sensible types and constraints.

Insert everyone at your table, then try to break your own constraints and record what Postgres says.

## Acceptance criteria

- The students table has an identity primary key, NOT NULL on name, UNIQUE on github, and a CHECK on favourite
- At least four rows inserted with INSERT
- Three failed inserts recorded in a comment: a null name, a duplicate github and a bad favourite
- A SELECT that returns everyone whose favourite is javascript
- \d students shows your constraints

## Suggested steps

1. Create the database in psql and connect to it
2. Complete schema.sql and run it with \i
3. Insert the rows
4. Try the three bad inserts and record the errors
5. Write the SELECT, then commit your .sql files

## Commands

```bash
psql -U postgres
```

```sql
CREATE DATABASE course;
\c course
\i schema.sql
\d students
```

## Three inserts that should fail

Try each of these and paste the error Postgres gives you into a comment in `queries.sql`:

1. A student with no name
2. Two students with the same GitHub username
3. A favourite technology that isn't on the allowed list
