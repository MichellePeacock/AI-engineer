-- Act as a specific user inside the SQL editor, to test policies without curl.
-- Replace the id with a real user id from Authentication, Users.
begin;
  set local role authenticated;
  set local request.jwt.claims = '{"sub": "ALICE-USER-ID", "role": "authenticated"}';

  select * from public.messages;      -- what can Alice see?
  select * from public.profiles;

rollback;  -- nothing you do here is kept
