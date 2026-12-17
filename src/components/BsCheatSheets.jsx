import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, ChevronDown, ChevronLeft, Menu, Printer, Layers } from 'lucide-react'
import { getBsV2Index, loadBsV2Unit, sanitizeBsHtml, roman, IMP_LABEL, impTier } from '../lib/bsNotesV2'
import './englishNotes.css'
import './bsPortal.css'
import './bsNotesV2.css'

/* Cheat Sheets widget — renders the portal's own cheat-sheet HTML per unit
   (src/data/bsNotesV2), so headings, index and wording match the source
   dashboard exactly instead of a hand-rebuilt copy. */
export default function BsCheatSheets() {
  const idx = useMemo(() => getBsV2Index(), [])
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
    loadBsV2Unit(unitId).then(u => { if (alive) { setUnit(u); setLoading(false) } })
    return () => { alive = false }
  }, [unitId])

  const chapter = chapters.find(c => c.id === unitId)
  const html = useMemo(() => buildSheet(unit), [unit])

  return (
    <div className="en bs-root">
      <aside className={'en-tree' + (showTree ? ' open' : '')}>
        <div className="en-tree-head">
          <span className="en-group-label">Business Studies cheat sheets · {chapters.length} units</span>
          <button className="en-tree-close" onClick={() => setShowTree(false)} aria-label="Close"><ChevronLeft size={16} /></button>
        </div>
        {idx.books.map(b => {
          const open = openBooks.has(b.id)
          const list = b.chapterIds.map(id => chapters.find(c => c.id === id)).filter(Boolean)
          return (
            <div key={b.id} className="bs-book">
              <button className="en-chapter-row bs-book-row" aria-expanded={open}
                onClick={() => setOpenBooks(s => { const n = new Set(s); n.has(b.id) ? n.delete(b.id) : n.add(b.id); return n })}>
                <span className="en-ch-num"><Layers size={13} /></span>
                <span className="en-ch-title">{b.title}</span>
                <span className="en-ch-count">{list.length}</span>
                {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {open && list.map(c => (
                <button
                  key={c.id}
                  className={'en-topic' + (unitId === c.id ? ' on' : '')}
                  onClick={() => { setUnitId(c.id); setShowTree(false) }}
                  title={`${c.title} — ${IMP_LABEL[c.importance] || ''}`}
                >
                  <span className="en-t-num">{roman(c.num)}</span>
                  <span className="en-t-title">{c.title}</span>
                  <span className={'en-pill ' + impTier(c.importance)}>{(c.importance || 'med').slice(0, 3).toUpperCase()}</span>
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
            <div className="bs-cheat-head">
              <div>
                <span className="en-chapter-chip">Last-minute revision</span>
                <h2 className="en-title">Unit {roman(chapter.num)}: {chapter.title}</h2>
                <p className="bs-note">Everything on one scroll — key facts, memory tricks and the glossary for “{chapter.title}”. Read this the night before the exam.</p>
              </div>
              <button className="btn btn-outline-sm" onClick={() => window.print()}><Printer size={13} /> Download PDF</button>
            </div>
            {loading
              ? <p className="muted-empty">Loading cheat sheet…</p>
              : <div className="bs-content"><div className="bs-cheat-print cs" dangerouslySetInnerHTML={{ __html: html }} /></div>}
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

function buildSheet(unit) {
  if (!unit) return ''
  let out = sanitizeBsHtml(unit.cheatSheetHtml || '')
  const chips = (unit.terms || []).map(t => `<span>${t[0]}</span>`).join('')
  if (chips && out.includes('cs-chips')) out = out.replace(/<div class="cs-chips"[^>]*>/, m => m + chips)
  const rows = unit.timeline || []
  if (rows.length) {
    const table = '<h3>Important dates, laws and thinkers</h3><div class="ex-table"><table><thead><tr><th>Date / Year</th><th>Event / Law</th><th>Key person / body</th></tr></thead><tbody>'
      + rows.map(t => `<tr><td>${t[0]}</td><td>${t[1]}</td><td>${t[2] || '—'}</td></tr>`).join('')
      + '</tbody></table></div>'
    out = out.includes('cs-dates')
      ? out.replace(/<div class="cs-dates"[^>]*><\/div>/, `<div class="cs-dates">${table}</div>`)
      : out + table
  }
  return out
}
