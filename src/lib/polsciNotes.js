/* Political Science notes — lazy chapter loading + per-student progress.
   Same shape as the History module: small index + one chunk per chapter. */

const PROG_KEY = 'cp_polsci_notes'

export function loadPolsciIndex() {
  return import('../data/polsciNotes/index.json').then(m => m.default)
}

export function loadPolsciChapter(id) {
  return import(`../data/polsciNotes/chapter-${id}.json`).then(m => m.default)
}

export function readPolsciProgress() {
  try { return JSON.parse(localStorage.getItem(PROG_KEY) || '{}') || {} } catch { return {} }
}

export function writePolsciProgress(patch) {
  try {
    const next = { ...readPolsciProgress(), ...patch, ts: Date.now() }
    localStorage.setItem(PROG_KEY, JSON.stringify(next))
    window.dispatchEvent(new Event('cp-polsci-progress'))
    return next
  } catch { return readPolsciProgress() }
}

export function markPolsciTopicDone(topicId) {
  const cur = readPolsciProgress()
  const done = new Set(cur.done || [])
  if (done.has(topicId)) return
  done.add(topicId)
  writePolsciProgress({ done: [...done] })
}

export function readPolsciRecall(chapterId) {
  const cur = readPolsciProgress()
  return (cur.recall && cur.recall[chapterId]) || {}
}

export function setPolsciRecall(chapterId, cardIndex, mark) {
  const cur = readPolsciProgress()
  const recall = { ...(cur.recall || {}) }
  const cards = { ...(recall[chapterId] || {}) }
  if (mark) cards[cardIndex] = mark
  else delete cards[cardIndex]
  recall[chapterId] = cards
  writePolsciProgress({ recall })
}

export function savePolsciTest(topicId, result) {
  const cur = readPolsciProgress()
  const tests = { ...(cur.tests || {}) }
  const prev = tests[topicId]
  if (!prev || result.correct > prev.correct) tests[topicId] = result
  writePolsciProgress({ tests })
}

export function flatPolsciTopics(index) {
  const out = []
  for (const cid of index.order) {
    const ch = index.chapters[cid]
    if (!ch) continue
    for (const t of ch.topics) out.push({ chapterId: cid, bookId: ch.bookId, topic: t })
  }
  return out
}

export function markSheetOpened(chapterId) {
  const cur = readPolsciProgress()
  const sheets = new Set(cur.sheets || [])
  if (sheets.has(chapterId)) return
  sheets.add(chapterId)
  writePolsciProgress({ sheets: [...sheets] })
}
