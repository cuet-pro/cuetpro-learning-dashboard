/* ── Business Studies Notes data + progress ──
   2 books → 12 units → 83 topics. Each unit's notes are code-split so the
   Notes widget only downloads the unit the student opens. */

import index from '../data/bsNotes/index.json'

export function getBsIndex() {
  return index
}

const unitLoaders = {
  b1c1: () => import('../data/bsNotes/unit-b1c1.json'),
  b1c2: () => import('../data/bsNotes/unit-b1c2.json'),
  b1c3: () => import('../data/bsNotes/unit-b1c3.json'),
  b1c4: () => import('../data/bsNotes/unit-b1c4.json'),
  b1c5: () => import('../data/bsNotes/unit-b1c5.json'),
  b1c6: () => import('../data/bsNotes/unit-b1c6.json'),
  b1c7: () => import('../data/bsNotes/unit-b1c7.json'),
  b1c8: () => import('../data/bsNotes/unit-b1c8.json'),
  b2c9: () => import('../data/bsNotes/unit-b2c9.json'),
  b2c10: () => import('../data/bsNotes/unit-b2c10.json'),
  b2c11: () => import('../data/bsNotes/unit-b2c11.json'),
  b2c12: () => import('../data/bsNotes/unit-b2c12.json'),
}

export async function loadBsTopicNotes(unitId, topicId) {
  const loader = unitLoaders[unitId]
  if (!loader) return ''
  const m = await loader()
  return m.default?.[topicId] || ''
}

/* keep the notes markup (details/summary, tables, inline styles are safe here);
   drop anything executable */
export function sanitizeBsNotesHtml(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s(href|src)\s*=\s*("javascript:[^"]*"|'javascript:[^']*')/gi, '')
}

/* ── progress ── */
const KEY = 'cp_bs_notes'

export function readBsProgress() {
  try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {} } catch { return {} }
}
export function writeBsProgress(prog) {
  try { localStorage.setItem(KEY, JSON.stringify(prog)) } catch { /* ignore */ }
}
export function toggleBsTopicDone(topicId) {
  const p = readBsProgress()
  const done = Array.isArray(p.done) ? [...p.done] : []
  const i = done.indexOf(topicId)
  i >= 0 ? done.splice(i, 1) : done.push(topicId)
  writeBsProgress({ ...p, done })
  return !(i >= 0)
}

/* one-shot deep link: ?subject=Business%20Studies&topic=<topicId> */
let consumed = false
export function bsDeepLink() {
  if (consumed) return null
  try {
    const p = new URLSearchParams(window.location.search)
    if (decodeURIComponent(p.get('subject') || '') !== 'Business Studies') return null
    const topic = p.get('topic')
    return topic ? { topic } : null
  } catch { return null }
}
export function consumeBsDeepLink() { consumed = true }
