-- DHATRIPATH Advanced Course Commerce
-- Run AFTER supabase-paid-courses.sql. Safe to re-run.

alter table public.course_products
  add column if not exists demo_enabled boolean not null default false,
  add column if not exists demo_days integer not null default 3 check (demo_days between 1 and 30),
  add column if not exists referral_discount_percent integer not null default 0 check (referral_discount_percent between 0 and 90),
  add column if not exists offer_price numeric(10,2),
  add column if not exists offer_starts_at timestamptz,
  add column if not exists offer_ends_at timestamptz;

alter table public.course_orders
  add column if not exists base_amount numeric(10,2) not null default 0,
  add column if not exists discount_amount numeric(10,2) not null default 0,
  add column if not exists coupon_code text,
  add column if not exists referral_code text,
  add column if not exists referral_owner_id uuid references auth.users(id),
  add column if not exists refund_status text not null default 'not_requested'
    check (refund_status in ('not_requested','requested','approved','rejected','processed')),
  add column if not exists refund_note text,
  add column if not exists refunded_at timestamptz,
  add column if not exists reminder_7_sent_at timestamptz,
  add column if not exists reminder_1_sent_at timestamptz;

create table if not exists public.course_coupons (
  code text primary key,
  discount_type text not null check (discount_type in ('percent','fixed')),
  discount_value numeric(10,2) not null check (discount_value > 0),
  course_id text references public.course_products(course_id) on delete cascade,
  max_redemptions integer check (max_redemptions is null or max_redemptions > 0),
  redemption_count integer not null default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id)
);

create table if not exists public.referral_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code text not null unique,
  referred_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  check (referred_by is null or referred_by <> user_id)
);

create table if not exists public.course_referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_id uuid not null references auth.users(id) on delete cascade,
  referred_user_id uuid not null unique references auth.users(id) on delete cascade,
  order_id uuid not null unique references public.course_orders(id) on delete cascade,
  reward_status text not null default 'earned' check (reward_status in ('pending','earned','reversed')),
  created_at timestamptz not null default now()
);

create table if not exists public.course_demo_enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null references public.course_products(course_id) on delete cascade,
  started_at timestamptz not null default now(),
  expires_at timestamptz not null,
  unique(user_id,course_id)
);

create table if not exists public.course_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  related_order_id uuid references public.course_orders(id) on delete cascade,
  type text not null,
  title text not null,
  message text not null,
  created_at timestamptz not null default now(),
  read_at timestamptz,
  unique(user_id,related_order_id,type)
);

create index if not exists course_coupons_active_idx on public.course_coupons(is_active,starts_at,ends_at);
create index if not exists course_notifications_user_idx on public.course_notifications(user_id,created_at desc);
create index if not exists course_demo_user_idx on public.course_demo_enrollments(user_id,course_id,expires_at);

-- Students can read their own referral profile and notifications; admins manage coupons.
alter table public.course_coupons enable row level security;
alter table public.referral_profiles enable row level security;
alter table public.course_referrals enable row level security;
alter table public.course_demo_enrollments enable row level security;
alter table public.course_notifications enable row level security;

drop policy if exists "Admins manage coupons" on public.course_coupons;
create policy "Admins manage coupons" on public.course_coupons for all to authenticated
using (public.dhatripath_is_admin()) with check (public.dhatripath_is_admin());

drop policy if exists "Students read active coupons" on public.course_coupons;
create policy "Students read active coupons" on public.course_coupons for select to authenticated
using (is_active = true and (starts_at is null or starts_at <= now()) and (ends_at is null or ends_at > now()));

drop policy if exists "Users read own referral profile" on public.referral_profiles;
create policy "Users read own referral profile" on public.referral_profiles for select to authenticated using (user_id = auth.uid());

drop policy if exists "Users read own referral rewards" on public.course_referrals;
create policy "Users read own referral rewards" on public.course_referrals for select to authenticated
using (referrer_id = auth.uid() or referred_user_id = auth.uid() or public.dhatripath_is_admin());

drop policy if exists "Users read own demo enrollments" on public.course_demo_enrollments;
create policy "Users read own demo enrollments" on public.course_demo_enrollments for select to authenticated
using (user_id = auth.uid() or public.dhatripath_is_admin());

drop policy if exists "Users read own notifications" on public.course_notifications;
create policy "Users read own notifications" on public.course_notifications for select to authenticated
using (user_id = auth.uid() or public.dhatripath_is_admin());

drop policy if exists "Users mark own notifications read" on public.course_notifications;
create policy "Users mark own notifications read" on public.course_notifications for update to authenticated
using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select on public.course_coupons, public.referral_profiles, public.course_referrals, public.course_demo_enrollments, public.course_notifications to authenticated;
grant update on public.course_notifications to authenticated;
grant insert, update, delete on public.course_coupons to authenticated;

-- Server-side price, offer, coupon and referral calculation. Client-supplied amounts are ignored.
create or replace function public.dhatripath_prepare_course_order()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$
declare
  p public.course_products%rowtype;
  c public.course_coupons%rowtype;
  v_base numeric(10,2);
  v_discount numeric(10,2) := 0;
  v_referrer uuid := null;
  v_code text;
