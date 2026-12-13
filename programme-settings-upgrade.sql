-- ==========================================================================
-- SolexGift Tech: programme settings upgrade  (safe to run more than once)
-- Run in Supabase -> SQL Editor -> New query -> paste -> Run.
-- It never deletes data. It adds the settings the admin portal can now edit
-- (cohort year, programme name, theme, bank details, closed message) and lets
-- the administrator add and edit training areas.
-- ==========================================================================

alter table public.programme_settings
  add column if not exists cohort_year          integer not null default 2026,
  add column if not exists programme_name       text    not null default 'Digital Skills Empowerment Programme',
  add column if not exists theme                text    not null default 'Empowering Individuals Through Technology and Innovation.',
  add column if not exists bank_name            text    not null default 'OPay',
  add column if not exists bank_account_number  text    not null default '9022587127',
  add column if not exists bank_account_name    text    not null default 'David Solomon Yakubu',
  add column if not exists closed_message       text,
  add column if not exists photo_url            text;

alter table public.training_courses
  add column if not exists description text;

-- Only the administrator may add and edit training areas.
-- (The existing rule that lets visitors read the list is left as it is.)
alter table public.training_courses enable row level security;
drop policy if exists "admin manage training courses" on public.training_courses;
create policy "admin manage training courses" on public.training_courses
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Programme photo: a public storage bucket the administrator can upload to.
insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do update set public = true;

drop policy if exists "admin upload site images" on storage.objects;
create policy "admin upload site images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'site-images' and public.is_admin());

drop policy if exists "admin change site images" on storage.objects;
create policy "admin change site images" on storage.objects
  for update to authenticated
  using (bucket_id = 'site-images' and public.is_admin());

drop policy if exists "admin delete site images" on storage.objects;
create policy "admin delete site images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'site-images' and public.is_admin());

notify pgrst, 'reload schema';
