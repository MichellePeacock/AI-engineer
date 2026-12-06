# Exercise 2: Notes in the browser

20 minutes · individual or pairs

## User story

As a user, I want to sign up and keep private notes in a simple web page, without anyone else seeing them.

## Brief

Run schema.sql in the Supabase SQL editor to create a notes table with row-level security turned on. Then complete the four policies so users can only see and change their own notes.

Finish app.js so the page can sign up, sign in, list notes and add a note, then test with two accounts.

## Acceptance criteria

- RLS is enabled on the notes table
- Select, insert, update and delete policies all use auth.uid() = user_id
- The page signs up, signs in and out, lists and adds notes, rendering with textContent
- A second account sees none of the first account's notes
- No service_role key anywhere in the code

## Suggested steps

1. Run schema.sql in the SQL editor
2. Write the four policies and run them
3. Add your project URL and anon key to config.js
4. Complete the TODOs in app.js
5. Sign up two users and check each sees only their own notes, then commit

## Steps

1. In your Supabase project, open the SQL editor and run `schema.sql`.
2. Complete the four policies at the bottom of `schema.sql` and run them.
3. Project Settings, then API: copy the project URL and the anon (publishable) key into `config.js`.
4. Serve the folder with Live Server and open `index.html`.

The anon key is designed to be public. The service_role (secret) key is not: never put it in this folder.
