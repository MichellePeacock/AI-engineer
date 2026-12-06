# Exercise 1: Move to Supabase

20 minutes · individual or pairs

## User story

As the owner of a notes app, I want my data in a hosted database, so it survives deploys and restarts.

## Brief

Create a Supabase project, point your Session 2 notes API at it with DATABASE_URL, and run sync and seed against it.

Then deploy to Render with the environment variables set, and prove your notes survive a manual redeploy.

## Acceptance criteria

- A Supabase project in a UK or EU region
- The API connects with SSL using DATABASE_URL from the environment
- Tables visible in the Supabase Table Editor, with seeded data
- Deployed on Render with DATABASE_URL and JWT_SECRET set as environment variables
- Notes created on the live site are still there after a manual redeploy

## Suggested steps

1. Create the project and save the database password in a password manager
2. Copy the session pooler connection string into .env
3. Run npm run sync and npm run seed
4. Deploy to Render and set the environment variables
5. Create a note, redeploy, check it's still there

## Steps

1. Create a project at supabase.com. Choose a UK or EU region and save the database password somewhere safe.
2. Project Settings, then Database (or the Connect button): copy the **Session pooler** connection string.
3. Put it in `.env` as `DATABASE_URL`, with your password filled in, and set `DB_SSL=true`.
4. Run:

```bash
npm install
npm run sync
npm run seed
npm start
```

5. Deploy to Render as in week 5, adding `DATABASE_URL`, `DB_SSL` and `JWT_SECRET` as environment variables.

`api/` contains a reference version of the Session 2 notes API, if yours isn't finished.
