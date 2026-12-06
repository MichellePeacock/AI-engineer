-- Tech blog schema. Commit this file; it's part of your submission.
create table public.categories (
  id bigint generated always as identity primary key,
  name text not null unique
);

create table public.posts (
  id bigint generated always as identity primary key,
  author_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  category_id bigint references public.categories (id),
  title text not null check (char_length(title) between 1 and 150),
  body text not null default '',
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;
alter table public.posts enable row level security;

-- TODO: policies
-- categories: anyone (anon and authenticated) can read
-- posts: anyone can read published posts; authors can also read their own drafts
-- posts: authenticated users can insert, update and delete only their own posts,
--        and can't change author_id to someone else

insert into public.categories (name) values ('AI'), ('Security'), ('JavaScript'), ('Python'), ('Databases');
