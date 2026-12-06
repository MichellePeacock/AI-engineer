-- Run in the Supabase SQL editor.
create table if not exists public.notes (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  body text not null default '' check (char_length(body) <= 5000),
  created_at timestamptz not null default now()
);

-- With RLS on and no policies, nobody can see or change anything.
alter table public.notes enable row level security;

-- TODO: four policies, all for the authenticated role, all comparing auth.uid() with user_id
-- 1. select: USING
-- 2. insert: WITH CHECK
-- 3. update: USING and WITH CHECK (so a user can't hand a note to someone else)
-- 4. delete: USING
--
-- Example shape:
-- create policy "Users read their own notes" on public.notes
--   for select to authenticated
--   using ( (select auth.uid()) = user_id );
