-- LOCAL TEST ONLY — runs on the scratch database built by
-- scripts/test-paper-rank.sh. Seeds students and asserts the rank contract,
-- including the RLS lockdown on mock_attempts.
\set ON_ERROR_STOP on

-- ── fixtures ───────────────────────────────────────────────────────────
create table if not exists t_users as
  select gen_random_uuid() as id, g as rn from generate_series(1, 30) g;

insert into auth.users (id) select id from t_users on conflict do nothing;

create or replace function pg_temp.seed(
  uid uuid, paper text, marks numeric,
  typ text default 'full', scored text default 'server', client text default null
) returns void language sql as $$
  insert into public.mock_attempts
    (user_id, paper_id, paper_name, subject, attempt_type, client_attempt_id,
     submitted_at, duration_seconds, answers, summary, status)
  values (uid, paper, paper, 'Economics', typ, coalesce(client, gen_random_uuid()::text),
          now(), 3600, '{}'::jsonb,
          jsonb_build_object('marks', marks, 'scoredBy', scored), 'submitted');
$$;

-- paper with 0 students: nothing seeded
-- paper with 19 students: distinct scores 10…190
select pg_temp.seed(u.id, 'p-19', u.rn * 10) from t_users u where u.rn <= 19;

-- paper with 20 students: 10…90 (9), 100 ×3 (tie), 110…180 (8)
select pg_temp.seed(u.id, 'p-20', u.rn * 10) from t_users u where u.rn between 1 and 9;
select pg_temp.seed(u.id, 'p-20', 100) from t_users u where u.rn between 10 and 12;
select pg_temp.seed(u.id, 'p-20', (u.rn - 12) * 10 + 100) from t_users u where u.rn between 13 and 20;

-- rows that must NOT count towards p-20
select pg_temp.seed((select id from t_users where rn = 21), 'p-20', 200, 'retry');          -- retry
select pg_temp.seed((select id from t_users where rn = 22), 'p-20', 200, 'full', 'server', 'local-abc'); -- imported
select pg_temp.seed((select id from t_users where rn = 23), 'p-20', 200, 'full', 'client');  -- client-scored

-- ── assertions ─────────────────────────────────────────────────────────
do $$
declare
  r jsonb;
  tied jsonb;
  above jsonb;
  outsider jsonb;
  uid_tied uuid := (select id from t_users where rn = 10);
  uid_above uuid := (select id from t_users where rn = 13);
  uid_out uuid := (select id from t_users where rn = 25);
  uid_me uuid := (select id from t_users where rn = 1);
begin
  -- 0 students ------------------------------------------------------
  r := public.paper_rank('p-0');
  if (r->>'total')::int <> 0 then raise exception 'FAIL 0: total %', r->>'total'; end if;
  if (r->>'needed')::int <> 20 then raise exception 'FAIL 0: needed %', r->>'needed'; end if;
  if (r->>'eligible')::boolean then raise exception 'FAIL 0: eligible'; end if;
  if jsonb_array_length(r->'scores') <> 0 then raise exception 'FAIL 0: leaked scores'; end if;
  if r->'rank' <> 'null'::jsonb then raise exception 'FAIL 0: rank should be null'; end if;
  raise notice 'PASS 0 students → needed 20, no rank, no list';

  -- 19 students -----------------------------------------------------
  perform set_config('request.jwt.claim.sub', uid_me::text, true);
  r := public.paper_rank('p-19');
  if (r->>'total')::int <> 19 then raise exception 'FAIL 19: total %', r->>'total'; end if;
  if (r->>'needed')::int <> 1 then raise exception 'FAIL 19: needed %', r->>'needed'; end if;
  if r->>'eligible' = 'true' then raise exception 'FAIL 19: eligible'; end if;
  if r->'rank' <> 'null'::jsonb or r->'percentile' <> 'null'::jsonb then raise exception 'FAIL 19: rank/percentile leaked'; end if;
  if jsonb_array_length(r->'scores') <> 0 then raise exception 'FAIL 19: leaked score list'; end if;
  raise notice 'PASS 19 students → needed 1, rank null, list hidden';

  -- 20 students, tied caller ----------------------------------------
  perform set_config('request.jwt.claim.sub', uid_tied::text, true);
  tied := public.paper_rank('p-20');
  if (tied->>'total')::int <> 20 then raise exception 'FAIL 20: total % (retry/import/client rows leaked in)', tied->>'total'; end if;
  if tied->>'eligible' <> 'true' then raise exception 'FAIL 20: not eligible'; end if;
  if (tied->>'rank')::int <> 9 then raise exception 'FAIL tie: rank % (expected 9 — 8 students above)', tied->>'rank'; end if;
  if (tied->>'percentile')::numeric <> 47.4 then raise exception 'FAIL tie: percentile %', tied->>'percentile'; end if;
  if (tied->>'my_score')::numeric <> 100 then raise exception 'FAIL tie: my_score %', tied->>'my_score'; end if;
  if jsonb_array_length(tied->'scores') <> 20 then raise exception 'FAIL 20: list length %', jsonb_array_length(tied->'scores'); end if;
  raise notice 'PASS 20 students → rank 9, percentile 47.4, 20 anonymous scores';

  -- the other two tied students share rank + percentile --------------
  perform set_config('request.jwt.claim.sub', (select id from t_users where rn = 11)::text, true);
  r := public.paper_rank('p-20');
  if (r->>'rank') <> (tied->>'rank') or (r->>'percentile') <> (tied->>'percentile') then
    raise exception 'FAIL ties: second tied student got rank % / %', r->>'rank', r->>'percentile';
  end if;

  -- the student immediately above the tie ---------------------------
  perform set_config('request.jwt.claim.sub', uid_above::text, true);
  above := public.paper_rank('p-20');
  if (above->>'rank')::int <> 8 then raise exception 'FAIL above-tie: rank % (expected 8)', above->>'rank'; end if;
  if (above->>'percentile')::numeric <> 63.2 then raise exception 'FAIL above-tie: percentile % (12 of 19 below)', above->>'percentile'; end if;

  -- top scorer ------------------------------------------------------
  perform set_config('request.jwt.claim.sub', (select id from t_users where rn = 20)::text, true);
  r := public.paper_rank('p-20');
  if (r->>'rank')::int <> 1 or (r->>'percentile')::numeric <> 100.0 then
    raise exception 'FAIL top: rank % percentile %', r->>'rank', r->>'percentile';
  end if;

  -- a student with no attempt on this paper -------------------------
  perform set_config('request.jwt.claim.sub', uid_out::text, true);
  outsider := public.paper_rank('p-20');
  if outsider->'rank' <> 'null'::jsonb then raise exception 'FAIL no-attempt: rank leaked'; end if;
  if outsider->'percentile' <> 'null'::jsonb then raise exception 'FAIL no-attempt: percentile leaked'; end if;
  if outsider->'my_score' <> 'null'::jsonb then raise exception 'FAIL no-attempt: my_score leaked'; end if;

  -- nothing identifying in the payload ------------------------------
  if (tied ? 'user_id') or (tied ? 'email') or (tied ? 'name') then
    raise exception 'FAIL privacy: identifying keys in payload';
  end if;
  raise notice 'PASS ties, top score, no-attempt and privacy';
