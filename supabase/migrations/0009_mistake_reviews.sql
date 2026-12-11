-- ═══════════════════════════════════════════════════════════════
-- CUET Pro — Mistake book review state
--
-- A wrong question enters the mistake book from question_attempts (is_correct
-- = false). It leaves the book only after the student answers it correctly
-- twice in a row: the streak resets on a wrong answer and resolves at 2.
--
-- This table stores only that review state; the question itself stays in
-- pyq_papers / mock_tests and the original attempt stays in mock_attempts.
--
-- NOT applied to production — file only.
-- ═══════════════════════════════════════════════════════════════

create table if not exists public.mistake_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  paper_id text not null,                    -- pyq_papers.id::text or 'mock-<num>'
  question_num integer not null,
  correct_streak integer not null default 0,
  attempts integer not null default 0,
  last_result boolean,
  last_reviewed_at timestamptz,
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, paper_id, question_num)
);

create index if not exists mistake_reviews_user_idx
  on public.mistake_reviews (user_id, resolved_at);

alter table public.mistake_reviews enable row level security;

drop policy if exists "own mistake_reviews" on public.mistake_reviews;
create policy "own mistake_reviews" on public.mistake_reviews
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

revoke all on public.mistake_reviews from anon;
grant select, insert, update, delete on public.mistake_reviews to authenticated;

-- ── record one retry answer; resolves the question at 2 correct in a row ──
create or replace function public.record_mistake_review(
  p_paper_id text,
  p_question_num integer,
  p_correct boolean
)
returns jsonb
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_streak integer;
  v_resolved timestamptz;
begin
  if v_uid is null then
    raise exception 'record_mistake_review: not authenticated' using errcode = '28000';
  end if;
  if p_paper_id is null or btrim(p_paper_id) = '' then
    raise exception 'record_mistake_review: paper_id is required' using errcode = '22023';
  end if;
  if p_question_num is null or p_question_num < 1 then
    raise exception 'record_mistake_review: bad question_num' using errcode = '22023';
  end if;

  insert into public.mistake_reviews as mr
    (user_id, paper_id, question_num, correct_streak, attempts, last_result, last_reviewed_at, resolved_at)
  values
    (v_uid, p_paper_id, p_question_num, case when p_correct then 1 else 0 end, 1, p_correct, now(), null)
  on conflict (user_id, paper_id, question_num) do update
    set correct_streak = case when p_correct then mr.correct_streak + 1 else 0 end,
        attempts = mr.attempts + 1,
        last_result = p_correct,
        last_reviewed_at = now(),
        updated_at = now(),
        resolved_at = case when p_correct and mr.correct_streak + 1 >= 2 then now() else null end
  returning correct_streak, resolved_at into v_streak, v_resolved;

  return jsonb_build_object(
    'correct_streak', v_streak,
    'resolved', v_resolved is not null
  );
end;
$$;

revoke all on function public.record_mistake_review(text, integer, boolean) from public;
revoke all on function public.record_mistake_review(text, integer, boolean) from anon;
grant execute on function public.record_mistake_review(text, integer, boolean) to authenticated;
