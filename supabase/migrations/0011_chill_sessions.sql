-- 0011_chill_sessions.sql
-- Chill Zone: real focus sessions (no fabricated headcounts anywhere).
-- One row per focus block a student finishes or stops early. RLS: own rows only.
-- chill_live_count() is the only cross-user read: a plain integer of how many
-- students have a session that ended in the last 10 minutes.

create table if not exists public.chill_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null default 'focus',
  subject text,
  minutes integer not null check (minutes between 1 and 240),
  planned_minutes integer,
  completed boolean not null default false,
  started_at timestamptz not null default now(),
  ended_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists chill_sessions_user_time on public.chill_sessions (user_id, ended_at desc);

alter table public.chill_sessions enable row level security;

drop policy if exists "own chill sessions read" on public.chill_sessions;
create policy "own chill sessions read" on public.chill_sessions
  for select using (auth.uid() = user_id);

drop policy if exists "own chill sessions insert" on public.chill_sessions;
create policy "own chill sessions insert" on public.chill_sessions
  for insert with check (auth.uid() = user_id);

drop policy if exists "own chill sessions delete" on public.chill_sessions;
create policy "own chill sessions delete" on public.chill_sessions
  for delete using (auth.uid() = user_id);

revoke all on public.chill_sessions from anon;
grant select, insert, delete on public.chill_sessions to authenticated;

-- cross-user aggregate only (integer, no identities) so the room can show a
-- real number instead of an invented one
create or replace function public.chill_live_count()
returns integer
language sql
security definer
set search_path = public
as $$
  select count(distinct user_id)::int
    from public.chill_sessions
   where ended_at > now() - interval '10 minutes';
$$;

revoke all on function public.chill_live_count() from public;
grant execute on function public.chill_live_count() to authenticated, anon;
