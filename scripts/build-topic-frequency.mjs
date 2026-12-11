/* Build src/data/pyqTopicFrequency.json from the live pyq_papers table.
 *
 * "How often a topic appears in past papers" is derived data: it only changes
 * when new papers are imported, so it is computed once at build time instead of
 * shipping 147 papers (with passages) to the browser on every Analysis load.
 *
 *   SUPABASE_ACCESS_TOKEN=… node scripts/build-topic-frequency.mjs
 *
 * Read-only: two aggregate SELECTs, no writes.
 */
import fs from 'node:fs'
import path from 'node:path'

const REF = 'ymrymcottiipiuiqmnvt'
const TOKEN = process.env.SUPABASE_ACCESS_TOKEN
const OUT = path.join(process.cwd(), 'src/data/pyqTopicFrequency.json')

if (!TOKEN) {
  console.error('SUPABASE_ACCESS_TOKEN is required')
  process.exit(1)
}

async function sql(query) {
  const res = await fetch(`https://api.supabase.com/v1/projects/${REF}/database/query`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  })
  if (!res.ok) throw new Error(`${res.status}: ${(await res.text()).slice(0, 400)}`)
  return res.json()
}

const totals = await sql(`
  select p.subject,
         count(distinct p.id) as papers,
         sum(jsonb_array_length(p.questions)) as questions
  from public.pyq_papers p
  group by p.subject
  order by p.subject
`)

const perTopic = await sql(`
  select p.subject,
         q.value ->> 'topic' as topic,
         count(*) as questions,
         count(distinct p.id) as papers
  from public.pyq_papers p, jsonb_array_elements(p.questions) q
  where q.value ? 'topic' and nullif(btrim(q.value ->> 'topic'), '') is not null
  group by p.subject, q.value ->> 'topic'
  order by p.subject, questions desc
`)

const subjects = {}
for (const row of totals) {
  subjects[row.subject] = { papers: Number(row.papers), questions: Number(row.questions), topics: {} }
}
for (const row of perTopic) {
  const s = subjects[row.subject]
  if (!s) continue
  s.topics[row.topic] = { papers: Number(row.papers), questions: Number(row.questions) }
}

const payload = {
  generatedAt: new Date().toISOString(),
  source: 'public.pyq_papers',
  subjects,
}

fs.writeFileSync(OUT, JSON.stringify(payload, null, 1) + '\n')

const summary = Object.entries(subjects)
  .map(([s, v]) => `${s}: ${v.papers} papers, ${Object.keys(v.topics).length} topics`)
  .join('\n  ')
console.log(`wrote ${path.relative(process.cwd(), OUT)}\n  ${summary}`)
