/* ── Analysis data layer ────────────────────────────────────────────────
   Every query the Analysis page needs lives here. The page renders only what
   these functions return — there is no fallback sample data anywhere.

   Sources
     mock_attempts      one row per submitted paper (full / retry / quiz)
     question_attempts  one row per question of those attempts
     mistake_reviews    retry state of the mistake book (0009, file only)
     pyq_papers / mock_tests   the paper itself, for the question-wise review

   The attempt tables are created by migrations 0006–0008 and are not applied
   to production yet, so every reader treats "table missing" as "no data" and
   only surfaces a real error (network, permission) to the UI.
*/
import { supabase } from './supabase'
import { PQ_LETTERS } from './examEngine'
import topicMap from '../data/analysisTopicMap.json'

export const MIN_TOPIC_ATTEMPTS = 15   // a topic needs this many attempted questions
export const CLEAR_STREAK = 2          // correct answers in a row that clear a mistake
const PAGE = 1000
const MAX_QUESTIONS = 6000

/* ── error classification ─────────────────────────────────────────────── */
export function isMissingTable(error) {
  if (!error) return false
  const code = String(error.code || '')
  const msg = String(error.message || '').toLowerCase()
  return code === '42P01' || code === 'PGRST205'
    || msg.includes('does not exist') || msg.includes('could not find the table')
}

export function isMissingRpc(error) {
  if (!error) return false
  const msg = String(error.message || '').toLowerCase()
  return error.code === 'PGRST202' || msg.includes('could not find the function')
}

/* ── the one loader the page calls ────────────────────────────────────── */
export async function loadAnalysis(userId) {
  if (!userId) return { attempts: [], questions: [], reviews: [], serverReviews: false, error: null }

  const attemptsReq = supabase
    .from('mock_attempts')
    .select('id, paper_id, paper_name, subject, attempt_type, submitted_at, started_at, duration_seconds, answers, summary, status')
    .eq('user_id', userId)
    .eq('status', 'submitted')
    .order('submitted_at', { ascending: true })
    .limit(200)

  const reviewsReq = supabase
    .from('mistake_reviews')
    .select('paper_id, question_num, correct_streak, attempts, resolved_at, last_reviewed_at')
    .eq('user_id', userId)
    .limit(1000)

  const [attemptsRes, reviewsRes] = await Promise.all([attemptsReq, reviewsReq])

  if (attemptsRes.error && !isMissingTable(attemptsRes.error)) {
    return { attempts: [], questions: [], reviews: [], serverReviews: false, error: attemptsRes.error }
  }
  const attempts = attemptsRes.error ? [] : (attemptsRes.data || [])
  const serverReviews = !reviewsRes.error
  const reviews = reviewsRes.error
    ? localReviews(userId)
    : (reviewsRes.data || [])

  /* question rows, paged past the PostgREST 1 000-row cap */
  const questions = []
  for (let from = 0; from < MAX_QUESTIONS; from += PAGE) {
    const { data, error } = await supabase
      .from('question_attempts')
      .select('attempt_id, paper_id, question_num, selected_option, status, time_taken_seconds, topic, difficulty, is_correct')
      .eq('user_id', userId)
      .order('id', { ascending: true })
      .range(from, from + PAGE - 1)
    if (error) {
      if (isMissingTable(error)) break
      return { attempts, questions, reviews, serverReviews, error }
    }
    questions.push(...(data || []))
    if (!data || data.length < PAGE) break
  }

  return { attempts, questions, reviews, serverReviews, error: null }
}

/* ── pure aggregations (unit-tested) ──────────────────────────────────── */

/* one subject's overview — full attempts only, retries never counted */
export function summarize(attempts, questions, subject) {
  const full = attempts.filter(a => a.attempt_type === 'full' && (!subject || a.subject === subject))
  const ids = new Set(full.map(a => a.id))
  const qs = questions.filter(q => ids.has(q.attempt_id))

  const correct = qs.filter(q => q.is_correct === true).length
  const wrong = qs.filter(q => q.is_correct === false).length
  const attempted = correct + wrong
  const totalQuestions = qs.length

  const scores = full
    .map(a => Number(a.summary?.marks))
    .filter(n => Number.isFinite(n))

  const timeSum = qs.reduce((s, q) => s + Number(q.time_taken_seconds || 0), 0)

  return {
    mocks: full.length,
    scores,
    trend: scores.slice(-3),
    latest: scores.length ? scores[scores.length - 1] : null,
    best: scores.length ? Math.max(...scores) : null,
    avg: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null,
    totalMarks: Number(full[full.length - 1]?.summary?.totalMarks) || 250,
    correct, wrong, attempted, totalQuestions,
    accuracy: attempted ? Math.round((correct / attempted) * 100) : null,
    attemptRate: totalQuestions ? Math.round((attempted / totalQuestions) * 100) : null,
    marksLost: wrong,                       // −1 per wrong answer (the exam scheme)
    avgTimePerQ: attempted ? Math.round((timeSum / attempted) * 10) / 10 : null,
  }
}

