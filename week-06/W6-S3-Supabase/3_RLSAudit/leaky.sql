-- A small community app with three security mistakes.
-- Run in a NEW, EMPTY Supabase project only.

-- Profiles: public display names... and private contact details
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  email text,
  phone text
);
-- (no RLS here)

-- Private messages between users
create table public.messages (
  id bigint generated always as identity primary key,
  sender_id uuid not null references auth.users (id),
  recipient_id uuid not null references auth.users (id),
  body text not null
);
alter table public.messages enable row level security;
create policy "messages policy" on public.messages
  for select to anon, authenticated using (true);

-- Public posts, editable by their authors
create table public.posts (
  id bigint generated always as identity primary key,
  author_id uuid not null default auth.uid() references auth.users (id),
  title text not null,
  body text not null default ''
);
alter table public.posts enable row level security;
create policy "anyone can read posts" on public.posts
  for select to anon, authenticated using (true);
create policy "authors insert posts" on public.posts
  for insert to authenticated with check (true);
create policy "authors update posts" on public.posts
  for update to authenticated using ((select auth.uid()) = author_id);

-- After creating two users (Authentication, Users), add some data, replacing the ids:
-- insert into public.profiles values
--   ('ALICE-ID', 'Alice', 'alice@example.com', '07700 900001'),
--   ('BOB-ID', 'Bob', 'bob@example.com', '07700 900002');
-- insert into public.messages (sender_id, recipient_id, body) values
--   ('ALICE-ID', 'BOB-ID', 'My door code is 4821');
-- insert into public.posts (author_id, title) values
--   ('ALICE-ID', 'Hello from Alice'), ('BOB-ID', 'Hello from Bob');
