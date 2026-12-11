/* Tests for the Today's plan ranking.
 *   node scripts/test-today-plan.mjs   (also: npm run test:analysis)
 * Plain node, no test framework, no network.
 */
import {
  istDayKey, coverageOf, planReason, rankTopics,
  readPlanSnapshot, writePlanSnapshot, isPlanStale,
  MIN_TOPIC_ATTEMPTS, MARKS_PER_QUESTION, PLAN_SIZE,
} from '../src/lib/todayPlan.js'

let pass = 0
const fails = []
function check(name, cond, detail = '') {
  if (cond) { pass++; return }
  fails.push(`${name}${detail ? ' — ' + detail : ''}`)
}
const near = (a, b, eps = 0.001) => Math.abs(a - b) < eps

/* ── fixtures ─────────────────────────────────────────────────────────── */
const frequency = {
  subjects: {
    Economics: {
      papers: 48, questions: 2397,
      topics: {
        'Money & Banking': { papers: 44, questions: 205 },
        'National Income': { papers: 44, questions: 286 },
        'Poverty': { papers: 10, questions: 40 },
        'Perfect Competition': { papers: 24, questions: 120 },
        'Rural Development': { papers: 24, questions: 120 },
      },
    },
    History: { papers: 3, questions: 150, topics: { 'Rebels and the Raj': { papers: 2, questions: 12 } } },
  },
}

const stats = [
  { subject: 'Economics', topic: 'Money & Banking', attempted: 30, correct: 12 },       // 40%, 44/48
  { subject: 'Economics', topic: 'National Income', attempted: 20, correct: 18 },       // 90%
  { subject: 'Economics', topic: 'Poverty', attempted: 16, correct: 0 },                // 0%, 10/48
  { subject: 'History', topic: 'Rebels and the Raj', attempted: 15, correct: 5 },       // 33%, 2/3
  { subject: 'Economics', topic: 'Under 15', attempted: 9, correct: 4 },                // pending
  { subject: 'Accountancy', topic: 'Journal & ledger', attempted: 20, correct: 10 },    // no papers
]

/* ── 1. constants ─────────────────────────────────────────────────────── */
check('MIN_TOPIC_ATTEMPTS is 15', MIN_TOPIC_ATTEMPTS === 15)
check('marks per question is 5', MARKS_PER_QUESTION === 5)
check('plan size is 3', PLAN_SIZE === 3)

/* ── 2. IST day key ───────────────────────────────────────────────────── */
check('18:29Z is still the 10th in IST', istDayKey(new Date('2026-12-10T18:29:59Z')) === '2026-12-10', istDayKey(new Date('2026-12-10T18:29:59Z')))
check('18:30Z rolls to the 11th in IST', istDayKey(new Date('2026-12-10T18:30:00Z')) === '2026-12-11', istDayKey(new Date('2026-12-10T18:30:00Z')))
check('midnight UTC is 05:30 IST, same day', istDayKey(new Date('2026-12-10T00:00:00Z')) === '2026-12-10')
check('year boundary in IST', istDayKey(new Date('2026-12-31T19:00:00Z')) === '2027-01-01', istDayKey(new Date('2026-12-31T19:00:00Z')))

/* ── 3. coverage ──────────────────────────────────────────────────────── */
const cov = coverageOf(frequency, 'Economics', 'Money & Banking')
check('coverage papers', cov.papers === 44 && cov.total === 48)
check('coverage share', near(cov.share, 44 / 48))
check('unknown topic → null', coverageOf(frequency, 'Economics', 'Nope') === null)
check('subject without papers → null', coverageOf(frequency, 'Accountancy', 'Journal & ledger') === null)

/* ── 4. ranking ───────────────────────────────────────────────────────── */
const r = rankTopics({ stats, mistakes: [], frequency })
check('plan has three items', r.items.length === 3, String(r.items.length))
check('highest marks at stake first', r.items[0].topic === 'Money & Banking', r.items.map(i => i.topic).join(' > '))
check('second is the 2/3-paper topic', r.items[1].topic === 'Rebels and the Raj', r.items[1]?.topic)
check('third is Poverty', r.items[2].topic === 'Poverty', r.items[2]?.topic)
check('marks at stake = coverage × gap × 5', near(r.items[0].marksAtStake, (44 / 48) * 0.6 * 5), String(r.items[0].marksAtStake))
check('strong topic sinks (90% accuracy)', !r.items.some(i => i.topic === 'National Income'))
check('topic under 15 attempts is not ranked', !r.items.some(i => i.topic === 'Under 15'))
check('topic under 15 is offered as a suggestion', r.suggestion.rows.some(x => x.topic === 'Under 15' && x.need === 6), JSON.stringify(r.suggestion.rows))
check('subject without past papers is excluded, not ranked', !r.items.some(i => i.subject === 'Accountancy'))
check('exclusion says why', r.excluded.some(e => e.topic === 'Journal & ledger' && e.why === 'no-past-papers'))
check('eligible count counts every qualifier', r.eligibleCount === 4, String(r.eligibleCount))

