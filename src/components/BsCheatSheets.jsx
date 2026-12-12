import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronRight, ChevronDown, ChevronLeft, Menu, Printer, Info, ArrowLeft } from 'lucide-react'
import { getBsIndex } from '../lib/bsNotes'
import { fetchCheatSheet } from '../lib/content'
import { sanitizeBsNotesHtml } from '../lib/bsNotes'
import './englishNotes.css'
import './bsNotes.css'
import './bsCheat.css'

const PRIO = { high: 'high', medium: 'med', low: 'low' }
const NUM_BASE = 500   // cheat_sheets.num = 500 + unit position

/* Business Studies cheat sheets — same shape as the GAT widget: unit tree on
   the left, one unit's cheat sheet on the right, print to PDF. */
export default function BsCheatSheets() {
  const idx = useMemo(() => getBsIndex(), [])
  const units = useMemo(() => idx.order.map((id, i) => ({ ...idx.units[id], num: 500 + i + 1 })), [idx])
  const books = useMemo(() => idx.books.map(b => ({ ...b, units: b.unitIds.map(id => units.find(u => u.id === id)) })), [idx, units])

  const [openBooks, setOpenBooks] = useState(() => new Set(books.map(b => b.id)))
  const [openUnits, setOpenUnits] = useState(() => new Set([units[0]?.id]))
  const [active, setActive] = useState(units[0] || null)
  const [html, setHtml] = useState('')
  const [busy, setBusy] = useState(false)
  const [showTree, setShowTree] = useState(false)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (!active) return
    let alive = true
    setBusy(true); setHtml('')
    fetchCheatSheet(active.num).then(({ data }) => {
      if (alive) { setHtml(data?.html || ''); setBusy(false) }
    })
    return () => { alive = false }
  }, [active])

  const openUnit = u => {
    setActive(u); setShowTree(false)
    setOpenBooks(s => new Set([...s, bookOf(u.id, books)]))
    setOpenUnits(s => new Set([...s, u.id]))
  }

  const print = () => window.print()

  return (
    <div className="en">
      <aside className={'en-tree' + (showTree ? ' open' : '')}>
        <div className="en-tree-head">
          <span className="en-group-label">Business Studies cheat sheets</span>
          <button className="en-tree-close" onClick={() => setShowTree(false)} aria-label="Close"><ChevronLeft size={16} /></button>
        </div>

        {books.map(b => {
          const bOpen = openBooks.has(b.id)
          return (
            <div key={b.id} className="bs-book">
              <button className="en-chapter-row bs-book-row" onClick={() => setOpenBooks(s => { const n = new Set(s); n.has(b.id) ? n.delete(b.id) : n.add(b.id); return n })} aria-expanded={bOpen}>
                <span className="en-ch-num"><Info size={13} /></span>
                <span className="en-ch-title">{b.title}</span>
                <span className="en-ch-count">{b.units.length}</span>
                {bOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {bOpen && b.units.map(u => (
                <button
                  key={u.id}
                  className={'en-topic bs-unit-topic' + (active?.id === u.id ? ' on' : '')}
                  onClick={() => openUnit(u)}
                >
                  <span className="en-t-num">{u.num}</span>
                  <span className="en-t-title">{u.title}</span>
                  <span className={'en-pill ' + PRIO[u.importance]}>{u.importance.slice(0, 3).toUpperCase()}</span>
                </button>
              ))}
            </div>
          )
        })}
      </aside>

      <div className="en-main">
        <button className="en-chapters-btn" onClick={() => setShowTree(true)}><Menu size={14} /> Units</button>

        {active && (
          <>
            <nav className="en-breadcrumb">Business Studies <ChevronRight size={12} /> Cheat sheets</nav>
            <header className="en-head">
              <span className="en-chapter-chip">{active.unitLabel}</span>
              <h2 className="en-title">{active.title}</h2>
              <div className="en-chips">
                <span className={'en-pill ' + PRIO[active.importance]}>{active.importance.toUpperCase()} priority</span>
                <button className="btn btn-outline-sm" onClick={print}><Printer size={13} /> Download PDF</button>
              </div>
            </header>

            {busy
              ? <p className="muted-empty">Loading cheat sheet…</p>
              : <div ref={bodyRef} className="bs-cs bs-cs-printable" dangerouslySetInnerHTML={{ __html: sanitizeBsNotesHtml(html) }} />}

            <div className="en-pager">
              <button className="btn btn-outline-sm" onClick={() => { const i = units.findIndex(u => u.id === active.id); if (i > 0) openUnit(units[i - 1]) }} disabled={units.findIndex(u => u.id === active.id) <= 0}>
                <ArrowLeft size={13} /> Previous unit
              </button>
              <button className="btn btn-outline-sm" onClick={() => { const i = units.findIndex(u => u.id === active.id); if (i < units.length - 1) openUnit(units[i + 1]) }} disabled={units.findIndex(u => u.id === active.id) === units.length - 1}>
                Next unit <ChevronRight size={13} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function bookOf(unitId, books) {
  return books.find(b => b.unitIds.includes(unitId))?.id
}
