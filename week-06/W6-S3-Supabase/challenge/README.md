# Weekly challenge: A tech blog on Supabase

Start now  ·  individual  ·  due before Week 7, Session 1

Build a tech blog on Supabase: anyone can read published posts and filter them by category; registered users can write, edit and delete only their own posts. Access is enforced by row-level security, and you prove it with tests.

## What you need to deliver

- schema.sql with posts and categories tables, foreign keys and constraints, committed to the repo
- RLS on every table: public can read published posts; authors can create, edit and delete only their own
- A front end using supabase-js with sign-up, sign-in, category filtering and post editing, rendered safely
- RLS-TESTS.md showing anon and cross-user attempts failing, and the site deployed with the link in the README

## Stretch goal

Add draft posts that only the author can see, or a comments table with its own policies.

## This challenge brings together

1. SQL, keys and constraints
2. Authentication and access control
3. Supabase and row-level security

## Submission

Share the link to your GitHub repository and your live site URL with your trainer.
