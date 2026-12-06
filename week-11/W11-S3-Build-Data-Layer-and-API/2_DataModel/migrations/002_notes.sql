create table notes (
  id serial primary key,
  user_id int not null references users(id) on delete cascade,
  title text not null check (length(title) between 1 and 200),
  body text not null default '',
  created_at timestamptz not null default now()
);

-- Every query filters by owner, so index it
create index notes_user_id_idx on notes (user_id);
