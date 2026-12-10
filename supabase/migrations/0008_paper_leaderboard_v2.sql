-- ═══════════════════════════════════════════════════════════════
-- CUET Pro — anonymous paper leaderboard, v2
--
-- 0002 keyed the leaderboard on `paper_id uuid`, so mocks ("mock-1") could
-- never appear. This replaces it with a text key and filters by attempt_type:
-- by default only each student's FIRST `full` attempt counts — retries and
-- quizzes never skew the rank, but they stay visible to their owner.
--
-- Still anonymous: counts + scores only, never names or user_ids.
-- SECURITY DEFINER so it can aggregate other students' rows under RLS, with a
-- pinned search_path; execute is granted to authenticated only.
-- ═══════════════════════════════════════════════════════════════

-- the uuid-keyed version from 0002 (if it was ever applied) must not linger
drop function if exists public.paper_leaderboard(uuid);

create or replace function public.paper_leaderboard(
  p_paper_id text,
  p_type text default 'full'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_type   text := coalesce(nullif(btrim(p_type), ''), 'full');
  total    int;
  my_score numeric;
  my_rank  int := 1;
  scores   jsonb;
begin
  if p_paper_id is null or btrim(p_paper_id) = '' then
    raise exception 'paper_leaderboard: paper_id is required' using errcode = '22023';
  end if;
  if v_type not in ('full', 'retry', 'quiz') then
    raise exception 'paper_leaderboard: bad attempt_type %', v_type using errcode = '22023';
  end if;

  -- students who have a submitted attempt of this type (first attempt each)
  select count(*) into total
  from (
    select distinct on (user_id) user_id
    from public.mock_attempts
    where paper_id = p_paper_id
      and status = 'submitted'
      and attempt_type = v_type
    order by user_id, submitted_at asc
  ) t;

  -- the calling student's first-attempt score for the same paper + type
  select coalesce((summary->>'marks')::numeric, 0) into my_score
  from public.mock_attempts
  where paper_id = p_paper_id
    and status = 'submitted'
    and attempt_type = v_type
    and user_id = auth.uid()
  order by submitted_at asc
  limit 1;

  -- sorted first-attempt scores (desc) for the whole paper
  select coalesce(jsonb_agg(score order by score desc), '[]'::jsonb) into scores
  from (
    select distinct on (user_id) coalesce((summary->>'marks')::numeric, 0) as score
    from public.mock_attempts
    where paper_id = p_paper_id
      and status = 'submitted'
      and attempt_type = v_type
    order by user_id, submitted_at asc
  ) s;

  if my_score is null then
    -- the caller has not attempted this paper (or not with this type)
    return jsonb_build_object('total', total, 'rank', null, 'my_score', null, 'scores', scores);
  end if;

  -- 1-based rank, ties share the same rank
  select count(*) + 1 into my_rank
  from jsonb_array_elements(coalesce(scores, '[]'::jsonb)) x
  where x.value::numeric > my_score;

  return jsonb_build_object(
    'total', total,
    'rank', my_rank,
    'my_score', my_score,
    'scores', scores
  );
end;
$$;

revoke all on function public.paper_leaderboard(text, text) from public;
revoke all on function public.paper_leaderboard(text, text) from anon;
grant execute on function public.paper_leaderboard(text, text) to authenticated;
