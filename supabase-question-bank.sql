-- Central Question Bank for PDF-imported and manually authored MCQs
-- Run this migration once in Supabase SQL Editor.

create sequence if not exists public.question_bank_code_seq;

create table if not exists public.question_bank (
  id uuid primary key default gen_random_uuid(),
  question_code text not null unique default ('QB-' || to_char(now(),'YY') || '-' || lpad(nextval('public.question_bank_code_seq')::text,7,'0')),
  course_id text not null default 'norcet12',
  subject text not null,
  topic text not null default 'General',
  question text not null,
  options jsonb not null check (jsonb_typeof(options)='array' and jsonb_array_length(options)=4),
  correct_index smallint not null check (correct_index between 0 and 3),
  rationale text not null default '',
  difficulty text not null default 'moderate' check (difficulty in ('easy','moderate','hard')),
  target_categories text[] not null default '{}',
  source_file_name text,
  source_page integer,
  duplicate_fingerprint text generated always as (md5(lower(regexp_replace(trim(question), '\s+', ' ', 'g')))) stored,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists question_bank_duplicate_fingerprint_uidx on public.question_bank(duplicate_fingerprint);
create index if not exists question_bank_status_subject_idx on public.question_bank(status,subject,created_at desc);
create index if not exists question_bank_category_gin_idx on public.question_bank using gin(target_categories);

alter table public.question_bank enable row level security;
drop policy if exists "Admins manage question bank" on public.question_bank;
create policy "Admins manage question bank" on public.question_bank for all to authenticated using (public.dhatripath_is_admin()) with check (public.dhatripath_is_admin());
drop policy if exists "Students read approved questions" on public.question_bank;
create policy "Students read approved questions" on public.question_bank for select to authenticated using (status='approved');

grant select, insert, update, delete on public.question_bank to authenticated;
grant usage, select on sequence public.question_bank_code_seq to authenticated;
