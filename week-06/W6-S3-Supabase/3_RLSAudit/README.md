# Exercise 3: RLS audit

20 minutes · individual or pairs

## User story

As a developer taking over an app, I want to find and fix exposed data before an attacker does.

## Brief

leaky.sql creates a small app's tables with three security mistakes. Run it in a fresh Supabase project, use curl with only the anon key to prove what's exposed, then fix every mistake.

Record each finding and fix in AUDIT.md.

## Acceptance criteria

- All three mistakes found, with the curl command that proves each one
- RLS enabled on every table
- No policy uses USING (true) except where public reading is intended
- profiles emails and phone numbers no longer readable by other users
- The same curl commands return [] or an error after the fixes

## Suggested steps

1. Run leaky.sql in a new Supabase project
2. Use the curl commands in the README to probe each table
3. Record what you find in AUDIT.md
4. Write fixes.sql and run it
5. Re-run the curl commands, then commit

## Steps

1. Create a **new, empty** Supabase project for this exercise.
2. Run `leaky.sql` in the SQL editor.
3. Create two users under Authentication, Users, then sign in as each with the commands below to get their tokens.
4. Probe each table with only the anon key, then with each user's token.

```bash
export SUPABASE_URL=https://YOUR-PROJECT.supabase.co
export ANON_KEY=your-anon-key

# As an anonymous visitor
curl "$SUPABASE_URL/rest/v1/profiles?select=*" -H "apikey: $ANON_KEY"
curl "$SUPABASE_URL/rest/v1/messages?select=*" -H "apikey: $ANON_KEY"

# Sign in as a user and copy access_token from the reply
curl -X POST "$SUPABASE_URL/auth/v1/token?grant_type=password" \
  -H "apikey: $ANON_KEY" -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"a-long-test-password"}'

# As Alice, try to publish a post in Bob's name
curl -X POST "$SUPABASE_URL/rest/v1/posts" \
  -H "apikey: $ANON_KEY" -H "Authorization: Bearer $ALICE_TOKEN" \
  -H "Content-Type: application/json" -d '{"author_id":"BOB-USER-ID","title":"Bob says hi (not really)"}'
```

Write your findings in `AUDIT.md`, your fixes in `fixes.sql`, then re-run every probe.