begin
  if tg_op = 'INSERT' then
    select * into p from public.course_products where course_id = new.course_id and is_active = true;
    if not found or p.price <= 0 then
      raise exception 'This course is not available for purchase or has no valid price.';
    end if;

    v_base := p.price;
    if p.offer_price is not null and p.offer_price > 0 and p.offer_price < p.price
       and (p.offer_starts_at is null or p.offer_starts_at <= now())
       and (p.offer_ends_at is null or p.offer_ends_at > now()) then
      v_base := p.offer_price;
    end if;

    new.coupon_code := nullif(upper(trim(coalesce(new.coupon_code,''))), '');
    new.referral_code := nullif(upper(trim(coalesce(new.referral_code,''))), '');
    if new.coupon_code is not null then
      select * into c from public.course_coupons where code = new.coupon_code for update;
      if not found or not c.is_active or (c.starts_at is not null and c.starts_at > now())
         or (c.ends_at is not null and c.ends_at <= now())
         or (c.course_id is not null and c.course_id <> new.course_id)
         or (c.max_redemptions is not null and c.redemption_count >= c.max_redemptions) then
        raise exception 'Coupon invalid, expired, or redemption limit reached.';
      end if;
      if c.discount_type = 'percent' then
        v_discount := round(v_base * least(c.discount_value,90) / 100,2);
      else
        v_discount := least(c.discount_value,v_base);
      end if;
      update public.course_coupons set redemption_count = redemption_count + 1 where code = c.code;
    end if;

    if new.referral_code is not null then
      select user_id into v_referrer from public.referral_profiles where code = new.referral_code;
      if v_referrer is null or v_referrer = new.user_id then
        raise exception 'Referral code invalid or cannot be used on your own account.';
      end if;
      if p.referral_discount_percent > 0 then
        v_discount := greatest(v_discount, round(v_base * p.referral_discount_percent / 100,2));
      end if;
    end if;

    new.base_amount := v_base;
    new.discount_amount := least(v_discount,v_base);
    new.amount := greatest(0,v_base-new.discount_amount);
    new.referral_owner_id := v_referrer;
    new.status := 'pending';
    new.reviewed_at := null;
    new.reviewed_by := null;
    new.expires_at := null;
    new.utr := upper(trim(new.utr));
    new.payer_name := trim(new.payer_name);
  elsif tg_op = 'UPDATE' and new.status = 'approved' and old.status <> 'approved' then
    select * into p from public.course_products where course_id = new.course_id;
    if not found then raise exception 'Course pricing configuration not found.'; end if;
    new.expires_at := now() + make_interval(days => p.validity_days);
  elsif tg_op = 'UPDATE' and new.status <> 'approved' then
    new.expires_at := null;
  end if;
  return new;
end;
$$;

drop trigger if exists dhatripath_course_order_prepare on public.course_orders;
create trigger dhatripath_course_order_prepare before insert or update of status on public.course_orders
for each row execute function public.dhatripath_prepare_course_order();

create or replace function public.dhatripath_after_course_order_change()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$
begin
  if new.status = 'approved' and old.status is distinct from new.status then
    insert into public.course_notifications(user_id,related_order_id,type,title,message)
    values(new.user_id,new.id,'purchase_confirmed','Purchase confirmed','Your payment has been approved. Your course access is now active.')
    on conflict(user_id,related_order_id,type) do nothing;
    if new.referral_owner_id is not null and new.referral_owner_id <> new.user_id then
      insert into public.course_referrals(referrer_id,referred_user_id,order_id,reward_status)
      values(new.referral_owner_id,new.user_id,new.id,'earned')
      on conflict(referred_user_id) do nothing;
    end if;
  elsif new.status = 'rejected' and old.status is distinct from new.status then
    insert into public.course_notifications(user_id,related_order_id,type,title,message)
    values(new.user_id,new.id,'payment_rejected','Payment request update','Your payment request was rejected. Please contact the admin if you need help.')
    on conflict(user_id,related_order_id,type) do nothing;
  end if;
  if new.refund_status = 'processed' and old.refund_status is distinct from new.refund_status then
    insert into public.course_notifications(user_id,related_order_id,type,title,message)
    values(new.user_id,new.id,'refund_processed','Refund processed','Your refund has been marked as processed by the admin.')
    on conflict(user_id,related_order_id,type) do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists dhatripath_course_order_notify on public.course_orders;
create trigger dhatripath_course_order_notify after update on public.course_orders
for each row execute function public.dhatripath_after_course_order_change();

create or replace function public.dhatripath_my_referral_code()
returns text language plpgsql security definer set search_path = public, pg_temp
as $$
declare v_code text;
begin
  if auth.uid() is null then raise exception 'Sign in required.'; end if;
  select code into v_code from public.referral_profiles where user_id = auth.uid();
  if v_code is null then
    v_code := 'DP' || upper(substr(encode(gen_random_bytes(6),'hex'),1,8));
    insert into public.referral_profiles(user_id,code) values(auth.uid(),v_code)
    on conflict(user_id) do nothing;
    select code into v_code from public.referral_profiles where user_id=auth.uid();
  end if;
  return v_code;
