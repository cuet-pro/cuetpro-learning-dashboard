-- CUET Pro — read-only coverage audit (topic / difficulty / explanation)
-- Safe: SELECT only. Run in the Supabase SQL editor if the anon audit script
-- cannot be run, or to double-check its numbers.
--
-- pyq_papers / mock_tests store questions as a jsonb array; quiz_questions has
-- one row per question.

-- ─────────────────────────────────────────────────────────────
-- 1. Per paper: how many questions are missing each field
-- ─────────────────────────────────────────────────────────────
select
  'pyq_papers' as table_name,
  subject,
  name,
  coalesce(total_questions, jsonb_array_length(questions)) as questions,
  count(*) filter (where q ->> 'topic' is null or btrim(q ->> 'topic') = '')       as missing_topic,
  count(*) filter (where q ->> 'difficulty' is null or btrim(q ->> 'difficulty') = '') as missing_difficulty,
  count(*) filter (where q ->> 'explanation' is null or btrim(q ->> 'explanation') = '') as missing_explanation
from pyq_papers, jsonb_array_elements(questions) as q
group by subject, name, total_questions, questions
order by subject, name;

select
  'mock_tests' as table_name,
  subject,
  name,
  coalesce(total_questions, jsonb_array_length(questions)) as questions,
  count(*) filter (where q ->> 'topic' is null or btrim(q ->> 'topic') = '')       as missing_topic,
  count(*) filter (where q ->> 'difficulty' is null or btrim(q ->> 'difficulty') = '') as missing_difficulty,
  count(*) filter (where q ->> 'explanation' is null or btrim(q ->> 'explanation') = '') as missing_explanation
from mock_tests, jsonb_array_elements(questions) as q
group by subject, name, total_questions, questions
order by subject, name;

-- ─────────────────────────────────────────────────────────────
-- 2. Per subject totals (all three tables)
-- ─────────────────────────────────────────────────────────────
with pyq as (
  select subject, count(*) n,
         count(*) filter (where q ->> 'topic' is null or btrim(q ->> 'topic') = '') as no_topic,
         count(*) filter (where q ->> 'difficulty' is null or btrim(q ->> 'difficulty') = '') as no_difficulty,
         count(*) filter (where q ->> 'explanation' is null or btrim(q ->> 'explanation') = '') as no_explanation
  from pyq_papers, jsonb_array_elements(questions) as q group by subject
), mocks as (
  select subject, count(*) n,
         count(*) filter (where q ->> 'topic' is null or btrim(q ->> 'topic') = '') as no_topic,
         count(*) filter (where q ->> 'difficulty' is null or btrim(q ->> 'difficulty') = '') as no_difficulty,
         count(*) filter (where q ->> 'explanation' is null or btrim(q ->> 'explanation') = '') as no_explanation
  from mock_tests, jsonb_array_elements(questions) as q group by subject
), quiz as (
  select s.name as subject, count(*) n,
         count(*) filter (where qq.topic is null or btrim(qq.topic) = '') as no_topic,
         count(*) filter (where qq.difficulty is null or btrim(qq.difficulty) = '') as no_difficulty,
         count(*) filter (where qq.explanation is null or btrim(qq.explanation) = '') as no_explanation
  from quiz_questions qq join subjects s on s.id = qq.subject_id group by s.name
)
select * from (
  select 'pyq_papers' t, * from pyq
  union all select 'mock_tests', * from mocks
  union all select 'quiz_questions', * from quiz
) x
order by subject, t;

-- ─────────────────────────────────────────────────────────────
-- 3. Distinct topic strings per subject (input for the canonical list)
-- ─────────────────────────────────────────────────────────────
select subject, topic, count(*) as questions, 'pyq_papers' as src
from (
  select subject, btrim(q ->> 'topic') as topic from pyq_papers, jsonb_array_elements(questions) q
  union all
  select subject, btrim(q ->> 'topic') from mock_tests, jsonb_array_elements(questions) q
  union all
  select s.name, btrim(qq.topic) from quiz_questions qq join subjects s on s.id = qq.subject_id
) t
where topic is not null and topic <> ''
group by subject, topic
order by subject, questions desc;

-- ─────────────────────────────────────────────────────────────
-- 4. Topic variants that differ only by case / punctuation
--    (candidates for merging before tagging)
-- ─────────────────────────────────────────────────────────────
select subject,
       regexp_replace(lower(topic), '[^a-z0-9]+', ' ', 'g') as norm,
       array_agg(distinct topic) as variants,
       count(*) as questions
from (
  select subject, btrim(q ->> 'topic') as topic from pyq_papers, jsonb_array_elements(questions) q
  union all
  select subject, btrim(q ->> 'topic') from mock_tests, jsonb_array_elements(questions) q
  union all
  select s.name, btrim(qq.topic) from quiz_questions qq join subjects s on s.id = qq.subject_id
) t
where topic is not null and topic <> ''
group by subject, norm
having count(distinct topic) > 1
order by subject, questions desc;
