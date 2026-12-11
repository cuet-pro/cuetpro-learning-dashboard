/* ── DU reach ───────────────────────────────────────────────────────────
   "How do my mock marks compare with the cutoff for my programme?"

   Rules this module obeys:
     • eligibility is parsed by the Explorer's own engine (scoreEngine), fed the
       `combinations` text that course_requirements.json actually stores
     • the merit ceiling comes from the combination (250 × counted subjects) —
       never a fixed 1000; a 3-subject programme (Physics) is out of 750
     • no cutoff is invented: no category → no number; a published cutoff that
       does not fit the merit scale is reported as such, not compared
     • everything is an estimate against last year's published cutoff

   The data is passed in (requirements / offerings / marks) so the module is
   pure and testable in node.
*/
import { getScoreBreakdown, findEligibility, parseCombinationRule, subjectToTokens } from '../explorer/lib/scoreEngine.js'
import { languages } from '../explorer/lib/constants.js'

export const MARKS_PER_SUBJECT = 250
const LANG_SET = new Set(languages.map(l => l.toLowerCase().trim()))

const norm = s => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim()

/* course_requirements.json stores { course, combinations[] } while the engine
   reads `eligibility` — map it here instead of editing either file */
export function toRequirementEntries(courseRequirements = []) {
  return courseRequirements.map(e => ({
    course: e.course,
    eligibility: (e.combinations || []).join(' OR '),
  }))
}

export function requirementTextFor(programName, courseRequirements) {
  return findEligibility(programName, toRequirementEntries(courseRequirements))
}

const titleCase = s => s.split(' ').map(w => (w ? w[0].toUpperCase() + w.slice(1) : w)).join(' ')

/* Required subjects the student has no full mock for.
   A programme can offer several combinations: if ANY of them is satisfiable the
   student is not missing anything, so we only report gaps when every
   combination falls short — and then the closest one's gaps. */
export function missingRequired(eligibilityText, subjects = []) {
  if (!eligibilityText) return []
  const have = new Set()
  for (const s of subjects) {
    for (const t of subjectToTokens(s)) have.add(t)
    have.add(norm(s))
  }
  let closest = null
  for (const combText of norm(eligibilityText).split(/\bor\b/g).map(c => c.trim()).filter(Boolean)) {
    const rule = parseCombinationRule(combText)
    const gaps = rule.compulsorySlots
      .filter(slot => !slot.some(t => have.has(t)))
      .map(slot => slot.map(titleCase).join(' / '))
    if (gaps.length === 0) return []
    if (!closest || gaps.length < closest.length) closest = gaps
  }
  return closest || []
}

/* merit for one programme from { subject: marks/250 } */
export function meritFor({ programName, marks = {}, courseRequirements = [] }) {
  const eligibilityText = requirementTextFor(programName, courseRequirements)
  if (!eligibilityText) {
    return { hasRule: false, eligible: null, merit: null, max: null, counted: [], missing: [], subjectScores: {} }
  }

  const subjects = Object.keys(marks)
  const missing = missingRequired(eligibilityText, subjects)
  const entries = subjects.map(s => ({ subject: s, marks: Number(marks[s]) }))
  const res = getScoreBreakdown(entries, programName, toRequirementEntries(courseRequirements))

  if (!res) {
    return { hasRule: true, eligible: false, merit: null, max: null, counted: [], missing, subjectScores: {} }
  }

  /* the engine's total tells us which subjects actually counted: a science
     combination lists the language in subjectScores but not in rawTotal */
  const allKeys = Object.keys(res.subjectScores || {})
  const nonLang = allKeys.filter(k => !LANG_SET.has(norm(k)))
  const sumOf = keys => keys.reduce((s, k) => s + (Number(res.subjectScores[k]) || 0), 0)
  const counted = (nonLang.length && sumOf(nonLang) === res.rawTotal) ? nonLang : allKeys

  const eligible = res.isEligible !== false && missing.length === 0

  /* token → the student's own subject label, for display */
  const labelOf = {}
  for (const s of subjects) for (const t of subjectToTokens(s)) labelOf[t] = s

  return {
    hasRule: true,
    eligible,
    merit: eligible ? res.rawTotal : null,
    max: eligible ? counted.length * MARKS_PER_SUBJECT : null,
    counted: eligible ? counted : [],
    countedLabels: eligible ? counted.map(t => labelOf[t] || titleCase(t)) : [],
    missing,
    subjectScores: res.subjectScores || {},
  }
}

