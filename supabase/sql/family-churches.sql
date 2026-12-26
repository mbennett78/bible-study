-- The family's list for Sermons. Run once in Supabase:
-- SQL Editor -> New query -> paste -> Run. Safe to run again.
--
-- One row holds the whole list: [{ "id", "name", "link", "when", "first" }, ...]. The churches themselves are
-- added in the app by the organizer, and are never written in this file.
create table if not exists public.family_churches (
  id int primary key default 1 check (id = 1),
  list jsonb not null default '[]'::jsonb
    check (jsonb_typeof(list) = 'array' and pg_column_size(list) < 20000),
  updated_at timestamptz not null default now()
);
alter table public.family_churches enable row level security;
revoke all on public.family_churches from public, anon;
grant select, insert, update on public.family_churches to authenticated;

-- Anyone signed in to the family can read the list.
drop policy if exists "family sees churches" on public.family_churches;
create policy "family sees churches" on public.family_churches for select to authenticated using (true);

-- Only the family organizer (see supabase/sql/organizer.sql) can change it.
drop policy if exists "organizer adds churches" on public.family_churches;
drop policy if exists "organizer changes churches" on public.family_churches;
create policy "organizer adds churches" on public.family_churches for insert to authenticated
  with check (id = 1 and coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'organizer');
create policy "organizer changes churches" on public.family_churches for update to authenticated
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'organizer')
  with check (id = 1 and coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'organizer');
