-- DHATRIPATH Category Library: additive, persistent Supabase schema.
-- Existing admin_tests and student-attempt records are not altered.
create table if not exists public.test_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  sort_order integer not null default 0,
  status text not null default 'Draft' check (status in ('Draft','Published','Archived')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists test_categories_name_lower_uidx on public.test_categories (lower(name));
create table if not exists public.test_category_items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.test_categories(id) on delete cascade,
  admin_test_id uuid not null references public.admin_tests(id) on delete cascade,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique(category_id, admin_test_id)
);
create index if not exists test_category_items_category_idx on public.test_category_items(category_id, sort_order);
create index if not exists test_category_items_test_idx on public.test_category_items(admin_test_id);
alter table public.test_categories enable row level security;
alter table public.test_category_items enable row level security;
drop policy if exists "Admins manage test categories" on public.test_categories;
drop policy if exists "Published categories visible to signed-in users" on public.test_categories;
drop policy if exists "Admins manage category test links" on public.test_category_items;
drop policy if exists "Published category links visible" on public.test_category_items;
create policy "Admins manage test categories" on public.test_categories for all
  using (exists (select 1 from public.admin_users au where au.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users au where au.user_id = auth.uid()));
create policy "Published categories visible to signed-in users" on public.test_categories for select
  using (status = 'Published');
create policy "Admins manage category test links" on public.test_category_items for all
  using (exists (select 1 from public.admin_users au where au.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users au where au.user_id = auth.uid()));
create policy "Published category links visible" on public.test_category_items for select
  using (exists (select 1 from public.test_categories c where c.id = category_id and c.status = 'Published'));
insert into public.test_categories (name, description, sort_order, status)
select seed.name, seed.description, seed.sort_order, 'Draft'
from (values
  ('NORCET PYQ','Previous Year Questions',1),
  ('AIIMS Mock Tests','AIIMS Nursing Officer practice',2),
  ('ESIC Mock Tests','ESIC Nursing Officer',3),
  ('RRB Nursing','Railway nursing exams',4),
  ('Subject-wise Tests','Subject and topic practice',5)
) as seed(name, description, sort_order)
where not exists (select 1 from public.test_categories c where lower(c.name)=lower(seed.name));
