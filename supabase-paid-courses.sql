-- DHATRIPATH Paid Courses: Manual UPI + admin approval
-- Run once in Supabase SQL Editor.

create table if not exists public.course_products (
  course_id text primary key,
  title text not null,
  price numeric(10,2) not null default 0 check (price >= 0),
  validity_days integer not null default 30 check (validity_days between 1 and 3650),
  upi_id text not null default '',
  qr_image_url text not null default '',
  is_active boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);

insert into public.course_products (course_id,title,price,validity_days,is_active)
values
 ('norcet12','NORCET 12 Test Series',0,90,false),
 ('norcet13','NORCET 13 Test Series',0,90,false),
 ('lmr','LMR Course',0,90,false),
 ('plan-c-platinum','Plan C Platinum',0,90,false)
on conflict (course_id) do nothing;

create table if not exists public.course_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null references public.course_products(course_id),
  payer_name text not null,
  utr text not null unique,
  amount numeric(10,2) not null default 0,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id),
  expires_at timestamptz
);

create index if not exists course_orders_user_course_idx
on public.course_orders(user_id,course_id,status,expires_at);

create or replace function public.dhatripath_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = auth.uid()
  );
$$;

create or replace function public.dhatripath_prepare_course_order()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  p public.course_products%rowtype;
begin
  if tg_op = 'INSERT' then
    select * into p from public.course_products
    where course_id = new.course_id and is_active = true;
    if not found or p.price <= 0 then
      raise exception 'This course is not available for purchase or has no valid price.';
    end if;
    new.amount := p.price;
    new.status := 'pending';
    new.reviewed_at := null;
    new.reviewed_by := null;
    new.expires_at := null;
    new.utr := upper(trim(new.utr));
    new.payer_name := trim(new.payer_name);
  elsif tg_op = 'UPDATE' and new.status = 'approved' and old.status <> 'approved' then
    select * into p from public.course_products where course_id = new.course_id;
    if not found then
      raise exception 'Course pricing configuration not found.';
    end if;
    new.expires_at := now() + make_interval(days => p.validity_days);
  elsif tg_op = 'UPDATE' and new.status <> 'approved' then
    new.expires_at := null;
  end if;
  return new;
end;
$$;

drop trigger if exists dhatripath_course_order_prepare on public.course_orders;
create trigger dhatripath_course_order_prepare
before insert or update of status on public.course_orders
for each row execute function public.dhatripath_prepare_course_order();

alter table public.course_products enable row level security;
alter table public.course_orders enable row level security;

drop policy if exists "Course products visible to students and admins" on public.course_products;
create policy "Course products visible to students and admins"
on public.course_products for select
to anon, authenticated
using (is_active = true or public.dhatripath_is_admin());

drop policy if exists "Admins manage course products" on public.course_products;
create policy "Admins manage course products"
on public.course_products for all
to authenticated
using (public.dhatripath_is_admin())
with check (public.dhatripath_is_admin());

drop policy if exists "Students and admins read course orders" on public.course_orders;
create policy "Students and admins read course orders"
on public.course_orders for select
to authenticated
using (user_id = auth.uid() or public.dhatripath_is_admin());

drop policy if exists "Students create own pending course orders" on public.course_orders;
create policy "Students create own pending course orders"
on public.course_orders for insert
to authenticated
with check (
  user_id = auth.uid()
  and status = 'pending'
  and reviewed_at is null
  and reviewed_by is null
  and expires_at is null
);

drop policy if exists "Admins review course orders" on public.course_orders;
create policy "Admins review course orders"
on public.course_orders for update
to authenticated
using (public.dhatripath_is_admin())
with check (public.dhatripath_is_admin());

grant select on public.course_products to anon, authenticated;
grant insert, select on public.course_orders to authenticated;
grant update on public.course_orders to authenticated;
grant execute on function public.dhatripath_is_admin() to anon, authenticated;
