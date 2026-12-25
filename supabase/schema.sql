create table if not exists public.wall_notes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 40),
  message text not null check (char_length(btrim(message)) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table public.wall_notes enable row level security;

create policy "Anyone can read the Freedom Wall"
on public.wall_notes
for select
to anon
using (true);

create policy "Anyone can post to the Freedom Wall"
on public.wall_notes
for insert
to anon
with check (
  char_length(btrim(name)) between 1 and 40
  and char_length(btrim(message)) between 1 and 1000
);

create index if not exists wall_notes_created_at_idx
on public.wall_notes (created_at asc);
