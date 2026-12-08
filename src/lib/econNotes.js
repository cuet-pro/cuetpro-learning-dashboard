/* Economics notes (v2) — lazy chapter loading, interactive data, progress. */

const PROG_KEY = 'cp_econ_notes'

export function loadEconIndex() {
  return import('../data/econNotesV2/index.json').then(m => m.default)
}

export function loadEconChapter(id) {
  return import(`../data/econNotesV2/chapter-${id}.json`).then(m => m.default)
}

let inxPromise = null
export function loadInx() {
  if (!inxPromise) inxPromise = import('../data/econNotesV2/inx.js').then(m => m.INX_DATA)
  return inxPromise
}

export function readEconProgress() {
  try { return JSON.parse(localStorage.getItem(PROG_KEY) || '{}') || {} } catch { return {} }
}

export function writeEconProgress(patch) {
  try {
    const next = { ...readEconProgress(), ...patch, ts: Date.now() }
    localStorage.setItem(PROG_KEY, JSON.stringify(next))
    window.dispatchEvent(new Event('cp-econ-progress'))
    return next
  } catch { return readEconProgress() }
}

export function topicState(topicId) {
  const cur = readEconProgress()
  const t = (cur.topics && cur.topics[topicId]) || {}
  return { done: t.done || [], known: t.known || [], mode: t.mode || 'interactive', visited: !!t.visited }
}

export function patchTopic(topicId, patch) {
  const cur = readEconProgress()
  const topics = { ...(cur.topics || {}) }
  topics[topicId] = { ...(topics[topicId] || {}), ...patch }
  writeEconProgress({ topics })
}

export function markActivity(topicId, sectionId) {
  const st = topicState(topicId)
  const done = new Set(st.done)
  done.add(sectionId)
  patchTopic(topicId, { done: [...done] })
  return done.size
}

export function unmarkActivity(topicId, sectionId) {
  const st = topicState(topicId)
  const done = new Set(st.done)
  done.delete(sectionId)
  patchTopic(topicId, { done: [...done] })
  return done.size
}

export function toggleKnownTerm(topicId, idx) {
  const st = topicState(topicId)
  const known = new Set(st.known)
  known.has(idx) ? known.delete(idx) : known.add(idx)
  patchTopic(topicId, { known: [...known] })
  return known
}

export function markTopicDone(topicId) {
  const st = topicState(topicId)
  const done = new Set(st.done)
  done.add('__topic__')
  patchTopic(topicId, { done: [...done], visited: true })
}

export function markSheetOpened(chapterId) {
  const cur = readEconProgress()
  const sheets = new Set(cur.sheets || [])
  if (sheets.has(chapterId)) return
  sheets.add(chapterId)
  writeEconProgress({ sheets: [...sheets] })
}

export function flatEconTopics(index) {
  const out = []
  for (const cid of index.order) {
    const ch = index.chapters[cid]
    if (!ch) continue
    for (const t of ch.topics) out.push({ chapterId: cid, unit: ch.unit, topic: t })
  }
  return out
}

/* Sanitiser: notes/cheat-sheet HTML contains <strong>, tables, and inline SVG
   (chain diagrams, circular flow). Allow a fixed tag list, strip everything else
   and any on* handler. */
const OK = new Set(['h1', 'section', 'article', 'header', 'footer', 'nav', 'aside', 'main', 'a', 'button',
  'select', 'option', 'label', 'input', 'hr', 'strong', 'b', 'em', 'i', 'br', 'span', 'div', 'p', 'ul', 'ol', 'li', 'sub', 'sup',
  'table', 'thead', 'tbody', 'tr', 'th', 'td', 'caption', 'details', 'summary', 'code', 'pre', 'small',
  'h2', 'h3', 'h4', 'h5', 'blockquote', 'figure', 'figcaption', 'img', 'hr',
  'svg', 'g', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'text', 'tspan', 'defs',
  'marker', 'use', 'clipPath', 'linearGradient', 'stop', 'title', 'desc', 'ellipse'])

export function sanitizeRich(html) {
  if (!html) return ''
  return String(html)
    /* the sprite symbols live under ec-i-* so they cannot clash with the
       dashboard's own icon sprite */
    .replace(/(href|xlink:href)="#i-/g, '$1="#ec-i-')
    .replace(/<[^>]*>/g, tag => {
    const m = tag.match(/^<\/?\s*([a-zA-Z][\w:-]*)/)
    if (!m) return ''
    const name = m[1]
    if (!OK.has(name) && !OK.has(name.toLowerCase())) return ''
    return tag
      .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi, '')
      .replace(/(href|xlink:href)\s*=\s*("|')(?!#)[^"']*\2/gi, '')
      .replace(/javascript:/gi, '')
      .replace(/style\s*=\s*("|')[^"']*url\s*\([^"']*\1/gi, '')
  })
}
