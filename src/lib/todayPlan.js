/* ── Today's plan ───────────────────────────────────────────────────────
   Ranks the topics worth practising today using only numbers the app can
   prove:

     accuracy            correct ÷ attempted, from question_attempts
     past-paper coverage  papers containing the topic ÷ papers in that subject
                          (built from pyq_papers by scripts/build-topic-frequency.mjs)
     unresolved mistakes  wrong answers not yet cleared in the mistake book

   marksAtStake = coverage × (1 − accuracy) × 5
     5 is the paper's own mark per question — no invented weight, no study
     hours, no ceiling. A topic that is 100% correct scores 0 and sinks.

   The plan is frozen for one IST day (see readPlanSnapshot / writePlanSnapshot)
   so an attempt submitted at 6 pm does not reshuffle today's list.
*/

export const MIN_TOPIC_ATTEMPTS = 15
export const MARKS_PER_QUESTION = 5
export const PLAN_SIZE = 3

const IST = 'Asia/Kolkata'
const keyOf = (subject, topic) => `${subject}|${topic}`

/* 'YYYY-MM-DD' in India Standard Time — the day boundary for the plan */
export function istDayKey(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: IST, year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(date)
}

/* papers containing a topic / papers in the subject, or null when the subject
   has no past papers at all (Accountancy, Business Studies today) */
export function coverageOf(frequency, subject, topic) {
  const s = frequency?.subjects?.[subject]
  if (!s || !s.papers) return null
  const t = s.topics?.[topic]
  if (!t) return null
  return { papers: t.papers, total: s.papers, questions: t.questions, share: t.papers / s.papers }
}

/* one line, real numbers only */
export function planReason(item) {
  const parts = [
    `${item.papers}/${item.papersTotal} ${item.subject} papers`,
    `${item.accuracy}% right (${item.correct}/${item.attempted})`,
  ]
  if (item.unresolved > 0) parts.push(`${item.unresolved} unresolved mistake${item.unresolved === 1 ? '' : 's'}`)
  parts.push(`≈${item.marksAtStake.toFixed(1)} marks at stake per paper`)
  return parts.join(' · ')
}

/* rank eligible topics; returns the plan, what was excluded and why, and what
   to attempt next when nothing qualifies yet */
export function rankTopics({
  stats = [], mistakes = [], frequency = null,
  minAttempts = MIN_TOPIC_ATTEMPTS, size = PLAN_SIZE,
}) {
  const mistakeCount = new Map()
  for (const m of mistakes) {
    if (!m?.topic) continue
    const k = keyOf(m.subject || '', m.topic)
    mistakeCount.set(k, (mistakeCount.get(k) || 0) + 1)
  }

  const eligible = []
  const pending = []
  const excluded = []

  for (const s of stats) {
    const attempted = Number(s.attempted) || 0
    if (!s.topic || attempted === 0) continue
    if (attempted < minAttempts) {
      pending.push({ subject: s.subject, topic: s.topic, attempted, need: minAttempts - attempted })
      continue
    }
    const cov = coverageOf(frequency, s.subject, s.topic)
    if (!cov) {
      excluded.push({ subject: s.subject, topic: s.topic, why: 'no-past-papers' })
      continue
    }
    const accuracy = Math.round((Number(s.correct) / attempted) * 100)
    eligible.push({
      key: keyOf(s.subject, s.topic),
      subject: s.subject,
      topic: s.topic,
      attempted,
      correct: Number(s.correct) || 0,
      accuracy,
      papers: cov.papers,
      papersTotal: cov.total,
      coverage: cov.share,
      unresolved: mistakeCount.get(keyOf(s.subject, s.topic)) || 0,
      marksAtStake: cov.share * (1 - accuracy / 100) * MARKS_PER_QUESTION,
    })
  }

  eligible.sort((a, b) =>
    b.marksAtStake - a.marksAtStake
    || b.unresolved - a.unresolved
    || a.accuracy - b.accuracy
    || a.topic.localeCompare(b.topic))

  const items = eligible.slice(0, size).map(it => ({ ...it, reason: planReason(it) }))

  pending.sort((a, b) => b.attempted - a.attempted || a.topic.localeCompare(b.topic))

  return {
    ready: items.length > 0,
    items,
    eligibleCount: eligible.length,
    excluded,
    suggestion: {
      rows: pending.slice(0, size),
      firstMock: stats.every(s => (Number(s.attempted) || 0) === 0),
      minAttempts,
    },
  }
}

/* ── one-day snapshot ─────────────────────────────────────────────────── */
const storageKey = uid => `cp_today_plan_${uid}`

function safeStorage(storage) {
  if (storage) return storage
  try { return typeof localStorage !== 'undefined' ? localStorage : null } catch { return null }
}

export function readPlanSnapshot(uid, dayKey, storage) {
  if (!uid) return null
  const s = safeStorage(storage)
  if (!s) return null
  try {
    const raw = JSON.parse(s.getItem(storageKey(uid)) || 'null')
    if (!raw || raw.day !== dayKey || !Array.isArray(raw.items) || raw.items.length === 0) return null
    return raw.items
  } catch { return null }
}

export function writePlanSnapshot(uid, dayKey, items, storage) {
  if (!uid) return
  const s = safeStorage(storage)
  if (!s) return
  try { s.setItem(storageKey(uid), JSON.stringify({ day: dayKey, items })) } catch { /* storage blocked */ }
}

/* a stored plan is stale when it points at a topic that no longer exists in
   the student's data (attempt history reset) — otherwise it stays for the day */
export function isPlanStale(items, stats) {
  if (!items || !items.length) return true
  const have = new Set(stats.filter(s => (Number(s.attempted) || 0) > 0).map(s => keyOf(s.subject, s.topic)))
  return items.some(it => !have.has(keyOf(it.subject, it.topic)))
}
