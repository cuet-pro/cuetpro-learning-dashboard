import { useEffect, useMemo, useState } from 'react'
import {
  ChevronRight, ChevronDown, ChevronLeft, BookOpen, ArrowRight, ArrowLeft,
  Menu, Check, CheckCircle2, Circle, Info, ListChecks, Layers,
} from 'lucide-react'
import {
  getBsIndex, loadBsTopicNotes, sanitizeBsNotesHtml,
  readBsProgress, writeBsProgress, toggleBsTopicDone, bsDeepLink, consumeBsDeepLink,
} from '../lib/bsNotes'
import './englishNotes.css'
import './bsNotes.css'

const PRIO = { high: 'high', medium: 'med', low: 'low' }

/* Business Studies Notes — 2 books, 12 units, 83 topics. Same layout as the
   GAT and English notes: tree on the left, one topic's notes on the right. */
export default function BsNotes() {
  const idx = useMemo(() => getBsIndex(), [])
  const units = useMemo(() => idx.order.map(id => idx.units[id]), [idx])
  const books = useMemo(() => idx.books.map(b => ({ ...b, units: b.unitIds.map(id => idx.units[id]) })), [idx])
  const allTopics = useMemo(
    () => units.flatMap(u => u.topics.map(t => ({ ...t, unitId: u.id, unitTitle: u.title, unitLabel: u.unitLabel, unitNum: u.num }))),
    [units],
  )

  const [done, setDone] = useState(() => new Set(readBsProgress().done || []))
  const [view, setView] = useState('overview')
  const [activeId, setActiveId] = useState(null)
  const [openBooks, setOpenBooks] = useState(() => new Set(books.map(b => b.id)))
  const [openUnits, setOpenUnits] = useState(() => new Set())
  const [showTree, setShowTree] = useState(false)
  const [html, setHtml] = useState('')
  const [loading, setLoading] = useState(false)

  const active = allTopics.find(t => t.id === activeId)

  const openTopic = t => {
    const full = allTopics.find(x => x.id === t.id) || t
    setActiveId(full.id); setView('topic'); setShowTree(false); setLoading(true); setHtml('')
    setOpenBooks(s => new Set([...s, full.bookId || bookOf(full.unitId, books)]))
    setOpenUnits(s => new Set([...s, full.unitId]))
    loadBsTopicNotes(full.unitId, full.id).then(h => { setHtml(h); setLoading(false) })
    writeBsProgress({ done: [...done], last: full.id })
  }

  /* deep link > resume */
  useEffect(() => {
    const dl = bsDeepLink()
    if (dl) {
      consumeBsDeepLink()
      const t = allTopics.find(x => x.id === dl.topic)
      if (t) return openTopic(t)
    }
    const last = readBsProgress().last
    if (last) {
      const t = allTopics.find(x => x.id === last)
      if (t) openTopic(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleDone = () => {
    const now = toggleBsTopicDone(activeId)
    setDone(s => { const n = new Set(s); now ? n.add(activeId) : n.delete(activeId); return n })
  }

  const toggleBook = id => setOpenBooks(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  const toggleUnit = id => setOpenUnits(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })

  const flat = allTopics
  const ov = idx.overview

  return (
    <div className="en">
      <aside className={'en-tree' + (showTree ? ' open' : '')}>
        <div className="en-tree-head">
          <span className="en-group-label">CUET Business Studies · {done.size}/{flat.length}</span>
          <button className="en-tree-close" onClick={() => setShowTree(false)} aria-label="Close"><ChevronLeft size={16} /></button>
        </div>
        <button className={'en-chapter-row' + (view === 'overview' ? ' on' : '')} onClick={() => { setView('overview'); setShowTree(false) }}>
          <span className="en-ch-num"><Info size={14} /></span>
          <span className="en-ch-title">Overview</span>
        </button>

        {books.map(b => {
          const bOpen = openBooks.has(b.id)
          return (
            <div key={b.id} className="bs-book">
              <button className="en-chapter-row bs-book-row" onClick={() => toggleBook(b.id)} aria-expanded={bOpen}>
                <span className="en-ch-num"><Layers size={13} /></span>
                <span className="en-ch-title">{b.title}</span>
                <span className="en-ch-count">{b.units.length}</span>
                {bOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {bOpen && b.units.map(u => {
                const uOpen = openUnits.has(u.id)
                return (
                  <div className="en-chapter" key={u.id}>
                    <button className="en-chapter-row bs-unit-row" onClick={() => toggleUnit(u.id)} aria-expanded={uOpen}>
                      <span className="en-ch-num">{u.num}</span>
                      <span className="en-ch-title">{u.title}</span>
                      <span className={'bs-dot ' + PRIO[u.importance]} />
                      <span className="en-ch-count">{u.topics.length}</span>
                      {uOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                    {uOpen && (
                      <div className="en-topics">
                        {u.topics.map(t => (
                          <button key={t.id} className={'en-topic' + (activeId === t.id ? ' on' : '')} onClick={() => openTopic({ ...t, unitId: u.id })}>
                            <span className="en-t-num">{u.num}.{t.num}</span>
                            <span className="en-t-title">{t.sidebarLabel || t.title}</span>
                            {done.has(t.id) && <Check size={13} className="en-done-ic" />}
                            <span className={'en-pill ' + PRIO[t.importance]}>{t.importance.slice(0, 3).toUpperCase()}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )
        })}
      </aside>

      <div className="en-main">
        <button className="en-chapters-btn" onClick={() => setShowTree(true)}><Menu size={14} /> Units</button>

        {view === 'overview' ? (
          <BsOverview ov={ov} books={books} onOpen={u => openTopic({ ...u.topics[0], unitId: u.id })} onOpenUnit={u => { setOpenUnits(s => new Set([...s, u.id])); openTopic({ ...u.topics[0], unitId: u.id }) }} />
        ) : active ? (
          <>
            <nav className="en-breadcrumb">
              Business Studies <ChevronRight size={12} /> {active.unitLabel}: {active.unitTitle}
            </nav>
            <header className="en-head">
              <span className="en-chapter-chip">{active.unitLabel} · {active.unitTitle}</span>
              <h2 className="en-title">{active.title}</h2>
              <div className="en-chips">
                <span className={'en-pill ' + PRIO[active.importance]}>{active.importance.toUpperCase()} priority</span>
                <button className={'en-done-btn' + (done.has(activeId) ? ' on' : '')} onClick={toggleDone}>
                  {done.has(activeId) ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                  {done.has(activeId) ? 'Completed' : 'Mark done'}
                </button>
              </div>
            </header>

            <div className="en-tabs">
              <button className="on"><BookOpen size={14} /> Notes</button>
            </div>

            {loading
              ? <p className="muted-empty">Loading notes…</p>
              : <div className="bs-notes" dangerouslySetInnerHTML={{ __html: sanitizeBsNotesHtml(html) }} />}

            <div className="en-pager">
              <button
                className="btn btn-outline-sm"
                onClick={() => { const i = flat.findIndex(x => x.id === activeId); if (i > 0) openTopic(flat[i - 1]) }}
                disabled={flat.findIndex(x => x.id === activeId) <= 0}
              ><ArrowLeft size={13} /> Previous</button>
              <button className="btn btn-outline-sm" onClick={() => setView('overview')}>Overview</button>
              <button
                className="btn btn-outline-sm"
                onClick={() => { const i = flat.findIndex(x => x.id === activeId); if (i < flat.length - 1) openTopic(flat[i + 1]) }}
                disabled={flat.findIndex(x => x.id === activeId) === flat.length - 1}
              >Next <ArrowRight size={13} /></button>
            </div>
          </>
        ) : (
          <p className="muted-empty">Select a topic…</p>
        )}
      </div>
    </div>
  )
}

function bookOf(unitId, books) {
  return books.find(b => b.unitIds.includes(unitId))?.id
}

/* ── Overview ── */
function BsOverview({ ov, books, onOpenUnit }) {
  return (
    <div className="gat-ov">
      <header className="en-head">
        <span className="en-chapter-chip">CUET Class 12 · Paper Code 305</span>
        <h2 className="en-title">Business Studies</h2>
        <p className="en-subdesc">2 books · 12 units · 83 topics. Everything to know before you start.</p>
      </header>

      <div className="gat-stat-row">
        {ov.examFacts2026.map(f => (
          <div className="gat-stat" key={f.label}>
            <span className={f.tone === 'pos' ? 'pos' : f.tone === 'neg' ? 'neg' : ''}>{f.value}</span>
            <b>{f.label}</b>
          </div>
        ))}
      </div>
      <p className="gat-note" dangerouslySetInnerHTML={{ __html: ov.perQuestionNote }} />

      <h3 className="gat-h"><ListChecks size={15} /> Prep checklist</h3>
      <ul className="checklist">
        {ov.prepChecklist.map((c, i) => <li key={i} dangerouslySetInnerHTML={{ __html: c }} />)}
      </ul>

      <h3 className="gat-h"><BookOpen size={15} /> Units</h3>
      {books.map(b => (
        <div key={b.id} className="bs-ov-book">
          <div className="bs-ov-book-head">
            <b>{b.title}</b>
            <span>{b.units.length} units</span>
          </div>
          {b.units.map(u => (
            <button className="bs-ov-unit" key={u.id} onClick={() => onOpenUnit(u)}>
              <span className="bs-ov-num">{u.num}</span>
              <span className="bs-ov-title">{u.title}</span>
              <span className={'en-pill ' + PRIO[u.importance]}>{u.importance.slice(0, 3).toUpperCase()}</span>
              <span className="bs-ov-count">{u.topics.length} topics</span>
              <ChevronRight size={14} />
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}
