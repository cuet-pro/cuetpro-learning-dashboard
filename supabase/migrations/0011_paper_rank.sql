-- ═══════════════════════════════════════════════════════════════
-- CUET Pro — rank and percentile for one paper
--
-- Counts each student's FIRST qualifying attempt only:
--   • submitted, and of the requested type (full by default)
--   • scored by submit_attempt on the server (summary.scoredBy = 'server')
--   • not an imported localStorage attempt (client_attempt_id not 'local-…')
-- Retries, quizzes and imports never move anyone's rank.
--
-- The 20-student gate is enforced HERE: below it the function returns no rank,
-- no percentile and an empty score list, so a client cannot work the numbers
-- out for itself. Nothing identifying is ever returned — no names, emails or
-- user ids, only anonymous scores.
--
-- Percentile = the share of the other students on this paper that this student
-- outscored: 100 × (#strictly below) / (total − 1). Ties share both rank and
-- percentile; the top score is 100.0. This is the CUET Pro percentile, not the
-- NTA percentile.
--
-- NOT applied to production — file only.
-- ═══════════════════════════════════════════════════════════════

drop function if exists public.paper_leaderboard(text, text);
drop function if exists public.paper_leaderboard(uuid);

create or replace function public.paper_rank(
  p_paper_id text,
  p_attempt_type text default 'full'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  c_min constant integer := 20;
  v_uid    uuid := auth.uid();
  v_users  uuid[];
  v_scores numeric[];
  v_total  integer := 0;
  v_idx    integer;
  v_my     numeric;
  v_above  integer := 0;
  v_below  integer := 0;
  v_rank   integer;
  v_pct    numeric;
  v_list   numeric[];
begin
  if p_paper_id is null or btrim(p_paper_id) = '' then
    raise exception 'paper_rank: paper_id is required' using errcode = '22023';
  end if;
  if p_attempt_type not in ('full', 'retry', 'quiz') then
    raise exception 'paper_rank: bad attempt_type %', p_attempt_type using errcode = '22023';
  end if;

  -- first qualifying attempt per student
  with firsts as (
    select distinct on (m.user_id)
           m.user_id,
           coalesce((m.summary ->> 'marks')::numeric, 0) as score
      from public.mock_attempts m
     where m.paper_id = p_paper_id
       and m.status = 'submitted'
       and m.attempt_type = p_attempt_type
       and coalesce(m.summary ->> 'scoredBy', '') = 'server'
       and coalesce(m.client_attempt_id, '') not like 'local-%'
     order by m.user_id, m.submitted_at asc, m.id asc
  )
  select array_agg(user_id), array_agg(score)
    into v_users, v_scores
    from firsts;

  v_total := coalesce(array_length(v_users, 1), 0);

  -- the caller's own first attempt, if any
  if v_uid is not null and v_total > 0 then
    v_idx := array_position(v_users, v_uid);
    if v_idx is not null then
      v_my := v_scores[v_idx];
    end if;
  end if;

  -- rank + percentile only when the paper has enough students AND the caller
  -- actually has a qualifying attempt
  if v_total >= c_min and v_my is not null then
    select count(*) filter (where s > v_my),
           count(*) filter (where s < v_my)
      into v_above, v_below
      from unnest(v_scores) as s;

    v_rank := v_above + 1;                                   -- ties share a rank
    v_pct := case when v_total > 1
                  then round(100.0 * v_below / (v_total - 1), 1)
                  else 0 end;
  end if;

  -- anonymous score list: only above the gate, capped for payload size
  if v_total >= c_min then
    select array_agg(s order by s desc)
      into v_list
      from (select unnest(v_scores) as s order by 1 desc limit 1000) t;
  else
    v_list := '{}'::numeric[];
  end if;

  return jsonb_build_object(
    'eligible',   v_total >= c_min and v_my is not null,
    'total',      v_total,
    'needed',     greatest(0, c_min - v_total),
    'min_students', c_min,
    'rank',       case when v_total >= c_min then v_rank else null end,
    'percentile', case when v_total >= c_min then v_pct else null end,
    'my_score',   v_my,
    'scores',     to_jsonb(v_list)
  );
end;
$$;

revoke all on function public.paper_rank(text, text) from public;
revoke all on function public.paper_rank(text, text) from anon;
grant execute on function public.paper_rank(text, text) to authenticated;
