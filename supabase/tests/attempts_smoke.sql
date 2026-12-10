-- ═══════════════════════════════════════════════════════════════
-- RLS / RPC smoke test — run AFTER 0006–0008 on a TEST project.
-- Paste into the SQL editor. Replace the two UUIDs with real users from
-- Authentication → Users (or create two test accounts first).
--
-- The SQL editor runs as `postgres`; these SET LOCAL calls impersonate a
-- signed-in user for the current transaction, which is how Supabase documents
-- RLS testing. Nothing here touches production.
-- ═══════════════════════════════════════════════════════════════

-- ── 0. pick two users ────────────────────────────────────────────
-- \set user_a '00000000-0000-0000-0000-000000000001'
-- \set user_b '00000000-0000-0000-0000-000000000002'

begin;
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-000000000001","role":"authenticated"}';

-- 1. user A submits a mock attempt (server scores it)
select public.submit_attempt(jsonb_build_object(
  'client_attempt_id', 'smoke-a-1',
  'paper_id', 'mock-1',
  'attempt_type', 'full',
  'answers', '{"1":"B"}'::jsonb,
  'marked', '[]'::jsonb,
  'time_taken', '{"1":30}'::jsonb,
  'duration_seconds', 3600
)) as a_first;

-- 2. the same client_attempt_id again → already_saved: true, still one row
select public.submit_attempt(jsonb_build_object(
  'client_attempt_id', 'smoke-a-1',
  'paper_id', 'mock-1',
  'attempt_type', 'full',
  'answers', '{"1":"B"}'::jsonb,
  'duration_seconds', 3600
)) as a_second;

select count(*) as a_rows_for_that_key
  from public.mock_attempts
 where client_attempt_id = 'smoke-a-1';            -- expect 1

-- 3. A can read only their own rows
select count(*) as a_visible_rows from public.mock_attempts;   -- expect 1

-- 4. A cannot read B's rows
select count(*) as a_visible_b_rows
  from public.mock_attempts
 where user_id = '00000000-0000-0000-0000-000000000002';       -- expect 0

-- 5. A cannot write a row for B (RLS with check)
do $$
begin
  insert into public.mock_attempts (user_id, paper_id, duration_seconds)
  values ('00000000-0000-0000-0000-000000000002', 'mock-1', 3600);
  raise exception 'RLS FAILED: user A inserted a row for user B';
exception
  when insufficient_privilege then
    raise notice 'RLS OK: insert for another user was rejected';
end $$;

-- 6. leaderboard counts only first full attempts and never leaks identities
select public.paper_leaderboard('mock-1', 'full') as leaderboard_a;

rollback;   -- leaves the test project clean
