-- DHATRIPATH admin-created MCQ tests
create table if not exists public.admin_tests (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 subject text not null,
 duration_minutes integer not null default 20 check (duration_minutes between 1 and 180),
 questions jsonb not null check (jsonb_typeof(questions)='array' and jsonb_array_length(questions) between 1 and 100),
 is_published boolean not null default false,
 created_by uuid references auth.users(id),
 created_at timestamptz not null default now()
);
alter table public.admin_tests enable row level security;
drop policy if exists "Students can read published admin tests" on public.admin_tests;
create policy "Students can read published admin tests" on public.admin_tests
for select to anon, authenticated using (is_published = true);
drop policy if exists "Admins can read all admin tests" on public.admin_tests;
create policy "Admins can read all admin tests" on public.admin_tests
for select to authenticated using (exists (select 1 from public.admin_users a where a.user_id=auth.uid()));
drop policy if exists "Admins can create tests" on public.admin_tests;
create policy "Admins can create tests" on public.admin_tests
for insert to authenticated with check (exists (select 1 from public.admin_users a where a.user_id=auth.uid()));
drop policy if exists "Admins can update tests" on public.admin_tests;
create policy "Admins can update tests" on public.admin_tests
for update to authenticated using (exists (select 1 from public.admin_users a where a.user_id=auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id=auth.uid()));
drop policy if exists "Admins can delete tests" on public.admin_tests;
create policy "Admins can delete tests" on public.admin_tests
for delete to authenticated using (exists (select 1 from public.admin_users a where a.user_id=auth.uid()));

-- Allow API roles to reach the table; row-level security still controls each row.
grant select on public.admin_tests to anon, authenticated;
grant insert, update, delete on public.admin_tests to authenticated;
