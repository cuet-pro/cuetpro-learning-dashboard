-- 0010_focus_mock_attempts.sql
-- Focus mock: a short paper assembled on the client from real mock_tests
-- questions of the student's weak topics. The server still owns the scoring —
-- the client only says which questions it was asked (max 40, all from
-- mock_tests), and the answer key travels inside each question exactly as it
-- does in mock_tests.questions.
--   * attempt_type 'focus' is allowed
--   * paper_id 'focus-*' resolves its questions from p->'questions'
-- Everything else (idempotency by client_attempt_id, per-question rows,
-- summary, RLS) is unchanged from 0007.
-- ═══════════════════════════════════════════════════════════════
-- CUET Pro — server-side scoring + save for one submitted attempt
--
-- Why an RPC: the client must never be trusted with "I got 20 correct".
-- The answer key is read here from pyq_papers / mock_tests, the marks are
-- computed here, and the user id comes from auth.uid() — never from the
-- payload.
--
-- security invoker: the INSERTs run under the caller's JWT, so the RLS
-- policies from 0006 ("own mock_attempts") apply on top of auth.uid().
--
-- Idempotent: a second call with the same (user_id, client_attempt_id)
-- returns the stored attempt instead of inserting a duplicate.
--
-- Marking is configurable per call: correct_marks (default 5) and
-- negative_marks (default -1); skipped questions always score 0.
-- ═══════════════════════════════════════════════════════════════

create or replace function public.submit_attempt(p jsonb)
returns jsonb
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_uid          uuid := auth.uid();
  v_client       text := nullif(btrim(p->>'client_attempt_id'), '');
  v_paper        text := nullif(btrim(p->>'paper_id'), '');
  v_type         text := coalesce(nullif(btrim(p->>'attempt_type'), ''), 'full');
  v_subject      text := nullif(btrim(p->>'subject'), '');
  v_paper_name   text := p->>'paper_name';
  v_answers      jsonb := coalesce(p->'answers', '{}'::jsonb);
  v_marked       jsonb := coalesce(p->'marked', '[]'::jsonb);
  v_time         jsonb := coalesce(p->'time_taken', '{}'::jsonb);
  v_started      timestamptz := coalesce(nullif(p->>'started_at', '')::timestamptz, now());
  v_submitted    timestamptz := coalesce(nullif(p->>'submitted_at', '')::timestamptz, now());
  v_duration     integer := coalesce(nullif(p->>'duration_seconds', '')::integer, 0);
  v_auto         boolean := coalesce((p->>'auto_submitted')::boolean, false);
  v_correct_mk   numeric := coalesce(nullif(p->>'correct_marks', '')::numeric, 5);
  v_negative_mk  numeric := coalesce(nullif(p->>'negative_marks', '')::numeric, -1);

  v_questions    jsonb;
  v_attempt_id   uuid;
  v_existing     public.mock_attempts%rowtype;
  v_total        integer := 0;
  v_c          integer := 0;   -- correct
  v_w          integer := 0;   -- wrong
  v_u          integer := 0;   -- skipped / unattempted
  v_marks      numeric := 0;
  v_summary    jsonb;
  q            jsonb;
  v_num        integer;
  v_sel        text;
  v_key        integer;
  v_is_correct boolean;
  v_attempted  integer;
