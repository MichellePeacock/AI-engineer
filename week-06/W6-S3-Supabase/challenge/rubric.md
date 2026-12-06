# Week 6 rubric: Tech blog on Supabase

Marked out of 100. Not a rubric checkpoint, but marked for feedback before the Week 7 group checkpoint.

## Data model: 15%

- `schema.sql` committed, with posts and categories, foreign keys and sensible constraints
- Category filtering works from the data model, not hard-coded in the front end

## Row-level security: 30%

- RLS enabled on every table
- Anonymous visitors read published posts only
- Authors create, edit and delete only their own posts; `author_id` can't be reassigned
- `RLS-TESTS.md` shows every check, with real results
- No service_role key anywhere in the repo or its history

## Front end: 25%

- Sign-up, sign-in and sign-out with Supabase Auth
- Create, edit and delete own posts; filter by category
- All content rendered with `textContent`; errors from Supabase shown clearly

## Deployment and repository: 15%

- Deployed, with the live link in the README
- README explains the architecture, how to set up the Supabase project, and how RLS protects the data
- Meaningful commit history

## Explain-it check: 15%

- The learner explains one policy line by line, and what would happen without it
