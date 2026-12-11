-- ═══════════════════════════════════════════════════════════════
-- CUET Pro — lock down direct writes to the attempt tables
--
-- WHY: 0006 granted `select, insert, update, delete` on mock_attempts and
-- question_attempts to `authenticated`, with an own-rows policy. That lets any
-- signed-in student POST to /rest/v1/mock_attempts and write their own
-- `summary.marks` — bypassing server scoring entirely (and the rank built on
-- it). Server scoring is only trustworthy if the client cannot write.
--
-- AFTER: students may only SELECT their own rows. Every write goes through
-- submit_attempt(), which becomes SECURITY DEFINER and keeps taking the user
-- id from auth.uid() — never from the payload.
--
-- NOT applied to production — file only.
-- ═══════════════════════════════════════════════════════════════

-- 1. no direct INSERT / UPDATE / DELETE for the client role
revoke insert, update, delete on public.mock_attempts from authenticated;
revoke insert, update, delete on public.question_attempts from authenticated;

-- 2. policies: own rows, read only
drop policy if exists "own mock_attempts" on public.mock_attempts;
create policy "own mock_attempts" on public.mock_attempts
  for select using (auth.uid() = user_id);

drop policy if exists "own question_attempts" on public.question_attempts;
create policy "own question_attempts" on public.question_attempts
  for select using (auth.uid() = user_id);

-- 3. the only write path: submit_attempt() runs as its owner, so it can still
--    insert after the grants above are revoked. It writes user_id = auth.uid()
--    (a payload user_id is ignored) and is not reachable by anon.
alter function public.submit_attempt(jsonb) security definer;
alter function public.submit_attempt(jsonb) set search_path = public;

revoke all on function public.submit_attempt(jsonb) from public;
revoke all on function public.submit_attempt(jsonb) from anon;
grant execute on function public.submit_attempt(jsonb) to authenticated;
