/* ── Attempt sync: server scoring + offline queue ─────────────────────
   One submitted PYQ/mock attempt is scored and stored by the `submit_attempt`
   RPC (see supabase/migrations/0007). The browser never decides the score.

   Offline-first: every attempt is written to localStorage first (the existing
   `cp_pyq_attempts` history), then queued here. The queue is flushed on app
   start, when the tab comes back online, and after sign-in. A queued item is
   only removed after the RPC confirms it saved.

   Guests never sync — their attempts stay in localStorage, exactly as before.
   `client_attempt_id` is the idempotency key: submitting the same attempt twice
   (retry, double click, flaky network) returns the stored row instead of
   creating a duplicate.
*/
import { supabase } from './supabase'
import { getSession, isGuest } from './auth'
import { paperDurationSeconds, markingScheme } from './examEngine'

const QUEUE_KEY = 'cp_attempt_queue'
/* ids already pushed to the server — a set, not a one-shot flag: the old flag
   was set on the first load even when the local history was empty, which left
   every attempt made before the attempt tables existed permanently unsynced */
const SYNCED_IDS = uid => `cp_attempts_synced_${uid}`
const LOCAL_HISTORY = 'cp_pyq_attempts'
const MAX_QUEUE = 200
/* Until the migrations are applied on an environment, `submit_attempt` does not
   exist. Detect that once and back off for a few hours instead of hammering a
   missing endpoint on every load; attempts stay in the local history. */
const OFF_KEY = 'cp_attempt_sync_off'
const OFF_TTL_MS = 30 * 60 * 1000

function syncDisabled() {
  try { return Number(localStorage.getItem(OFF_KEY) || 0) > Date.now() } catch { return false }
}

function disableSync() {
  try { localStorage.setItem(OFF_KEY, String(Date.now() + OFF_TTL_MS)) } catch { /* ignore */ }
}

/* a submit that worked proves the endpoint exists again — drop any stale backoff */
function enableSync() {
  try { localStorage.removeItem(OFF_KEY) } catch { /* ignore */ }
}

function isMissingRpc(error) {
  if (!error) return false
  const msg = String(error.message || '').toLowerCase()
  return error.code === 'PGRST202'
    || msg.includes('could not find the function')
    || msg.includes('function public.submit_attempt')
}
const BACKOFF_MS = [0, 15_000, 60_000, 5 * 60_000, 15 * 60_000]

/* ── helpers ─────────────────────────────────────────────────────────── */
export function newClientId() {
  try {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  } catch { /* ignore */ }
  return 'c-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10)
}

function readQueue() {
  try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]') } catch { return [] }
}

function writeQueue(list) {
  try { localStorage.setItem(QUEUE_KEY, JSON.stringify(list.slice(-MAX_QUEUE))) } catch { /* storage blocked */ }
}

function signedInUserId() {
  const session = getSession()
  return session?.user?.id || null
}

/* cachedSession is filled asynchronously at boot; ask Supabase directly when
   it is still empty so a flush fired from a click never no-ops. */
async function currentUserId() {
  const cached = signedInUserId()
  if (cached) return cached
  try {
    const { data } = await supabase.auth.getSession()
    return data?.session?.user?.id || null
  } catch {
    return null
  }
}

/* ── payload ─────────────────────────────────────────────────────────── */
/* Build the RPC payload from the attempt the exam shell already persists.
   Only fields that exist on the paper are sent — nothing is invented. */
export function attemptPayload(attempt, paper) {
  const scheme = markingScheme(paper)
  const paperId = String(attempt.paperId ?? paper?.id ?? '')
  /* a focus mock has no server-side paper row: send the key of the questions
     it was built from so submit_attempt can still score it (0010) */
  const focus = paperId.startsWith('focus-')
  return {
    client_attempt_id: attempt.client_attempt_id,
    paper_id: String(attempt.paperId ?? paper?.id ?? ''),
    paper_name: attempt.paperName ?? paper?.name ?? null,
    subject: attempt.subject ?? paper?.subject ?? null,
    attempt_type: focus ? 'focus' : /retry/i.test(attempt.paperName || paper?.name || '') ? 'retry' : 'full',
    started_at: attempt.startedAt ? new Date(attempt.startedAt).toISOString() : null,
    submitted_at: new Date(attempt.submittedAt || Date.now()).toISOString(),
    duration_seconds: paperDurationSeconds(paper),
    answers: attempt.answers || {},
    marked: attempt.marked || [],
    time_taken: attempt.timeTaken || {},
    auto_submitted: !!attempt.autoSubmitted,
    correct_marks: scheme.correct,
    negative_marks: scheme.wrong,
    ...(focus ? {
      questions: (paper?.questions || []).map(q => ({
        num: q.num,
        ...(typeof q.answer_index === 'number' ? { answer_index: q.answer_index } : {}),
        ...(q.answer ? { answer: q.answer } : {}),
        ...(q.topic ? { topic: q.topic } : {}),
        ...(q.difficulty ? { difficulty: q.difficulty } : {}),
      })),
    } : {}),
  }
}

/* ── queue ───────────────────────────────────────────────────────────── */
export function enqueueAttempt(payload) {
  if (!payload?.client_attempt_id) return
  /* guests stay local, exactly as before the sync existed */
  const uid = signedInUserId()
  if (isGuest() || !uid) return
  const list = readQueue()
  if (list.some(it => it.payload?.client_attempt_id === payload.client_attempt_id)) return
  /* the queue is per device: remember who queued it so another account signing
     in on the same browser can never submit (or claim) someone else's attempt */
  list.push({ uid, payload, tries: 0, nextAt: 0 })
  writeQueue(list)
  /* fire and forget; failures stay queued */
  flushAttemptQueue()
}

