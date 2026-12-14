-- DHATRIPATH Supabase foundation
-- Run this file in Supabase SQL Editor after creating a Supabase project.
-- Never put a service_role key in browser code.

create table if not exists public.student_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.test_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  test_title text not null,
  total_questions integer not null check (total_questions > 0),
  score numeric(8,2) not null,
  correct_count integer not null check (correct_count >= 0),
  wrong_count integer not null check (wrong_count >= 0),
  skipped_count integer not null check (skipped_count >= 0),
  accuracy numeric(5,2) not null check (accuracy >= 0 and accuracy <= 100),
  completed_at timestamptz not null default now(),
  result_details jsonb not null default '{}'::jsonb,
  constraint attempt_counts_match check (
    correct_count + wrong_count + skipped_count = total_questions
  )
);

create index if not exists test_attempts_user_completed_idx
  on public.test_attempts (user_id, completed_at desc);

alter table public.student_profiles enable row level security;
alter table public.test_attempts enable row level security;

drop policy if exists "Students can read own profile" on public.student_profiles;
create policy "Students can read own profile"
  on public.student_profiles for select
  to authenticated using ((select auth.uid()) = id);

drop policy if exists "Students can update own profile" on public.student_profiles;
create policy "Students can update own profile"
  on public.student_profiles for update
  to authenticated using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "Students can read own attempts" on public.test_attempts;
create policy "Students can read own attempts"
  on public.test_attempts for select
  to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Students can add own attempts" on public.test_attempts;
create policy "Students can add own attempts"
  on public.test_attempts for insert
  to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Students can delete own attempts" on public.test_attempts;
create policy "Students can delete own attempts"
  on public.test_attempts for delete
  to authenticated using ((select auth.uid()) = user_id);

grant select, update (display_name) on public.student_profiles to authenticated;
grant select, insert, delete on public.test_attempts to authenticated;

create or replace function public.handle_new_student()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.student_profiles (id, display_name)
  values (
    new.id,
    nullif(trim(new.raw_user_meta_data ->> 'display_name'), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_dhatri on auth.users;
create trigger on_auth_user_created_dhatri
  after insert on auth.users
  for each row execute procedure public.handle_new_student();

create or replace function public.set_profile_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists student_profiles_updated_at on public.student_profiles;
create trigger student_profiles_updated_at
  before update on public.student_profiles
  for each row execute procedure public.set_profile_updated_at();
