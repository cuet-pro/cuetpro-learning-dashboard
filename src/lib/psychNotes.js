/* ── Psychology Notes data + progress ──
   1 book → 7 NCERT chapters → 62 topics. The portal JSON is split per chapter
   (42–103 KB each) so the Notes widget downloads only the chapter in view.
   Content is used verbatim; only the figure paths are rewritten to /psych/. */

import index from '../data/psychNotes/index.json'

export function getPsychIndex() {
  return index
}

const chapterLoaders = {
  b1c1: () => import('../data/psychNotes/b1c1.json'),
  b1c2: () => import('../data/psychNotes/b1c2.json'),
  b1c3: () => import('../data/psychNotes/b1c3.json'),
  b1c4: () => import('../data/psychNotes/b1c4.json'),
  b1c5: () => import('../data/psychNotes/b1c5.json'),
  b1c6: () => import('../data/psychNotes/b1c6.json'),
  b1c7: () => import('../data/psychNotes/b1c7.json'),
}

const cache = {}

export async function loadPsychChapter(chapterId) {
  if (cache[chapterId]) return cache[chapterId]
  const loader = chapterLoaders[chapterId]
  if (!loader) return null
  const m = await loader()
  cache[chapterId] = m.default
  return cache[chapterId]
}

export async function loadPsychTopic(chapterId, topicId) {
  const ch = await loadPsychChapter(chapterId)
  return ch?.topics?.[topicId] || null
}

/* keep the notes markup (inline SVG, figures, tables); drop anything executable */
export function sanitizePsychHtml(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s(href|src)\s*=\s*("javascript:[^"]*"|'javascript:[^']*')/gi, '')
}

/* ── progress (localStorage until the backend tables are migrated) ── */
const PROG_KEY = 'cp_psych_progress'

export function readPsychProgress() {
  try { return JSON.parse(localStorage.getItem(PROG_KEY) || 'null') || {} } catch { return {} }
}
export function writePsychProgress(prog) {
  try { localStorage.setItem(PROG_KEY, JSON.stringify(prog)) } catch { /* ignore */ }
}
export function markTopicVisited(topicId) {
  const p = readPsychProgress()
  const visited = { ...(p.visited || {}), [topicId]: Date.now() }
  writePsychProgress({ ...p, visited, last: topicId })
}
export function markTopicPracticeDone(topicId, correct, total) {
  const p = readPsychProgress()
  writePsychProgress({
    ...p,
    practice: { ...(p.practice || {}), [topicId]: { correct, total, at: Date.now() } },
  })
}
export function isPracticeDone(topicId) {
  return !!readPsychProgress().practice?.[topicId]
}
export function visitedCount() {
  return Object.keys(readPsychProgress().visited || {}).length
}

/* rapid-recall marks: chapter → { [cardIndex]: 'got' | 'again' } */
const RECALL_KEY = 'cp_psych_recall'
export function readRecall() {
  try { return JSON.parse(localStorage.getItem(RECALL_KEY) || 'null') || {} } catch { return {} }
}
export function writeRecall(all) {
  try { localStorage.setItem(RECALL_KEY, JSON.stringify(all)) } catch { /* ignore */ }
}
export function setRecallMark(chapterId, cardIndex, mark) {
  const all = readRecall()
  const ch = { ...(all[chapterId] || {}) }
  if (ch[cardIndex] === mark) delete ch[cardIndex]
  else ch[cardIndex] = mark
  all[chapterId] = ch
  writeRecall(all)
  return all[chapterId]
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

/* helpers */
export function allTopics(idx) {
  return idx.order.flatMap(cid => {
    const c = idx.chapters[cid]
    return c.topics.map(t => ({ ...t, chapterId: cid, chapterNum: c.num, chapterTitle: c.title }))
  })
}
export function priorityClass(imp) {
  return imp === 'high' ? 'high' : imp === 'medium' ? 'med' : 'low'
}
export function priorityLabel(imp) {
  return imp === 'high' ? 'HIGH' : imp === 'medium' ? 'MED' : 'LOW'
}
