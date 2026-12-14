-- DHATRIPATH Admin Panel + PDF Study Resources
-- Run this entire script in Supabase Dashboard > SQL Editor as project owner.
create table if not exists public.admin_users (
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
drop policy if exists "Admins can read own admin role" on public.admin_users;
create policy "Admins can read own admin role" on public.admin_users
for select to authenticated using (user_id = auth.uid());

create table if not exists public.study_resources (
 id uuid primary key default gen_random_uuid(),
 subject text not null,
 topic text not null,
 title text not null,
 description text not null default '',
 file_url text,
 file_name text,
 is_published boolean not null default false,
 created_by uuid references auth.users(id),
 created_at timestamptz not null default now()
);
alter table public.study_resources enable row level security;
drop policy if exists "Students can read published study resources" on public.study_resources;
create policy "Students can read published study resources" on public.study_resources
for select to anon, authenticated using (is_published = true);
drop policy if exists "Admins can read all study resources" on public.study_resources;
create policy "Admins can read all study resources" on public.study_resources
for select to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
drop policy if exists "Admins can insert study resources" on public.study_resources;
create policy "Admins can insert study resources" on public.study_resources
for insert to authenticated with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
drop policy if exists "Admins can update study resources" on public.study_resources;
create policy "Admins can update study resources" on public.study_resources
for update to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
drop policy if exists "Admins can delete study resources" on public.study_resources;
create policy "Admins can delete study resources" on public.study_resources
for delete to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('study-resources','study-resources',true,20971520,array['application/pdf'])
on conflict (id) do update set public=true,file_size_limit=20971520,allowed_mime_types=array['application/pdf'];
drop policy if exists "Admins can upload study PDFs" on storage.objects;
create policy "Admins can upload study PDFs" on storage.objects
for insert to authenticated with check (bucket_id='study-resources' and exists (select 1 from public.admin_users a where a.user_id=auth.uid()));
drop policy if exists "Admins can update study PDFs" on storage.objects;
create policy "Admins can update study PDFs" on storage.objects
for update to authenticated using (bucket_id='study-resources' and exists (select 1 from public.admin_users a where a.user_id=auth.uid()));
drop policy if exists "Admins can delete study PDFs" on storage.objects;
create policy "Admins can delete study PDFs" on storage.objects
for delete to authenticated using (bucket_id='study-resources' and exists (select 1 from public.admin_users a where a.user_id=auth.uid()));

-- After running the setup, grant Admin access to your own signed-in account.
-- Replace the email below with the exact email used for DHATRIPATH login, then run:
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'YOUR-LOGIN-EMAIL';
