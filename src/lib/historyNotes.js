/* History notes — lazy chapter loading + per-student progress.
   Content ships as one index + 12 chapter chunks so the first paint only
   pulls the 16 KB index (the full set is ~900 KB). */

const PROG_KEY = 'cp_history_notes'

export function loadHistoryIndex() {
  return import('../data/historyNotes/index.json').then(m => m.default)
}

export function loadHistoryChapter(id) {
  return import(`../data/historyNotes/chapter-${id}.json`).then(m => m.default)
}

export function readHistoryProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROG_KEY) || '{}') || {}
  } catch { return {} }
}

export function writeHistoryProgress(patch) {
  try {
    const cur = readHistoryProgress()
    const next = { ...cur, ...patch, ts: Date.now() }
    localStorage.setItem(PROG_KEY, JSON.stringify(next))
    window.dispatchEvent(new Event('cp-history-progress'))
    return next
  } catch { return readHistoryProgress() }
}

export function toggleTopicDone(topicId) {
  const cur = readHistoryProgress()
  const done = new Set(cur.done || [])
  const now = !done.has(topicId)
  now ? done.add(topicId) : done.delete(topicId)
  writeHistoryProgress({ done: [...done] })
  return now
}

export function markTopicDone(topicId) {
  const cur = readHistoryProgress()
  const done = new Set(cur.done || [])
  if (done.has(topicId)) return
  done.add(topicId)
  writeHistoryProgress({ done: [...done] })
}

export function readRecall(chapterId) {
  const cur = readHistoryProgress()
  return (cur.recall && cur.recall[chapterId]) || {}
}

export function setRecall(chapterId, cardIndex, mark) {
  const cur = readHistoryProgress()
  const recall = { ...(cur.recall || {}) }
  const cards = { ...(recall[chapterId] || {}) }
  if (mark) cards[cardIndex] = mark
  else delete cards[cardIndex]
  recall[chapterId] = cards
  writeHistoryProgress({ recall })
}

export function saveTestResult(topicId, result) {
  const cur = readHistoryProgress()
  const tests = { ...(cur.tests || {}) }
  const prev = tests[topicId]
  if (!prev || result.correct > prev.correct) tests[topicId] = result
  writeHistoryProgress({ tests })
}

/* flat topic order across books/chapters — powers prev/next + counters */
export function flatTopics(index) {
  const out = []
  for (const cid of index.order) {
    const ch = index.chapters[cid]
    if (!ch) continue
    for (const t of ch.topics) out.push({ chapterId: cid, bookId: ch.bookId, topic: t })
  }
  return out
}

/* allow-list sanitiser for the content's inline <strong>/<em>/<br> markup */
const OK_TAG = /^<\/?(strong|b|em|i|br|span)(\s[^>]*)?>$/i

export function sanitize(html) {
  if (!html) return ''
  return String(html).replace(/<[^>]*>/g, tag => {
    const clean = tag.replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi, '')
    return OK_TAG.test(clean) ? clean : ''
  })
}

export function markSheetOpened(chapterId) {
  const cur = readHistoryProgress()
  const sheets = new Set(cur.sheets || [])
  if (sheets.has(chapterId)) return
  sheets.add(chapterId)
  writeHistoryProgress({ sheets: [...sheets] })
}
