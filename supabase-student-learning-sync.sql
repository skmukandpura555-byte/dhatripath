-- DHATRIPATH student learning cloud sync
-- Run this in Supabase SQL Editor. Student data is private to its owner.
create table if not exists public.student_learning_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint student_learning_state_object check (jsonb_typeof(state) = 'object')
);
alter table public.student_learning_state enable row level security;
drop policy if exists "Students read own learning state" on public.student_learning_state;
create policy "Students read own learning state"
  on public.student_learning_state for select
  to authenticated using (auth.uid() = user_id);
drop policy if exists "Students insert own learning state" on public.student_learning_state;
create policy "Students insert own learning state"
  on public.student_learning_state for insert
  to authenticated with check (auth.uid() = user_id);
drop policy if exists "Students update own learning state" on public.student_learning_state;
create policy "Students update own learning state"
  on public.student_learning_state for update
  to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.student_learning_state to authenticated;