/* per-topic accuracy, only from questions the student actually answered */
export function topicStats(questions, attempts) {
  const byAttempt = new Map(attempts.map(a => [a.id, a]))
  const map = new Map()
  for (const q of questions) {
    const topic = String(q.topic || '').trim()
    if (!topic || q.is_correct == null) continue      // skipped → no signal
    const subject = byAttempt.get(q.attempt_id)?.subject || ''
    const key = subject + '|' + topic
    const row = map.get(key) || { key, topic, subject, attempted: 0, correct: 0, wrong: 0, time: 0 }
    row.attempted += 1
    row.correct += q.is_correct ? 1 : 0
    row.wrong += q.is_correct ? 0 : 1
    row.time += Number(q.time_taken_seconds || 0)
    map.set(key, row)
  }
  return [...map.values()]
    .map(r => ({
      ...r,
      accuracy: Math.round((r.correct / r.attempted) * 100),
      avgTime: Math.round((r.time / r.attempted) * 10) / 10,
    }))
    .sort((a, b) => a.accuracy - b.accuracy)
}

/* Strong / Fix now / Later — nothing is classified below the attempt floor */
export function focusBuckets(stats, min = MIN_TOPIC_ATTEMPTS) {
  const ready = stats.filter(s => s.attempted >= min)
  const pending = stats.filter(s => s.attempted < min)
    .sort((a, b) => b.attempted - a.attempted)
  return {
    strong: ready.filter(s => s.accuracy >= 75).sort((a, b) => b.accuracy - a.accuracy),
    fix: ready.filter(s => s.accuracy < 50).sort((a, b) => b.wrong - a.wrong),
    later: ready.filter(s => s.accuracy >= 50 && s.accuracy < 75).sort((a, b) => b.wrong - a.wrong),
    pending,
    readyCount: ready.length,
  }
}

/* Mistake book — wrong answers not yet cleared by 2 correct retries */
export function mistakeBook(questions, attempts, reviews = []) {
  const byAttempt = new Map(attempts.map(a => [a.id, a]))
  const reviewAt = new Map(reviews.map(r => [r.paper_id + ':' + r.question_num, r]))
  const map = new Map()
  for (const q of questions) {
    if (q.is_correct !== false) continue
    const key = q.paper_id + ':' + q.question_num
    const prev = map.get(key)
    const review = reviewAt.get(key)
    map.set(key, {
      key,
      paperId: q.paper_id,
      num: q.question_num,
      topic: q.topic || null,
      difficulty: q.difficulty || null,
      subject: byAttempt.get(q.attempt_id)?.subject || null,
      wrongCount: (prev?.wrongCount || 0) + 1,
      streak: review?.correct_streak || 0,
      resolved: !!review?.resolved_at,
    })
  }
  return [...map.values()].filter(r => !r.resolved)
    .sort((a, b) => b.wrongCount - a.wrongCount)
}

/* ── retry write: RPC first, local mirror when 0009 is not applied ────── */
function localKey(userId) { return `cp_mistake_reviews_${userId}` }

function localReviews(userId) {
  try {
    const raw = JSON.parse(localStorage.getItem(localKey(userId)) || '{}')
    return Object.entries(raw).map(([key, v]) => {
      const [paper_id, num] = key.split(':')
      return { paper_id, question_num: Number(num), correct_streak: v.streak, resolved_at: v.resolved ? v.at : null }
    })
  } catch { return [] }
}

function writeLocal(userId, paperId, num, streak, resolved) {
  try {
    const key = localKey(userId)
    const raw = JSON.parse(localStorage.getItem(key) || '{}')
    raw[paperId + ':' + num] = { streak, resolved, at: resolved ? new Date().toISOString() : null }
    localStorage.setItem(key, JSON.stringify(raw))
  } catch { /* storage blocked */ }
}

