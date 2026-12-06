# Move to Supabase: checklist

- [ ] Supabase project created in a UK or EU region
- [ ] Database password saved in a password manager, not in a file
- [ ] `DATABASE_URL` uses the session pooler string, in `.env` only
- [ ] `DB_SSL=true` set
- [ ] `npm run sync` and `npm run seed` ran against Supabase
- [ ] Tables and rows visible in the Table Editor
- [ ] Render environment variables: `DATABASE_URL`, `DB_SSL`, `JWT_SECRET`
- [ ] A note created on the live site survives a manual redeploy
- [ ] `git log -p | grep -i supabase.com` finds no connection strings in history
