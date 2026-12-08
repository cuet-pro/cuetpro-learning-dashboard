import { useEffect, useState } from 'react'
import { loadEconChapter, loadEconIndex, markSheetOpened, sanitizeRich } from '../../lib/econNotes'
import './econ.css'
import './economics-notes.css'
import EconSprite from './EconSprite'

export default function EconCheatSheets() {
  const [index, setIndex] = useState(null)
  const [unit, setUnit] = useState(null)
  const [chapterId, setChapterId] = useState(null)
  const [chapter, setChapter] = useState(null)

  useEffect(() => { loadEconIndex().then(i => { setIndex(i); setUnit(i.units[0].id); setChapterId(i.units[0].chapterIds[0]) }) }, [])
  useEffect(() => {
    if (!chapterId) return
    let alive = true
    loadEconChapter(chapterId).then(c => { if (alive) { setChapter(c); markSheetOpened(chapterId) } })
    return () => { alive = false }
  }, [chapterId])

  if (!index) return <p className="muted-empty">Loading cheat sheets…</p>

  const u = index.units.find(x => x.id === unit) || index.units[0]

  return (
    <div className="hn-stack ec-cheat">
      <EconSprite />
      <div className="hn-pills">
        {index.units.map(x => (
          <button key={x.id} className={'hn-pill-btn' + (x.id === unit ? ' on' : '')}
            onClick={() => { setUnit(x.id); setChapterId(x.chapterIds[0]) }}>{x.title}</button>
        ))}
      </div>

      <div className="hn-pills">
        {u.chapterIds.map(cid => {
          const c = index.chapters[cid]
          if (!c) return null
          return (
            <button key={cid} className={'hn-pill-btn sm' + (cid === chapterId ? ' on' : '')}
              onClick={() => setChapterId(cid)}>{c.title}</button>
          )
        })}
      </div>

      {chapter && (
        <section className="cs-sheet" id="ec-cheat-sheet">
          <header className="cs-head">
            <div>
              <span className="hn-kicker">Last-minute revision</span>
              <h2 className="hn-h2">Cheat sheet and mnemonics</h2>
              <p className="hn-note">{chapter.title}</p>
            </div>
            <button className="hn-btn ghost" onClick={() => window.print()}>Download PDF</button>
          </header>
          <div className="ec-classic cs-doc ec-notes" dangerouslySetInnerHTML={{ __html: sanitizeRich(chapter.cheatSheetHtml) }} />
        </section>
      )}
    </div>
  )
}