/* ── Focus mock ───────────────────────────────────────────────────────────
   A short paper built only from the student's weak topics. Every question is
   copied out of mock_tests with its own key — nothing is generated, nothing
   is re-worded. Ordered weakest-topic-first so the paper leads with what
   hurts most. */
export async function loadFocusQuestions(subject, topics, limit = 20) {
  const rank = new Map(topics.map((t, i) => [String(t).trim().toLowerCase(), i]))
  if (!subject || rank.size === 0) return { questions: [], error: null, pool: 0 }
  const { data, error } = await supabase
    .from('mock_tests')
    .select('num, name, questions')
    .eq('subject', subject)
  if (error) return { questions: [], error, pool: 0 }
  const seen = new Set()
  const pool = []
  for (const row of data || []) {
    for (const q of row.questions || []) {
      const key = String(q.topic || '').trim().toLowerCase()
      if (!rank.has(key)) continue
      const sig = String(q.question || '').trim().toLowerCase().slice(0, 140)
      if (!sig || seen.has(sig)) continue
      seen.add(sig)
      pool.push({ ...q, __rank: rank.get(key), __mock: row.num, __mockName: row.name })
    }
  }
  pool.sort((a, b) => a.__rank - b.__rank || (a.num || 0) - (b.num || 0))
  return { questions: pool.slice(0, limit), error: null, pool: pool.length }
}

export async function recordMistakeReview(userId, paperId, num, correct) {
  if (!userId) return { streak: 0, resolved: false, stored: 'none' }
  const { data, error } = await supabase.rpc('record_mistake_review', {
    p_paper_id: paperId, p_question_num: num, p_correct: correct,
  })
  if (!error && data) {
    return { streak: data.correct_streak, resolved: !!data.resolved, stored: 'server' }
  }
  if (error && !isMissingRpc(error)) throw error
  const prev = localReviews(userId).find(r => r.paper_id === paperId && r.question_num === num)
  const streak = correct ? (prev?.correct_streak || 0) + 1 : 0
  const resolved = streak >= CLEAR_STREAK
  writeLocal(userId, paperId, num, streak, resolved)
  return { streak, resolved, stored: 'local' }
}

/* ── one paper, normalised for PyqReview ──────────────────────────────── */
export async function loadPaper(paperId) {
  if (!paperId) return { data: null, error: null }
  if (/^mock-\d+$/.test(paperId)) {
    const num = Number(paperId.slice(5))
    const { data, error } = await supabase
      .from('mock_tests')
      .select('num, name, subject, questions, duration_min')
      .eq('num', num)
      .maybeSingle()
    if (error) return { data: null, error }
    if (!data) return { data: null, error: null }
    return {
      data: {
        id: paperId, name: data.name, subject: data.subject,
        durationMin: data.duration_min, questions: normalize(data.questions),
      },
      error: null,
    }
  }
  const { data, error } = await supabase
    .from('pyq_papers')
    .select('id, name, subject, questions')
    .eq('id', paperId)
    .maybeSingle()
  if (error) return { data: null, error }
  if (!data) return { data: null, error: null }
  return { data: { id: data.id, name: data.name, subject: data.subject, questions: normalize(data.questions) }, error: null }
}

function normalize(questions) {
  return (questions || []).map(q => ({
    ...q,
    answer_index: Number.isInteger(q.answer_index)
      ? q.answer_index
      : PQ_LETTERS.indexOf(String(q.answer || '').toUpperCase()),
  }))
}

/* ── practice link for a topic (real navigation, no alert) ────────────── */
export function practiceHref(subject, topic) {
  const base = '/?ch=studykit&tool=notes'
  const s = subject ? '&subject=' + encodeURIComponent(subject) : ''
  /* only the Economics notes module reads chapter/topic from the URL */
  if (subject === 'Economics' && topic) {
    const m = topicMap?.Economics?.[topic]
    if (m?.topic) return `${base}${s}&chapter=${encodeURIComponent(m.chapter)}&topic=${encodeURIComponent(m.topic)}`
    if (m?.chapter) return `${base}${s}&chapter=${encodeURIComponent(m.chapter)}`
  }
  return base + s
}