/* ── cutoffs ──────────────────────────────────────────────────────────── */
export const CATEGORY_KEYS = ['UR', 'OBC', 'SC', 'ST', 'EWS', 'PwBD', 'SIKH', 'KM', 'SGC', 'ORPHAN']

/* ORPHAN is the only category the DU data splits by gender */
export function cutoffKey(category, gender) {
  if (!category) return null
  if (category === 'ORPHAN') {
    const g = norm(gender)
    if (g === 'male' || g === 'female') return 'ORPHAN_' + g.toUpperCase()
    return null
  }
  return category
}

/* the comparison uses the highest published cutoff of the three rounds — the
   hardest bar of last year's cycle; round 1 is returned for context */
export function cutoffFor(offering, category, gender) {
  const key = cutoffKey(category, gender)
  if (!key || !offering?.cutoffs?.[key]) return { key, best: null, bestRound: null, round1: null }
  const r = offering.cutoffs[key]
  const rounds = [r.round1, r.round2, r.round3].map(v => (typeof v === 'number' ? v : null))
  let best = null, bestRound = null
  rounds.forEach((v, i) => { if (v != null && (best == null || v > best)) { best = v; bestRound = i + 1 } })
  return { key, best, bestRound, round1: rounds[0] }
}

/* compare only when the numbers are on the same scale */
export function compareToCutoff({ merit, max, cutoff }) {
  if (merit == null || max == null) return { comparable: false, why: 'no-score' }
  if (cutoff == null) return { comparable: false, why: 'no-cutoff' }
  if (cutoff > max) return { comparable: false, why: 'scale', cutoff, max }
  return { comparable: true, gap: merit - cutoff, meritPct: Math.round((merit / max) * 1000) / 10 }
}

/* ── offerings ────────────────────────────────────────────────────────── */
/* resolve the free-text dream college the same way dreamTarget() does */
export function collegeOfferings(offerings, dreamCollege) {
  const key = String(dreamCollege || '').split('(')[0].trim().toLowerCase()
  if (!key) return []
  const parts = key.split(' ').filter(w => w.length > 2)
  if (!parts.length) return []
  return offerings.filter(o => {
    const c = String(o.collegeName || o.college || '').toLowerCase()
    return c && parts.every(w => c.includes(w))
  })
}

/* programmes at that college that we can actually score (rule + cutoff row) */
export function scoreableProgrammes(rows, courseRequirements) {
  const seen = new Set()
  const out = []
  for (const o of rows) {
    if (!o.programId || seen.has(o.programId)) continue
    const name = o.programName || o.program
    if (!name || !requirementTextFor(name, courseRequirements)) continue
    if (!o.cutoffs || !Object.keys(o.cutoffs).length) continue
    seen.add(o.programId)
    out.push({ ...o, programName: name })
  }
  return out.sort((a, b) => a.programName.localeCompare(b.programName))
}

/* latest full mock per subject, out of 250 */
export function subjectMarksFrom(attempts = []) {
  const latest = new Map()
  for (const a of attempts) {
    if (a.attempt_type !== 'full') continue
    if (!a.subject) continue
    const marks = Number(a.summary?.marks)
    if (!Number.isFinite(marks)) continue
    const at = new Date(a.submitted_at || 0).getTime()
    const prev = latest.get(a.subject)
    if (!prev || at > prev.at) latest.set(a.subject, { marks, at })
  }
  return Object.fromEntries([...latest.entries()].map(([s, v]) => [s, v.marks]))
}
