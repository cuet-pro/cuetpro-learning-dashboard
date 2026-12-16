import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, ChevronLeft, Menu, Printer, ArrowLeft, Info } from 'lucide-react'
import { getPsychIndex, sanitizePsychHtml, priorityClass, priorityLabel } from '../lib/psychNotes'
import { fetchCheatSheet } from '../lib/content'
import './englishNotes.css'
import './psychPortal.css'
import './psychNotes.css'

/* Psychology cheat sheets — one per NCERT chapter (cheat_sheets 601–607), same
   shape as the GAT widget: chapter tree left, sheet right, print to PDF. */
export default function PsychCheatSheets() {
  const idx = useMemo(() => getPsychIndex(), [])
  const chapters = useMemo(
    () => idx.order.map((id, i) => ({ ...idx.chapters[id], num: 600 + i + 1 })),
    [idx],
  )

  const [active, setActive] = useState(chapters[0])
  const [html, setHtml] = useState('')
  const [busy, setBusy] = useState(false)
  const [showTree, setShowTree] = useState(false)

  useEffect(() => {
    if (!active) return
    let alive = true
    setBusy(true); setHtml('')
    fetchCheatSheet(active.num).then(({ data }) => {
      if (alive) { setHtml(data?.html || ''); setBusy(false) }
    })
    return () => { alive = false }
  }, [active])

  const pos = chapters.findIndex(c => c.id === active?.id)
  const open = c => { setActive(c); setShowTree(false) }

  return (
    <div className="en">
      <aside className={'en-tree' + (showTree ? ' open' : '')}>
        <div className="en-tree-head">
          <span className="en-group-label">Psychology cheat sheets</span>
          <button className="en-tree-close" onClick={() => setShowTree(false)} aria-label="Close"><ChevronLeft size={16} /></button>
        </div>
        <div className="ps-book"><span className="ps-book-lbl">{idx.book.title}</span></div>

        {chapters.map(c => (
          <button
            key={c.id}
            className={'en-topic' + (active?.id === c.id ? ' on' : '')}
            onClick={() => open(c)}
          >
            <span className="en-t-num">{String(c.num - 600).padStart(2, '0')}</span>
            <span className="en-t-title">{c.title}</span>
            <span className={'ps-dot ' + priorityClass(c.importance)} />
            <span className={'en-pill ' + priorityClass(c.importance)}>{priorityLabel(c.importance)}</span>
          </button>
        ))}
      </aside>

      <div className="en-main">
        <button className="en-chapters-btn" onClick={() => setShowTree(true)}><Menu size={14} /> Chapters</button>

        {active && (
          <>
            <nav className="en-breadcrumb">Psychology <ChevronRight size={12} /> Cheat sheets</nav>
            <header className="en-head">
              <span className="en-chapter-chip">Chapter {active.num - 600}</span>
              <h2 className="en-title">{active.title}</h2>
              <div className="en-chips">
                <span className={'en-pill ' + priorityClass(active.importance)}>{priorityLabel(active.importance)} priority</span>
                <button className="btn btn-outline-sm" onClick={() => window.print()}><Printer size={13} /> Download PDF</button>
              </div>
            </header>

            {busy
              ? <p className="muted-empty">Loading cheat sheet…</p>
              : <div className="ps-cheat-print ps-content" dangerouslySetInnerHTML={{ __html: sanitizePsychHtml(html) }} />}

            <div className="en-pager">
              <button className="btn btn-outline-sm" onClick={() => pos > 0 && open(chapters[pos - 1])} disabled={pos <= 0}>
                <ArrowLeft size={13} /> Previous chapter
              </button>
              <button className="btn btn-outline-sm" onClick={() => pos < chapters.length - 1 && open(chapters[pos + 1])} disabled={pos === chapters.length - 1}>
                Next chapter <ChevronRight size={13} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
