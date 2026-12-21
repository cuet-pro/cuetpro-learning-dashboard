import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, ChevronDown, ChevronLeft, Menu, Printer, Layers } from 'lucide-react'
import { getAccIndex, loadAccUnit } from '../lib/accNotes'
import { CheatSheet } from './AccNotes'
import './englishNotes.css'
import './accPortal.css'
import './accNotes.css'

/* Cheat Sheets widget — one sheet per unit, rendered from the portal JSON
   (src/data/accNotes) with the same markup the Notes module uses, so the
   widget and the in-notes sheet never drift apart. */
export default function AccCheatSheets() {
  const idx = useMemo(() => getAccIndex(), [])
  const chapters = idx.chapters
  const [unitId, setUnitId] = useState(chapters[0]?.id || null)
  const [unit, setUnit] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showTree, setShowTree] = useState(false)
  const [openBooks, setOpenBooks] = useState(() => new Set(idx.books.map(b => b.id)))

  useEffect(() => {
    if (!unitId) return
    let alive = true
    setLoading(true)
    loadAccUnit(unitId).then(u => { if (alive) { setUnit(u); setLoading(false) } })
    return () => { alive = false }
  }, [unitId])

  const chapter = chapters.find(c => c.id === unitId)

  const openPrint = () => {
    const q = new URLSearchParams(window.location.search)
    q.set('tool', 'notes')
    q.set('printUnit', unitId)
    window.open(`${window.location.pathname}?${q.toString()}`, '_blank', 'noopener')
  }

  return (
    <div className="en acc-root">
      <aside className={'en-tree' + (showTree ? ' open' : '')}>
        <div className="en-tree-head">
          <span className="en-group-label">Accountancy cheat sheets · {chapters.length} units</span>
          <button className="en-tree-close" onClick={() => setShowTree(false)} aria-label="Close"><ChevronLeft size={16} /></button>
        </div>
        {idx.books.map(b => {
          const open = openBooks.has(b.id)
          const list = b.chapterIds.map(id => chapters.find(c => c.id === id)).filter(Boolean)
          return (
            <div key={b.id} className="acc-book">
              <button className="en-chapter-row acc-book-row" aria-expanded={open}
                onClick={() => setOpenBooks(s => { const n = new Set(s); n.has(b.id) ? n.delete(b.id) : n.add(b.id); return n })}>
                <span className="en-ch-num"><Layers size={13} /></span>
                <span className="en-ch-title">{b.title}</span>
                <span className="en-ch-count">{list.length}</span>
                {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {open && list.map(c => (
                <button key={c.id} className={'en-topic' + (unitId === c.id ? ' on' : '')}
                  onClick={() => { setUnitId(c.id); setShowTree(false) }}
                  title={`${c.title} — ${c.importance === 'high' ? 'High importance' : 'Medium importance'}`}>
                  <span className="en-t-num">{c.unitRoman}</span>
                  <span className="en-t-title">{c.title}</span>
                  <span className={'en-pill ' + (c.importance === 'high' ? 'high' : 'med')}>{(c.importance || 'med').slice(0, 3).toUpperCase()}</span>
                </button>
              ))}
            </div>
          )
        })}
      </aside>

      <div className="en-main">
        <button className="en-chapters-btn" onClick={() => setShowTree(true)}><Menu size={14} /> Units</button>
        {chapter && (
          <>
            <div className="acc-cheat-head">
              <div>
                <span className="en-chapter-chip">Last-minute revision</span>
                <h2 className="en-title">Unit {chapter.unitRoman}: {chapter.title}</h2>
                <p className="acc-note">The whole unit in short pointers — headline numbers, formulas, journal entries and common mistakes. For explanations, open the Notes of a subtopic.</p>
              </div>
              <a className="btn btn-outline-sm" href={`/acc/cheats/${chapter.id}.pdf`}
                download={`CUET-Pro-Accountancy-Unit-${chapter.unitRoman}-Cheat-Sheet.pdf`}>
                <Printer size={13} /> Download PDF
              </a>
            </div>
            {loading
              ? <p className="muted-empty">Loading cheat sheet…</p>
              : <CheatSheet chapter={chapter} unit={unit} showHead={false} />}
            <div className="en-pager">
              <button className="btn btn-outline-sm" onClick={() => setUnitId(neighbour(chapters, unitId, -1))}>
                <ChevronLeft size={13} /> Previous unit
              </button>
              <button className="btn btn-outline-sm" onClick={() => setUnitId(neighbour(chapters, unitId, 1))}>
                Next unit <ChevronRight size={13} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function neighbour(list, id, dir) {
  const i = list.findIndex(c => c.id === id)
  const next = list[i + dir]
  return next ? next.id : id
}