end $$;

-- ── RLS lockdown: a student must not write attempts directly ───────────
select set_config('test.uid', (select id from t_users where rn = 1)::text, false);
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', current_setting('test.uid'), true);

do $$
begin
  insert into public.mock_attempts (user_id, paper_id, duration_seconds)
  values (auth.uid(), 'p-direct', 3600);
  raise exception 'FAIL rls: direct INSERT on mock_attempts was allowed';
exception
  when insufficient_privilege then
    raise notice 'PASS rls: direct INSERT rejected (insufficient_privilege)';
end $$;

do $$
begin
  update public.mock_attempts set summary = '{"marks":250}'::jsonb where user_id = auth.uid();
  raise exception 'FAIL rls: direct UPDATE on mock_attempts was allowed';
exception
  when insufficient_privilege then
    raise notice 'PASS rls: direct UPDATE rejected';
end $$;

do $$
begin
  delete from public.mock_attempts where user_id = auth.uid();
  raise exception 'FAIL rls: direct DELETE on mock_attempts was allowed';
exception
  when insufficient_privilege then
    raise notice 'PASS rls: direct DELETE rejected';
end $$;

-- reads still work, own rows only
do $$
declare n int;
begin
  select count(*) into n from public.mock_attempts;
  if n = 0 then raise exception 'FAIL rls: own rows not readable'; end if;
  select count(*) into n from public.mock_attempts where user_id <> auth.uid();
  if n <> 0 then raise exception 'FAIL rls: other students rows visible (%)', n; end if;
  raise notice 'PASS rls: own rows readable, other rows hidden';
end $$;
commit;

-- ── the RPC still writes (server scoring path) ────────────────────────
-- local stub of the live papers table (the app reads it; migrations don't create it)
create table if not exists public.mock_tests (
  num integer primary key, name text, subject text,
  total_questions integer, duration_min integer, questions jsonb
);

insert into public.mock_tests (num, name, subject, total_questions, duration_min, questions)
values (901, 'Rank test paper', 'Economics', 2, 60,
        '[{"num":1,"question":"Q1","options":["a","b","c","d"],"answer_index":1},
          {"num":2,"question":"Q2","options":["a","b","c","d"],"answer_index":0}]'::jsonb)
on conflict (num) do nothing;

select set_config('test.uid', (select id from t_users where rn = 2)::text, false);
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', current_setting('test.uid'), true);

do $$
declare res jsonb;
begin
  res := public.submit_attempt(jsonb_build_object(
    'client_attempt_id', 'rpc-test-1',
    'paper_id', 'mock-901',
    'attempt_type', 'full',
    'answers', '{"1":"B","2":"A"}'::jsonb,
    'duration_seconds', 600
  ));
  if (res->>'already_saved')::boolean then raise exception 'FAIL rpc: first call reported already_saved'; end if;
  if (res->'summary'->>'marks')::numeric <> 10 then raise exception 'FAIL rpc: marks % (expected 10)', res->'summary'->>'marks'; end if;
  if res->'summary'->>'scoredBy' <> 'server' then raise exception 'FAIL rpc: not marked server-scored'; end if;
  raise notice 'PASS rpc: submit_attempt still writes and scores on the server';

  -- idempotent
  res := public.submit_attempt(jsonb_build_object(
    'client_attempt_id', 'rpc-test-1',
    'paper_id', 'mock-901',
    'attempt_type', 'full',
    'answers', '{"1":"B","2":"A"}'::jsonb,
    'duration_seconds', 600
  ));
  if not (res->>'already_saved')::boolean then raise exception 'FAIL rpc: duplicate not detected'; end if;
  raise notice 'PASS rpc: duplicate submit is a no-op';
end $$;
commit;

select 'ALL PAPER-RANK TESTS PASSED' as result;
