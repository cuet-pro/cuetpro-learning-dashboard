/* ── Psychology Notes data + progress ──
   9 NCERT chapters → 47 topics. One JSON per chapter, lazy-loaded, so the
   Notes widget only downloads the chapter the student opens. */

import index from '../data/psychNotes/index.json'

export function getPsychIndex() {
  return index
}

const chapterLoaders = {
  'ch-01': () => import('../data/psychNotes/ch-01.json'),
  'ch-02': () => import('../data/psychNotes/ch-02.json'),
  'ch-03': () => import('../data/psychNotes/ch-03.json'),
  'ch-04': () => import('../data/psychNotes/ch-04.json'),
  'ch-05': () => import('../data/psychNotes/ch-05.json'),
  'ch-06': () => import('../data/psychNotes/ch-06.json'),
  'ch-07': () => import('../data/psychNotes/ch-07.json'),
  'ch-08': () => import('../data/psychNotes/ch-08.json'),
  'ch-09': () => import('../data/psychNotes/ch-09.json'),
}

export async function loadPsychTopicNotes(chapterId, topicId) {
  const loader = chapterLoaders[chapterId]
  if (!loader) return ''
  const m = await loader()
  return m.default?.[topicId] || ''
}

/* keep the notes markup; drop anything executable */
export function sanitizePsychNotesHtml(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s(href|src)\s*=\s*("javascript:[^"]*"|'javascript:[^']*')/gi, '')
}

/* ── progress (per-topic done + resume) — localStorage ── */
const PROG_KEY = 'cp_psych_progress'

export function readPsychProgress() {
  try { return JSON.parse(localStorage.getItem(PROG_KEY) || 'null') || {} } catch { return {} }
}
export function writePsychProgress(prog) {
  try { localStorage.setItem(PROG_KEY, JSON.stringify(prog)) } catch { /* ignore */ }
}
export function togglePsychTopicDone(topicId) {
  const p = readPsychProgress()
  const done = Array.isArray(p.done) ? [...p.done] : []
  const i = done.indexOf(topicId)
  i >= 0 ? done.splice(i, 1) : done.push(topicId)
  writePsychProgress({ ...p, done })
  return !(i >= 0)
}

/* one-shot deep link: ?subject=Psychology&topic=<topicId> */
let consumed = false
export function psychDeepLink() {
  if (consumed) return null
  try {
    const p = new URLSearchParams(window.location.search)
    if (decodeURIComponent(p.get('subject') || '') !== 'Psychology') return null
    const topic = p.get('topic')
    return topic ? { topic } : null
  } catch { return null }
}
export function consumePsychDeepLink() { consumed = true }
