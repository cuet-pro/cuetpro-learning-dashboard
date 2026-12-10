-- ═══════════════════════════════════════════════════════════════
-- CUET Pro — attempt tables, v2
--
-- 0001 created mock_attempts / question_attempts with `paper_id uuid`,
-- which cannot hold the app's mock ids ("mock-1", see mockToPaper() in
-- src/pages/StudyKit.jsx). This migration is idempotent and safe on an
-- install where 0001 was never applied (the live project currently has
-- neither table) *and* on one where it was.
--
-- Changes
--   • paper_id: uuid → text  (PYQ uuid, or "mock-<num>")
--   • mock_attempts: + subject, attempt_type, client_attempt_id, auto_submitted
--   • question_attempts: + topic, is_correct, difficulty
--   • idempotency: unique (user_id, client_attempt_id)
--   • RLS stays ON, own-rows only (unchanged policy names)
-- ═══════════════════════════════════════════════════════════════

-- 5 NTA statuses for question_attempts.status
do $$
begin
  if not exists (select 1 from pg_type where typname = 'question_status') then
    create type question_status as enum (
      'not_visited', 'not_answered', 'answered', 'marked', 'answered_marked'
    );
  end if;
end $$;

-- ── mock_attempts ────────────────────────────────────────────────
create table if not exists public.mock_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  paper_id text not null,                    -- pyq_papers.id::text or 'mock-<num>'
  paper_name text,
  subject text,
  attempt_type text not null default 'full',
  client_attempt_id text not null default (gen_random_uuid()::text),
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  time_remaining_seconds integer,
  duration_seconds integer not null default 0,
  answers jsonb not null default '{}'::jsonb,
  marked jsonb not null default '[]'::jsonb,
  summary jsonb,
  blur_count integer not null default 0,
  auto_submitted boolean not null default false,
  status text not null default 'in_progress', -- in_progress | submitted
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.mock_attempts
  add column if not exists subject text,
  add column if not exists attempt_type text,
  add column if not exists client_attempt_id text,
  add column if not exists auto_submitted boolean not null default false;

-- backfill the new columns on a 0001 install
update public.mock_attempts set attempt_type = 'full' where attempt_type is null;
update public.mock_attempts set client_attempt_id = gen_random_uuid()::text where client_attempt_id is null;
update public.mock_attempts set duration_seconds = 0 where duration_seconds is null;

alter table public.mock_attempts alter column attempt_type set default 'full';
alter table public.mock_attempts alter column attempt_type set not null;
alter table public.mock_attempts alter column client_attempt_id set default (gen_random_uuid()::text);
alter table public.mock_attempts alter column client_attempt_id set not null;
alter table public.mock_attempts alter column duration_seconds set default 0;

do $$
begin
  if not exists (
    select 1 from pg_constraint
     where conname = 'mock_attempts_attempt_type_check'
       and conrelid = 'public.mock_attempts'::regclass
  ) then
    alter table public.mock_attempts
      add constraint mock_attempts_attempt_type_check
      check (attempt_type in ('full', 'retry', 'quiz'));
  end if;
end $$;

-- paper_id uuid → text (only when 0001 was applied)
do $$
declare v_type text;
begin
  select data_type into v_type from information_schema.columns
   where table_schema = 'public' and table_name = 'mock_attempts' and column_name = 'paper_id';
  if v_type = 'uuid' then
    alter table public.mock_attempts alter column paper_id type text using paper_id::text;
  end if;
end $$;

create unique index if not exists mock_attempts_client_id_uidx
  on public.mock_attempts (user_id, client_attempt_id);

create index if not exists mock_attempts_user_idx on public.mock_attempts (user_id, paper_id);
create index if not exists mock_attempts_paper_status_idx
  on public.mock_attempts (paper_id, attempt_type, status, submitted_at);

-- ── question_attempts ───────────────────────────────────────────
create table if not exists public.question_attempts (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.mock_attempts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  paper_id text not null,
  question_num integer not null,
  selected_option text,                     -- 'A'..'D', or null
  status question_status not null default 'not_visited',
  marked_for_review boolean not null default false,
  time_taken_seconds numeric not null default 0,
  topic text,
  difficulty text,
  is_correct boolean,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (attempt_id, question_num)
);

alter table public.question_attempts
  add column if not exists topic text,
  add column if not exists difficulty text,
  add column if not exists is_correct boolean;

do $$
declare v_type text;
begin
  select data_type into v_type from information_schema.columns
   where table_schema = 'public' and table_name = 'question_attempts' and column_name = 'paper_id';
  if v_type = 'uuid' then
    alter table public.question_attempts alter column paper_id type text using paper_id::text;
  end if;
end $$;

create index if not exists question_attempts_attempt_idx on public.question_attempts (attempt_id);
create index if not exists question_attempts_user_paper_idx on public.question_attempts (user_id, paper_id);

-- ── RLS: students read/write only their own rows ────────────────
alter table public.mock_attempts enable row level security;
alter table public.question_attempts enable row level security;

drop policy if exists "own mock_attempts" on public.mock_attempts;
create policy "own mock_attempts" on public.mock_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own question_attempts" on public.question_attempts;
create policy "own question_attempts" on public.question_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- anon must never touch these tables
revoke all on public.mock_attempts from anon;
revoke all on public.question_attempts from anon;
grant select, insert, update, delete on public.mock_attempts to authenticated;
grant select, insert, update, delete on public.question_attempts to authenticated;
