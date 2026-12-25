-- DHATRIPATH Admin App v1 support migration
-- Run once in Supabase SQL Editor AFTER the existing admin, tests,
-- question-bank and paid-course setup scripts. Safe to re-run.

create or replace function public.dhatripath_is_admin()
returns boolean language sql stable security definer
set search_path = public, pg_temp
as $$ select exists (select 1 from public.admin_users where user_id = auth.uid()); $$;
grant execute on function public.dhatripath_is_admin() to authenticated;

alter table public.study_resources
  add column if not exists course_id text not null default 'norcet12';

alter table public.admin_tests
  add column if not exists course_id text not null default 'norcet12',
  add column if not exists is_daily_live boolean not null default false,
  add column if not exists daily_live_starts_at timestamptz;
alter table public.admin_tests drop constraint if exists admin_tests_questions_check;
alter table public.admin_tests drop constraint if exists admin_tests_duration_minutes_check;
alter table public.admin_tests add constraint admin_tests_questions_check
  check (jsonb_typeof(questions) = 'array' and jsonb_array_length(questions) between 1 and 500);
alter table public.admin_tests add constraint admin_tests_duration_minutes_check
  check (duration_minutes between 1 and 600);

create table if not exists public.dhatripath_student_reminders (
  student_id uuid primary key references auth.users(id) on delete cascade,
  admin_user_id uuid not null references auth.users(id),
  reminder_date date not null,
  status text not null default 'pending' check (status in ('pending','done')),
  note text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.dhatripath_student_reminders enable row level security;
drop policy if exists "Admins manage student reminders" on public.dhatripath_student_reminders;
create policy "Admins manage student reminders" on public.dhatripath_student_reminders
  for all to authenticated using (public.dhatripath_is_admin())
  with check (public.dhatripath_is_admin());
grant select, insert, update, delete on public.dhatripath_student_reminders to authenticated;

create or replace function public.dhatripath_admin_student_directory()
returns table (
  user_id uuid, student_id text, full_name text, email text, state text,
  qualification text, target_exam text, purchase_status text, joined_at timestamptz
)
language plpgsql stable security definer
set search_path = public, auth, pg_temp
as $$
begin
  if not public.dhatripath_is_admin() then
    raise exception 'Admin access required.' using errcode = '42501';
  end if;
  return query
  select u.id,
    'DHP-' || upper(substr(replace(u.id::text,'-',''),1,8)),
    coalesce(nullif(u.raw_user_meta_data->>'full_name',''),
             nullif(u.raw_user_meta_data->>'display_name',''), 'Student'),
    u.email, u.raw_user_meta_data->>'state',
    u.raw_user_meta_data->>'qualification', u.raw_user_meta_data->>'target_exam',
    case
      when exists (select 1 from public.course_orders o where o.user_id=u.id
        and o.status='approved' and o.expires_at>now()
        and coalesce(o.refund_status,'not_requested')<>'processed') then 'Active purchase'
      when exists (select 1 from public.course_orders o where o.user_id=u.id
        and o.status='pending') then 'Payment pending'
      else 'No active purchase'
    end,
    u.created_at
  from auth.users u order by u.created_at desc;
end;
$$;
grant execute on function public.dhatripath_admin_student_directory() to authenticated;

create or replace function public.get_admin_attempt_analytics()
returns table (
  test_title text, attempts bigint, average_accuracy numeric,
  unique_students bigint, latest_attempt timestamptz
)
language plpgsql stable security definer
set search_path = public, pg_temp
as $$
begin
  if not public.dhatripath_is_admin() then
    raise exception 'Admin access required.' using errcode = '42501';
  end if;
  return query
  select a.test_title, count(*)::bigint, round(avg(a.accuracy),2),
    count(distinct a.user_id)::bigint, max(a.completed_at)
  from public.test_attempts a
  group by a.test_title order by max(a.completed_at) desc;
end;
$$;
grant execute on function public.get_admin_attempt_analytics() to authenticated;

grant select, insert, update, delete on public.study_resources to authenticated;
grant select, insert, update, delete on public.admin_tests to authenticated;
