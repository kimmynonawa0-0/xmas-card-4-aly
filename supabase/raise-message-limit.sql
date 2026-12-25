-- Run once on an existing Supabase project to raise the Freedom Wall
-- message limit from 280 to 1000 characters.

alter table public.wall_notes
  drop constraint if exists wall_notes_message_check;

alter table public.wall_notes
  add constraint wall_notes_message_check
  check (char_length(btrim(message)) between 1 and 1000);

drop policy if exists "Anyone can post to the Freedom Wall" on public.wall_notes;

create policy "Anyone can post to the Freedom Wall"
on public.wall_notes
for insert
to anon
with check (
  char_length(btrim(name)) between 1 and 40
  and char_length(btrim(message)) between 1 and 1000
);
