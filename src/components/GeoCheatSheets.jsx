import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, ChevronDown, ChevronLeft, Menu, Printer, Layers } from 'lucide-react'
import { getGeoIndex, sanitizeGeoHtml, tierOf, tierLabel, tierClass } from '../lib/geoNotes'
import cheats from '../data/geoNotes/cheats.json'
import './englishNotes.css'
import './geoPortal.css'
import './geoNotes.css'
import './geoCheats.css'

/* Cheat Sheets — one sheet per chapter, rendered from the portal's own
   cheatSheetHtml (src/data/geoNotes/cheats.json). */
export default function GeoCheatSheets() {
  const printUnit = new URLSearchParams(window.location.search).get('printUnit')
  if (printUnit) return <PrintDoc chapterId={printUnit} />

  const idx = useMemo(() => getGeoIndex(), [])
  const chapters = idx.chapters
  const [chapterId, setChapterId] = useState(chapters[0]?.id || null)
  const [showTree, setShowTree] = useState(false)
  const [openBooks, setOpenBooks] = useState(() => new Set(idx.books.map(b => b.id)))

  const chapter = chapters.find(c => c.id === chapterId)
  const html = chapter ? sanitizeGeoHtml(cheats[chapter.id] || '') : ''

  const openPrint = () => {
    const q = new URLSearchParams(window.location.search)
    q.set('tool', 'cheats')
    q.set('printUnit', chapterId)
    window.open(`${window.location.pathname}?${q.toString()}`, '_blank', 'noopener')
  }

  return (
    <div className="en geo-root">
      <aside className={'en-tree' + (showTree ? ' open' : '')}>
        <div className="en-tree-head">
          <span className="en-group-label">Geography cheat sheets · {chapters.length} chapters</span>
          <button className="en-tree-close" onClick={() => setShowTree(false)} aria-label="Close"><ChevronLeft size={16} /></button>
        </div>
        {idx.books.map(b => {
          const open = openBooks.has(b.id)
          const list = b.chapterIds.map(id => chapters.find(c => c.id === id)).filter(Boolean)
          return (
            <div key={b.id} className="geo-book">
              <button className="en-chapter-row geo-book-row" aria-expanded={open}
                onClick={() => setOpenBooks(s => { const n = new Set(s); n.has(b.id) ? n.delete(b.id) : n.add(b.id); return n })}>
                <span className="en-ch-num"><Layers size={13} /></span>
                <span className="en-ch-title">{b.title}</span>
                <span className="en-ch-count">{list.length}</span>
                {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {open && list.map(c => (
                <button key={c.id} className={'en-topic' + (chapterId === c.id ? ' on' : '')}
                  onClick={() => { setChapterId(c.id); setShowTree(false) }}
                  title={`${c.title} — ${tierLabel(tierOf(c.id))}`}>
                  <span className="en-t-num">{c.num}</span>
                  <span className="en-t-title">{c.title}</span>
                  <span className={'en-pill ' + tierClass(tierOf(c.id))}>{tierOf(c.id).slice(0, 3).toUpperCase()}</span>
                </button>
              ))}
            </div>
          )
        })}
      </aside>

      <div className="en-main">
        <button className="en-chapters-btn" onClick={() => setShowTree(true)}><Menu size={14} /> Chapters</button>
        {chapter && (
          <>
            <div className="geo-cheat-head">
              <div>
                <h2 className="en-title">Book {chapter.book === 'b1' ? 1 : 2} · Ch {chapter.num} — {chapter.title}</h2>
                <p className="geo-note">The whole chapter on one scroll — formulas, must-remember numbers, mnemonics, glossary and a one-minute revision. For explanations, open the chapter notes.</p>
              </div>
              <button className="btn btn-outline-sm" onClick={openPrint}>
                <Printer size={13} /> Download PDF
              </button>
            </div>

            {html
              ? <div className="geo-content geo-cheat" dangerouslySetInnerHTML={{ __html: html }} />
              : <p className="muted-empty">No cheat sheet saved for this chapter.</p>}

            <div className="en-pager">
              <button className="btn btn-outline-sm" onClick={() => setChapterId(neighbour(chapters, chapterId, -1))}>
                <ChevronLeft size={13} /> Previous chapter
              </button>
              <button className="btn btn-outline-sm" onClick={() => setChapterId(neighbour(chapters, chapterId, 1))}>
                Next chapter <ChevronRight size={13} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

/* print-only document: ?tool=cheats&printUnit=b1c1 renders just the sheet */
function PrintDoc({ chapterId }) {
  const idx = useMemo(() => getGeoIndex(), [])
  const chapter = idx.chapters.find(c => c.id === chapterId)
  const html = sanitizeGeoHtml(cheats[chapterId] || '')

  useEffect(() => {
    document.body.classList.add('geo-print-mode')
    document.documentElement.style.setProperty('--geo-print-title',
      chapter ? `CUET Pro — Geography · Book ${chapter.book === 'b1' ? 1 : 2}, Chapter ${chapter.num}: ${chapter.title}` : '')
    const t = setTimeout(() => window.print(), 700)
    return () => { clearTimeout(t); document.body.classList.remove('geo-print-mode') }
  }, [chapter])

  if (!chapter) return <p className="muted-empty">Unknown chapter.</p>
  return (
    <div className="geo-print-doc">
      <div className="geo-print-head">
        <span>CUET Pro · Geography</span>
        <b>Book {chapter.book === 'b1' ? 1 : 2} · Chapter {chapter.num} — {chapter.title}</b>
      </div>
      <div className="geo-content geo-cheat" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}

function neighbour(list, id, dir) {
  const i = list.findIndex(c => c.id === id)
  const next = list[i + dir]
  return next ? next.id : id
}
