import { useEffect, useRef, useState } from 'react'
import { ChevronDown, PanelLeftClose, BookOpen } from 'lucide-react'
import { loadEconChapter, loadEconIndex, markSheetOpened, sanitizeRich } from '../../lib/econNotes'
import { writeNotesProgress } from '../../lib/notesProgress'
import EconSprite from './EconSprite'
import './econ.css'
import './economics-notes.css'

/* Cheat Sheets: left accordion chapter panel (3 units → 19 chapters), same
   interaction as the notes tree. Mobile falls back to a bottom sheet.
   URL: ?unit=<unitId>&chapter=<chapterId> (also accepts ?tab= for old links). */
export default function EconCheatSheets() {
  const [index, setIndex] = useState(null)
  const [chapterId, setChapterId] = useState(null)
  const [chapter, setChapter] = useState(null)
  const [open, setOpen] = useState({})
  const [mobile, setMobile] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const sheetRef = useRef(null)

  useEffect(() => { writeNotesProgress('Economics', { tool: 'cheats', ts: Date.now() }) }, [])

  useEffect(() => {
    loadEconIndex().then(i => {
      setIndex(i)
      const p = new URLSearchParams(window.location.search)
      const wanted = p.get('sheet') || p.get('chapter') || p.get('tab')
      const found = wanted && i.chapters[wanted] ? i.chapters[wanted] : null
      const cid = found ? found.id : i.units[0].chapterIds[0]
      setChapterId(cid)
      const unit = found ? found.unit : i.units[0].id
      setOpen({ [unit]: true })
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
    const onClick = () => {
      /* print every collapsible open, then restore */
      const closed = [...root.querySelectorAll('details:not([open])')]
      closed.forEach(d => { d.open = true })
      const restore = () => { closed.forEach(d => { d.open = false }); window.removeEventListener('afterprint', restore) }
      window.addEventListener('afterprint', restore)
      window.print()
    }
    btn.addEventListener('click', onClick)
    return () => btn.removeEventListener('click', onClick)
  }, [chapter])

  const pickChapter = (cid, unitId) => {
    setChapterId(cid)
    setOpen(o => ({ ...o, [unitId]: true }))
    setMobile(false)
    try {
      const p = new URLSearchParams(window.location.search)
      p.set('tool', 'cheats')
      p.set('subject', 'Economics')
      p.set('unit', unitId)
      p.set('sheet', cid)
      p.delete('chapter')
      p.delete('tab')
      window.history.replaceState(null, '', window.location.pathname + '?' + p.toString() + window.location.hash)
    } catch { /* ignore */ }
    window.scrollTo({ top: 0 })
  }

  if (!index) return <p className="muted-empty">Loading cheat sheets…</p>

  const current = index.chapters[chapterId]
  const currentUnit = current ? index.units.find(u => u.id === current.unit) : index.units[0]

  return (
    <div className={'ec-shell ec-cheat-shell' + (collapsed ? ' rail' : '')}>
      <EconSprite />

      <button className="ec-tree-toggle" onClick={() => setMobile(true)}>
        Chapters {current ? '· ' + current.title.slice(0, 24) : ''}
      </button>

      <aside className={'ec-tree' + (mobile ? ' open' : '')} aria-label="Cheat sheet chapters">
        <div className="ec-tree-head">
          <b>CUET Economics</b>
          <span>{Object.keys(index.chapters).length} cheat sheets</span>
          <button className="ec-tree-x" onClick={() => setMobile(false)} aria-label="Close chapters">×</button>
        </div>

        <nav>
          {index.units.map(u => {
            const isOpen = !!open[u.id]
            const activeUnit = current && current.unit === u.id
            return (
              <div className="ec-unit" key={u.id}>
                <button
                  className={'ec-unit-btn' + (activeUnit ? ' active' : '')}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(o => ({ ...o, [u.id]: !isOpen }))}
                >
                  <ChevronDown size={14} strokeWidth={2} className={'ec-chev' + (isOpen ? ' open' : '')} />
                  <span>{u.title}</span>
                  <em>{u.chapterIds.length}</em>
                </button>
                {isOpen && (
                  <ul className="ec-topics">
                    {u.chapterIds.map(cid => {
                      const c = index.chapters[cid]
                      if (!c) return null
                      return (
                        <li key={cid}>
                          <button
                            className={'ec-topic-btn ec-cheat-row' + (cid === chapterId ? ' active' : '')}
                            aria-current={cid === chapterId ? 'true' : undefined}
                            onClick={() => pickChapter(cid, u.id)}
                          >
                            <span className="ec-t-num">{String(c.num).padStart(2, '0')}</span>
                            <span className="ec-cheat-row-t">{c.title}</span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )
          })}
        </nav>

        <button className="ec-tree-collapse" onClick={() => setCollapsed(c => !c)} aria-label="Collapse chapter panel">
          <PanelLeftClose size={15} strokeWidth={2} />
          <span>Collapse panel</span>
        </button>
      </aside>

      {mobile && <div className="ec-scrim" onClick={() => setMobile(false)} />}

      <main className="ec-main">
        {current && (
          <p className="ec-cheat-crumb">
            <BookOpen size={14} strokeWidth={2} />
            {currentUnit?.title} · Chapter {String(current.num).padStart(2, '0')}
          </p>
        )}
        {chapter && (
          <section className="ec-notes ec-cheat-sheet ec-printable" ref={sheetRef}
            dangerouslySetInnerHTML={{ __html: sanitizeRich(chapter.cheatSheetHtml) }} />
        )}
      </main>
    </div>
  )
}
