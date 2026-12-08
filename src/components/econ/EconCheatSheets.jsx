import { useEffect, useRef, useState } from 'react'
import { Layers, BookOpen, Highlighter } from 'lucide-react'
import { loadEconChapter, loadEconIndex, markSheetOpened, sanitizeRich } from '../../lib/econNotes'
import { writeNotesProgress } from '../../lib/notesProgress'
import './econ.css'
import './economics-notes.css'

/* Two Analysis-style tab strips (same .an-tabs component as the notes page):
   units on top, chapters underneath — horizontal, scrollable, sticky, and
   reflected in the URL as ?unit=…&tab=<chapterId>. */
function TabStrip({ items, value, onPick, icon: Icon }) {
  return (
    <div className="an-tabs ec-tabs" role="tablist">
      {items.map(it => (
        <button
          key={it.id}
          type="button"
          role="tab"
          aria-selected={value === it.id}
          className={value === it.id ? 'on' : ''}
          onClick={() => onPick(it.id)}
        >
          {Icon && <Icon size={14} strokeWidth={2} />}
          {it.label}
        </button>
      ))}
    </div>
  )
}

export default function EconCheatSheets() {
  const [index, setIndex] = useState(null)
  const [unit, setUnit] = useState(null)
  const [chapterId, setChapterId] = useState(null)
  const [chapter, setChapter] = useState(null)
  const sheetRef = useRef(null)

  /* remember Economics as the last-read subject so ?tab= deep links reopen here */
  useEffect(() => { writeNotesProgress('Economics', { tool: 'cheats', ts: Date.now() }) }, [])

  useEffect(() => {
    loadEconIndex().then(i => {
      setIndex(i)
      const p = new URLSearchParams(window.location.search)
      const wanted = p.get('tab')
      const found = wanted && i.chapters[wanted] ? i.chapters[wanted] : null
      const u = found ? found.unit : i.units[0].id
      setUnit(u)
      setChapterId(found ? found.id : i.units[0].chapterIds[0])
    })
  }, [])

  useEffect(() => {
    if (!chapterId) return
    let alive = true
    loadEconChapter(chapterId).then(c => { if (alive) { setChapter(c); markSheetOpened(chapterId) } })
    return () => { alive = false }
  }, [chapterId])

  /* the JSON ships the portal's own Download PDF button — wire it */
  useEffect(() => {
    const root = sheetRef.current
    if (!root) return
    const btn = root.querySelector('#cheatPdfBtn, .cheat-pdf-btn')
    if (!btn) return
    const onClick = () => window.print()
    btn.addEventListener('click', onClick)
    return () => btn.removeEventListener('click', onClick)
  }, [chapter])

  const pushUrl = (nextUnit, nextChapter) => {
    try {
      const p = new URLSearchParams(window.location.search)
      p.set('unit', nextUnit)
      p.set('tab', nextChapter)
      window.history.replaceState(null, '', window.location.pathname + '?' + p.toString() + window.location.hash)
    } catch { /* ignore */ }
  }

  const pickUnit = id => {
    const u = index.units.find(x => x.id === id)
    if (!u) return
    setUnit(id)
    setChapterId(u.chapterIds[0])
    pushUrl(id, u.chapterIds[0])
  }
  const pickChapter = id => {
    setChapterId(id)
    pushUrl(unit, id)
  }

  if (!index) return <p className="muted-empty">Loading cheat sheets…</p>

  const u = index.units.find(x => x.id === unit) || index.units[0]
  const unitItems = index.units.map(x => ({ id: x.id, label: x.title }))
  const chapterItems = u.chapterIds.map(cid => {
    const c = index.chapters[cid]
    return c ? { id: cid, label: c.title } : null
  }).filter(Boolean)

  return (
    <div className="hn-stack ec-cheat">
      <div className="ec-tabstrips">
        <TabStrip items={unitItems} value={unit} onPick={pickUnit} icon={Layers} />
        <TabStrip items={chapterItems} value={chapterId} onPick={pickChapter} icon={Highlighter} />
      </div>

      {chapter && (
        <section className="ec-notes ec-cheat-sheet" ref={sheetRef}
          dangerouslySetInnerHTML={{ __html: sanitizeRich(chapter.cheatSheetHtml) }} />
      )}
    </div>
  )
}