begin
  if v_uid is null then
    raise exception 'submit_attempt: not authenticated' using errcode = '28000';
  end if;
  if v_paper is null then
    raise exception 'submit_attempt: paper_id is required' using errcode = '22023';
  end if;
  if v_type not in ('full', 'retry', 'quiz', 'focus') then
    raise exception 'submit_attempt: bad attempt_type %', v_type using errcode = '22023';
  end if;
  if v_client is null then
    v_client := gen_random_uuid()::text;  -- caller did not supply one; still unique
  end if;

  -- ── already saved? return the stored attempt, insert nothing ──
  select * into v_existing
    from public.mock_attempts
   where user_id = v_uid and client_attempt_id = v_client
   limit 1;
  if found then
    return jsonb_build_object(
      'attempt_id', v_existing.id,
      'summary', coalesce(v_existing.summary, '{}'::jsonb),
      'already_saved', true
    );
  end if;

  -- ── answer key: 'mock-<num>' → mock_tests.num, 'focus-*' → the focus paper
  --    the client assembled from real mock_tests questions, else pyq_papers.id ──
  if v_paper like 'focus-%' then
    v_questions := p->'questions';
    if v_questions is null or jsonb_typeof(v_questions) <> 'array' then
      raise exception 'submit_attempt: focus attempt needs its questions' using errcode = '22023';
    end if;
    if jsonb_array_length(v_questions) > 40 then
      raise exception 'submit_attempt: focus attempt is capped at 40 questions' using errcode = '22023';
    end if;
    v_type := 'focus';
    v_paper_name := coalesce(v_paper_name, 'Focus mock');
  elsif v_paper ~ '^mock-[0-9]+$' then
    select q.questions, coalesce(v_subject, q.subject)
      into v_questions, v_subject
      from public.mock_tests q
     where q.num = substring(v_paper from 6)::integer;
    v_paper_name := coalesce(v_paper_name, (select name from public.mock_tests where num = substring(v_paper from 6)::integer));
  else
    select q.questions, coalesce(v_subject, q.subject)
      into v_questions, v_subject
      from public.pyq_papers q
     where q.id::text = v_paper;
    v_paper_name := coalesce(v_paper_name, (select name from public.pyq_papers where id::text = v_paper));
  end if;

  if v_questions is null or jsonb_typeof(v_questions) <> 'array' then
    raise exception 'submit_attempt: unknown paper %', v_paper using errcode = '22023';
  end if;

  v_total := jsonb_array_length(v_questions);

  -- ── parent row (summary filled after the loop) ──
  insert into public.mock_attempts (
    user_id, paper_id, paper_name, subject, attempt_type, client_attempt_id,
    started_at, submitted_at, duration_seconds, answers, marked,
    auto_submitted, status
  ) values (
    v_uid, v_paper, v_paper_name, v_subject, v_type, v_client,
    v_started, v_submitted, v_duration, v_answers, v_marked,
    v_auto, 'submitted'
  )
  returning id into v_attempt_id;

  -- ── per-question rows + scoring ──
  for q in select value from jsonb_array_elements(v_questions) loop
    v_num := coalesce((q->>'num')::integer, 0);
    v_sel := upper(nullif(btrim(v_answers->>(q->>'num')), ''));

    -- key as a 0-based index; accept answer_index (int) or answer ('A'..'D')
    if q ? 'answer_index' and (q->>'answer_index') ~ '^[0-3]$' then
      v_key := (q->>'answer_index')::integer;
    elsif q ? 'answer' then
      v_key := array_position(array['A','B','C','D'], upper(btrim(q->>'answer'))) - 1;
    else
      v_key := null;
    end if;

    if v_sel is null then
      v_u := v_u + 1;
      v_is_correct := null;                       -- skipped: 0 marks, not "wrong"
    else
      v_is_correct := (v_key is not null)
                      and (array_position(array['A','B','C','D'], v_sel) - 1 = v_key);
      if v_is_correct then
        v_c := v_c + 1;
        v_marks := v_marks + v_correct_mk;
      else
        v_w := v_w + 1;
        v_marks := v_marks + v_negative_mk;
      end if;
    end if;

    insert into public.question_attempts (
      attempt_id, user_id, paper_id, question_num, selected_option, status,
      marked_for_review, time_taken_seconds, topic, difficulty, is_correct
    ) values (
      v_attempt_id, v_uid, v_paper, v_num, v_sel,
      case when v_sel is null then 'not_answered'::question_status else 'answered'::question_status end,
      exists (
        select 1 from jsonb_array_elements(v_marked) m
         where (m.value #>> '{}') ~ '^[0-9]+$'
           and (m.value #>> '{}')::integer = v_num
      ),
      coalesce(nullif(v_time->>(q->>'num'), '')::numeric, 0),
      nullif(q->>'topic', ''),
      nullif(q->>'difficulty', ''),
      v_is_correct
    )
    on conflict (attempt_id, question_num) do nothing;
  end loop;

  v_attempted := v_c + v_w;
  v_summary := jsonb_build_object(
    'c', v_c,
    'w', v_w,
    'u', v_u,
    'attempted', v_attempted,
    'total', v_total,
    'marks', v_marks,
    'totalMarks', v_total * v_correct_mk,
    'acc', case when v_attempted > 0 then round((v_c::numeric / v_attempted) * 100) else 0 end,
    'attemptRate', case when v_total > 0 then round((v_attempted::numeric / v_total) * 100) else 0 end,
    'timeTaken', v_duration,
    'scoredBy', 'server'
  );

  update public.mock_attempts
     set summary = v_summary,
         submitted_at = v_submitted,
         time_remaining_seconds = 0,   -- submitted: nothing left on the clock
         updated_at = now()
   where id = v_attempt_id;

  return jsonb_build_object(
    'attempt_id', v_attempt_id,
    'summary', v_summary,
    'already_saved', false
  );
end;
$$;

revoke all on function public.submit_attempt(jsonb) from public;
revoke all on function public.submit_attempt(jsonb) from anon;
grant execute on function public.submit_attempt(jsonb) to authenticated;

-- the 0006 check constraint only knew full / retry / quiz
alter table public.mock_attempts drop constraint if exists mock_attempts_attempt_type_check;
alter table public.mock_attempts
  add constraint mock_attempts_attempt_type_check
  check (attempt_type in ('full', 'retry', 'quiz', 'focus'));