export function queueSize() {
  return readQueue().length
}

let flushing = false

export async function flushAttemptQueue() {
  if (flushing) return { sent: 0, pending: queueSize() }
  if (isGuest()) return { sent: 0, pending: queueSize() }
  if (syncDisabled()) return { sent: 0, pending: queueSize() }
  const uid = await currentUserId()
  if (!uid) return { sent: 0, pending: queueSize() }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return { sent: 0, pending: queueSize() }

  flushing = true
  let sent = 0
  try {
    const now = Date.now()
    const list = readQueue()
    const keep = []
    for (const item of list) {
      /* another account's queued attempt: leave it for that account */
      if (item.uid && item.uid !== uid) { keep.push(item); continue }
      if ((item.nextAt || 0) > now) { keep.push(item); continue }
      const { error } = await supabase.rpc('submit_attempt', { p: item.payload })
      if (error) {
        if (isMissingRpc(error)) { disableSync(); keep.push(item); break }
        const tries = (item.tries || 0) + 1
        keep.push({ ...item, tries, nextAt: Date.now() + (BACKOFF_MS[Math.min(tries, BACKOFF_MS.length - 1)] || 0) })
      } else {
        sent++
        enableSync()
      }
    }
    writeQueue(keep)
  } catch {
    /* network blew up mid-flush — leave everything queued */
  } finally {
    flushing = false
  }
  return { sent, pending: queueSize() }
}

/* ── one-time import of the pre-sync localStorage history ────────────── */
export async function importLocalAttempts(userId) {
  if (!userId) return { imported: 0, skipped: true }
  if (isGuest()) return { imported: 0, skipped: true }
  if (syncDisabled()) return { imported: 0, skipped: true }

  let rows = []
  try { rows = JSON.parse(localStorage.getItem(LOCAL_HISTORY) || '[]') } catch { rows = [] }
  if (!Array.isArray(rows) || !rows.length) return { imported: 0, skipped: false }

  let synced = []
  try { synced = JSON.parse(localStorage.getItem(SYNCED_IDS(userId)) || '[]') } catch { synced = [] }
  const syncedSet = new Set(Array.isArray(synced) ? synced : [])

  /* the same paper may already be on the server from the live submit path
     (uuid client id) — importing it again under local-<paperId>-<ts> would
     double-count the mock and every question in it, so match on paper + time */
  let onServer = []
  try {
    const { data } = await supabase
      .from('mock_attempts')
      .select('paper_id, submitted_at')
      .eq('user_id', userId)
    onServer = Array.isArray(data) ? data : []
  } catch { onServer = [] }
  const serverTimes = new Map()
  for (const a of onServer) {
    const t = Date.parse(a.submitted_at)
    if (!Number.isFinite(t)) continue
    const list = serverTimes.get(String(a.paper_id)) || []
    list.push(t)
    serverTimes.set(String(a.paper_id), list)
  }
  const alreadyOnServer = (paperId, submittedAt) => {
    const t = Date.parse(new Date(submittedAt).toISOString())
    const list = serverTimes.get(String(paperId)) || []
    return list.some(x => Math.abs(x - t) < 5000)
  }

  /* deterministic id so re-running the import cannot duplicate rows */
  const queued = []
  for (const r of rows) {
    if (!r?.paperId || !r?.submittedAt) continue
    const payload = {
      client_attempt_id: `local-${r.paperId}-${r.submittedAt}`,
      paper_id: String(r.paperId),
      paper_name: r.paperName ?? null,
      subject: r.subject ?? null,
      attempt_type: /retry/i.test(r.paperName || '') ? 'retry' : 'full',
      started_at: null,
      submitted_at: new Date(r.submittedAt).toISOString(),
      duration_seconds: r.summary?.timeTaken || 0,
      answers: r.answers || {},
      marked: r.marked || [],
      time_taken: r.timeTaken || {},
      auto_submitted: false,
    }
    if (syncedSet.has(payload.client_attempt_id)) continue
    if (alreadyOnServer(payload.paper_id, r.submittedAt)) {
      syncedSet.add(payload.client_attempt_id)   // same attempt is already saved
      continue
    }
    queued.push(payload)
  }
  if (!queued.length) return { imported: 0, skipped: true }

  let imported = 0
  for (const payload of queued) {
    const { error } = await supabase.rpc('submit_attempt', { p: payload })
    if (error) {
      if (isMissingRpc(error)) disableSync()
      break
    }
    imported++
    syncedSet.add(payload.client_attempt_id)
  }
  try {
    localStorage.setItem(SYNCED_IDS(userId), JSON.stringify([...syncedSet].slice(-500)))
  } catch { /* ignore */ }
  return { imported, skipped: false }
}

/* ── lifecycle: flush on start / online / sign-in, import once ───────── */
let started = false

export function startAttemptSync() {
  if (started || typeof window === 'undefined') return
  started = true

  const kick = async () => {
    if (isGuest()) return
    const uid = await currentUserId()
    if (!uid) return
    importLocalAttempts(uid).then(() => flushAttemptQueue()).catch(() => {})
  }

  window.addEventListener('online', () => { flushAttemptQueue() })
  window.addEventListener('cp-auth-change', kick)   // dispatched by lib/auth on sign-in / sign-out
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') flushAttemptQueue()
  })
  kick()
}
