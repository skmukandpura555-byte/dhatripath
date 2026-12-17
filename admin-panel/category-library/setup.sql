-- DHATRIPATH Category Library: additive schema only.
-- Run in Supabase SQL Editor after reviewing. Existing tables are not altered or dropped.
create table if not exists public.test_categories (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 description text not null default '',
 sort_order integer not null default 0,
 is_published boolean not null default false,
 created_by uuid references auth.users(id) on delete set null,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.test_category_items (
 id uuid primary key default gen_random_uuid(),
 category_id uuid not null references public.test_categories(id) on delete cascade,
 admin_test_id uuid not null references public.admin_tests(id) on delete cascade,
 sort_order integer not null default 0,
 created_at timestamptz not null default now(),
 unique(category_id,admin_test_id)
);
create index if not exists test_category_items_category_idx on public.test_category_items(category_id,sort_order);
alter table public.test_categories enable row level security;
alter table public.test_category_items enable row level security;
create policy "Admins manage test categories" on public.test_categories for all
 using (exists(select 1 from public.admin_users au where au.user_id=auth.uid()))
 with check (exists(select 1 from public.admin_users au where au.user_id=auth.uid()));
create policy "Published categories visible to signed-in users" on public.test_categories for select
 using (is_published = true);
create policy "Admins manage category test links" on public.test_category_items for all
 using (exists(select 1 from public.admin_users au where au.user_id=auth.uid()))
 with check (exists(select 1 from public.admin_users au where au.user_id=auth.uid()));
create policy "Published category links visible" on public.test_category_items for select
 using (exists(select 1 from public.test_categories c where c.id=category_id and c.is_published=true));