/* ── 5. unresolved mistakes break ties, accuracy breaks the next tie ───── */
const tieStats = [
  { subject: 'Economics', topic: 'Perfect Competition', attempted: 20, correct: 10 },  // 50%, 24/48
  { subject: 'Economics', topic: 'Rural Development', attempted: 20, correct: 10 },    // same numbers
]
const tie = rankTopics({
  stats: tieStats, frequency,
  mistakes: [{ subject: 'Economics', topic: 'Rural Development' }, { subject: 'Economics', topic: 'Rural Development' }],
})
check('tie broken by unresolved mistakes', tie.items[0].topic === 'Rural Development', tie.items.map(i => `${i.topic}:${i.unresolved}`).join(', '))
check('unresolved count is real', tie.items[0].unresolved === 2, String(tie.items[0].unresolved))

const accStats = [
  { subject: 'Economics', topic: 'Perfect Competition', attempted: 20, correct: 12 },  // 60%
  { subject: 'Economics', topic: 'Rural Development', attempted: 20, correct: 10 },    // 50%
]
const accTie = rankTopics({ stats: accStats, frequency, mistakes: [] })
check('lower accuracy wins when mistakes tie', accTie.items[0].topic === 'Rural Development', accTie.items[0].topic)
check('higher accuracy still has lower stake', accTie.items[0].marksAtStake > accTie.items[1].marksAtStake)

/* ── 6. reason line carries the real numbers ──────────────────────────── */
const reason = planReason(r.items[0])
check('reason names paper coverage', reason.includes('44/48 Economics papers'), reason)
check('reason names accuracy and counts', reason.includes('40% right (12/30)'), reason)
check('reason names marks at stake', /≈2\.7 marks at stake per paper/.test(reason), reason)
check('reason omits zero mistakes', !reason.includes('unresolved'), reason)
const reason2 = planReason({ ...r.items[0], unresolved: 3 })
check('reason includes unresolved mistakes when present', reason2.includes('3 unresolved mistakes'), reason2)

/* ── 7. low data → no invented ranking ────────────────────────────────── */
const low = rankTopics({
  stats: [{ subject: 'Economics', topic: 'Poverty', attempted: 4, correct: 1 }],
  mistakes: [], frequency,
})
check('low data produces no plan', low.ready === false && low.items.length === 0)
check('low data suggests what to attempt', low.suggestion.rows[0]?.topic === 'Poverty' && low.suggestion.rows[0].attempted === 4)
check('low data suggestion says how many are needed', low.suggestion.rows[0].need === 11, String(low.suggestion.rows[0]?.need))
const empty = rankTopics({ stats: [], mistakes: [], frequency })
check('no attempts at all → firstMock', empty.ready === false && empty.suggestion.firstMock === true)

/* ── 8. deterministic ─────────────────────────────────────────────────── */
const a = rankTopics({ stats, mistakes: [], frequency }).items.map(i => i.key).join(',')
const b = rankTopics({ stats: [...stats].reverse(), mistakes: [], frequency }).items.map(i => i.key).join(',')
check('same input, any order → same plan', a === b, `${a} vs ${b}`)

/* ── 9. one-day snapshot ──────────────────────────────────────────────── */
function fakeStorage() {
  const m = new Map()
  return {
    getItem: k => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    _map: m,
  }
}
const store = fakeStorage()
const day = '2026-12-10'
check('no snapshot before writing', readPlanSnapshot('u1', day, store) === null)
writePlanSnapshot('u1', day, r.items, store)
const back = readPlanSnapshot('u1', day, store)
check('same day returns the stored plan', back?.length === 3 && back[0].topic === 'Money & Banking')
check('next IST day has no plan', readPlanSnapshot('u1', '2026-12-11', store) === null)
check('other user has no plan', readPlanSnapshot('u2', day, store) === null)

/* stored plan survives new attempts (data changed, topics still exist) */
const laterStats = stats.map(s => (s.topic === 'Poverty' ? { ...s, attempted: 40, correct: 30 } : s))
check('plan is not stale when topics still exist', isPlanStale(back, laterStats) === false)
check('plan is stale when a topic disappears', isPlanStale(back, laterStats.filter(s => s.topic !== 'Poverty')) === true)

/* storage that throws must never break the page */
const broken = { getItem() { throw new Error('blocked') }, setItem() { throw new Error('blocked') } }
check('read tolerates blocked storage', readPlanSnapshot('u1', day, broken) === null)
let threw = false
try { writePlanSnapshot('u1', day, r.items, broken) } catch { threw = true }
check('write tolerates blocked storage', threw === false)

/* ── report ───────────────────────────────────────────────────────────── */
if (fails.length) {
  console.error(`\n${fails.length} FAILED, ${pass} passed`)
  fails.forEach(f => console.error('  ✗ ' + f))
  process.exit(1)
}
console.log(`✓ ${pass} assertions passed (today's plan)`)