end;
$$;

create or replace function public.dhatripath_enroll_demo(p_course_id text)
returns timestamptz language plpgsql security definer set search_path = public, pg_temp
as $$
declare p public.course_products%rowtype; v_expiry timestamptz;
begin
  if auth.uid() is null then raise exception 'Sign in required.'; end if;
  select * into p from public.course_products where course_id = p_course_id and is_active = true and demo_enabled = true;
  if not found then raise exception 'Free demo is not available for this course.'; end if;
  insert into public.course_demo_enrollments(user_id,course_id,expires_at)
  values(auth.uid(),p_course_id,now()+make_interval(days=>p.demo_days))
  on conflict(user_id,course_id) do nothing;
  select expires_at into v_expiry from public.course_demo_enrollments where user_id=auth.uid() and course_id=p_course_id;
  return v_expiry;
end;
$$;

create or replace function public.dhatripath_generate_expiry_reminders()
returns integer language plpgsql security definer set search_path = public, pg_temp
as $$
declare v_count integer;
begin
  if auth.uid() is null then raise exception 'Sign in required.'; end if;
  insert into public.course_notifications(user_id,related_order_id,type,title,message)
  select o.user_id,o.id,
    case when o.expires_at <= now()+interval '1 day' then 'expiry_1_day' else 'expiry_7_day' end,
    'Course expiry reminder',
    case when o.expires_at <= now()+interval '1 day'
      then 'Your course access expires within 24 hours. Renew to continue learning.'
      else 'Your course access expires within 7 days. Plan your revision and renewal.' end
  from public.course_orders o
  where o.user_id=auth.uid() and o.status='approved' and o.expires_at > now()
    and o.expires_at <= now()+interval '7 days'
  on conflict(user_id,related_order_id,type) do nothing;
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

create or replace function public.dhatripath_request_refund(p_order_id uuid,p_note text default '')
returns void language plpgsql security definer set search_path = public, pg_temp
as $$
begin
  update public.course_orders set refund_status='requested',refund_note=left(coalesce(p_note,''),500)
  where id=p_order_id and user_id=auth.uid() and status='approved' and refund_status='not_requested';
  if not found then raise exception 'Refund request cannot be submitted for this order.'; end if;
end;
$$;

grant execute on function public.dhatripath_my_referral_code() to authenticated;
grant execute on function public.dhatripath_enroll_demo(text) to authenticated;
grant execute on function public.dhatripath_generate_expiry_reminders() to authenticated;
grant execute on function public.dhatripath_request_refund(uuid,text) to authenticated;


-- Preview the exact payable amount before the student makes a manual UPI transfer.
create or replace function public.dhatripath_quote_course_purchase(
  p_course_id text, p_coupon_code text default null, p_referral_code text default null
)
returns table(base_amount numeric, discount_amount numeric, final_amount numeric)
language plpgsql security definer set search_path = public, pg_temp
as $$
declare
  p public.course_products%rowtype;
  c public.course_coupons%rowtype;
  v_base numeric(10,2);
  v_discount numeric(10,2) := 0;
  v_referrer uuid;
begin
  if auth.uid() is null then raise exception 'Sign in required.'; end if;
  select * into p from public.course_products where course_id=p_course_id and is_active=true;
  if not found or p.price<=0 then raise exception 'Course is not available for purchase.'; end if;
  v_base:=p.price;
  if p.offer_price is not null and p.offer_price>0 and p.offer_price<p.price
     and (p.offer_starts_at is null or p.offer_starts_at<=now())
     and (p.offer_ends_at is null or p.offer_ends_at>now()) then v_base:=p.offer_price; end if;
  if nullif(upper(trim(coalesce(p_coupon_code,''))),'') is not null then
    select * into c from public.course_coupons where code=upper(trim(p_coupon_code));
    if not found or not c.is_active or (c.starts_at is not null and c.starts_at>now())
       or (c.ends_at is not null and c.ends_at<=now())
       or (c.course_id is not null and c.course_id<>p_course_id)
       or (c.max_redemptions is not null and c.redemption_count>=c.max_redemptions) then
      raise exception 'Coupon invalid, expired, or redemption limit reached.';
    end if;
    if c.discount_type='percent' then v_discount:=round(v_base*least(c.discount_value,90)/100,2);
    else v_discount:=least(c.discount_value,v_base); end if;
  end if;
  if nullif(upper(trim(coalesce(p_referral_code,''))),'') is not null then
    select user_id into v_referrer from public.referral_profiles where code=upper(trim(p_referral_code));
    if v_referrer is null or v_referrer=auth.uid() then raise exception 'Referral code invalid or cannot be used on your own account.'; end if;
    if p.referral_discount_percent>0 then
      v_discount:=greatest(v_discount,round(v_base*p.referral_discount_percent/100,2));
    end if;
  end if;
  return query select v_base,least(v_discount,v_base),greatest(0,v_base-least(v_discount,v_base));
end;
$$;
grant execute on function public.dhatripath_quote_course_purchase(text,text,text) to authenticated;
