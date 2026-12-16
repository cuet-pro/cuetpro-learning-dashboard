import { useEffect, useMemo, useState } from 'react'
import {
  ChevronRight, ChevronDown, ChevronLeft, BookOpen, ArrowRight, ArrowLeft,
  Menu, Check, CheckCircle2, Circle, Info, ListChecks, Layers,
} from 'lucide-react'
import {
  getPsychIndex, loadPsychTopicNotes, sanitizePsychNotesHtml,
  readPsychProgress, writePsychProgress, togglePsychTopicDone, psychDeepLink, consumePsychDeepLink,
} from '../lib/psychNotes'
import './englishNotes.css'
import './psychNotes.css'

const PRIO = { high: 'high', medium: 'med', low: 'low' }

/* Psychology Notes — 9 NCERT chapters, 47 topics. Same layout as GAT, English
   and Business Studies: chapter tree left, one topic's notes right. */
export default function PsychNotes() {
  const idx = useMemo(() => getPsychIndex(), [])
  const chapters = useMemo(() => idx.order.map(id => idx.chapters[id]), [idx])
  const allTopics = useMemo(
    () => chapters.flatMap(c => c.topics.map(t => ({ ...t, chapterId: c.id, chapterTitle: c.title, chapterNo: c.no }))),
    [chapters],
  )

  const [done, setDone] = useState(() => new Set(readPsychProgress().done || []))
  const [view, setView] = useState('overview')
  const [activeId, setActiveId] = useState(null)
  const [openCh, setOpenCh] = useState(() => new Set(chapters.map(c => c.id)))
  const [showTree, setShowTree] = useState(false)
  const [html, setHtml] = useState('')
  const [loading, setLoading] = useState(false)

  const active = allTopics.find(t => t.id === activeId)

  const openTopic = t => {
    const full = allTopics.find(x => x.id === t.id) || t
    setActiveId(full.id); setView('topic'); setShowTree(false); setLoading(true); setHtml('')
    setOpenCh(s => new Set([...s, full.chapterId]))
    loadPsychTopicNotes(full.chapterId, full.id).then(h => { setHtml(h); setLoading(false) })
    writePsychProgress({ done: [...done], last: full.id })
  }

  useEffect(() => {
    const dl = psychDeepLink()
    if (dl) {
      consumePsychDeepLink()
      const t = allTopics.find(x => x.id === dl.topic)
      if (t) return openTopic(t)
    }
    const last = readPsychProgress().last
    if (last) {
      const t = allTopics.find(x => x.id === last)
      if (t) openTopic(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleDone = () => {
    const now = togglePsychTopicDone(activeId)
    setDone(s => { const n = new Set(s); now ? n.add(activeId) : n.delete(activeId); return n })
  }

  const toggleChapter = id => setOpenCh(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })

  const ov = idx.overview
  const flat = allTopics
  const pos = activeId ? flat.findIndex(x => x.id === activeId) : -1

  return (
    <div className="en">
      <aside className={'en-tree' + (showTree ? ' open' : '')}>
        <div className="en-tree-head">
          <span className="en-group-label">CUET Psychology · {done.size}/{flat.length}</span>
          <button className="en-tree-close" onClick={() => setShowTree(false)} aria-label="Close"><ChevronLeft size={16} /></button>
        </div>
        <button className={'en-chapter-row' + (view === 'overview' ? ' on' : '')} onClick={() => { setView('overview'); setShowTree(false) }}>
          <span className="en-ch-num"><Info size={14} /></span>
          <span className="en-ch-title">Overview</span>
        </button>

        {chapters.map(c => {
          const open = openCh.has(c.id)
          return (
            <div className="en-chapter" key={c.id}>
              <button className="en-chapter-row" onClick={() => toggleChapter(c.id)} aria-expanded={open}>
                <span className="en-ch-num">{String(c.no).padStart(2, '0')}</span>
                <span className="en-ch-title">{c.title}</span>
                <span className={'pn-dot ' + PRIO[c.importance]} />
                <span className="en-ch-count">{c.topics.length}</span>
                {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {open && (
                <div className="en-topics">
                  {c.topics.map(t => (
                    <button key={t.id} className={'en-topic' + (activeId === t.id ? ' on' : '')} onClick={() => openTopic({ ...t, chapterId: c.id })}>
                      <span className="en-t-num">{c.no}.{t.no}</span>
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
      </aside>

      <div className="en-main">
        <button className="en-chapters-btn" onClick={() => setShowTree(true)}><Menu size={14} /> Chapters</button>

        {view === 'overview' ? (
          <>
            <header className="en-head">
              <span className="en-chapter-chip">CUET Class 12 · Paper Code 311</span>
              <h2 className="en-title">Psychology</h2>
              <p className="en-subdesc">9 chapters · {flat.length} topics. Theories, names and definitions — the things CUET actually asks.</p>
            </header>

            <div className="pn-stats">
              {ov.examFacts2026.map(f => (
                <div className="pn-stat" key={f.label}>
                  <span className={f.tone === 'pos' ? 'pos' : f.tone === 'neg' ? 'neg' : ''}>{f.value}</span>
                  <b>{f.label}</b>
                </div>
              ))}
            </div>
            <p className="pn-note" dangerouslySetInnerHTML={{ __html: ov.perQuestionNote }} />

            <h3 className="pn-h"><ListChecks size={15} /> How to use these notes</h3>
            <ul className="checklist">
              {ov.prepChecklist.map((c, i) => <li key={i} dangerouslySetInnerHTML={{ __html: c }} />)}
            </ul>

            <h3 className="pn-h"><Layers size={15} /> Chapters</h3>
            {chapters.map(c => (
              <button className="pn-ov-ch" key={c.id} onClick={() => openTopic({ ...c.topics[0], chapterId: c.id })}>
                <span className="pn-ov-num">{String(c.no).padStart(2, '0')}</span>
                <span className="pn-ov-title">{c.title}</span>
                <span className={'en-pill ' + PRIO[c.importance]}>{c.importance.slice(0, 3).toUpperCase()}</span>
                <span className="pn-ov-count">{c.topics.length} topics</span>
                <ChevronRight size={14} />
              </button>
            ))}
          </>
        ) : active ? (
          <>
            <nav className="en-breadcrumb">
              Psychology <ChevronRight size={12} /> Chapter {active.chapterNo}: {active.chapterTitle}
            </nav>
            <header className="en-head">
              <span className="en-chapter-chip">Chapter {active.chapterNo} · {active.chapterTitle}</span>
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
              : <div className="pn-notes" dangerouslySetInnerHTML={{ __html: sanitizePsychNotesHtml(html) }} />}

            <div className="en-pager">
              <button className="btn btn-outline-sm" onClick={() => pos > 0 && openTopic(flat[pos - 1])} disabled={pos <= 0}>
                <ArrowLeft size={13} /> Previous
              </button>
              <button className="btn btn-outline-sm" onClick={() => setView('overview')}>Overview</button>
              <button className="btn btn-outline-sm" onClick={() => pos >= 0 && pos < flat.length - 1 && openTopic(flat[pos + 1])} disabled={pos === flat.length - 1}>
                Next <ArrowRight size={13} />
              </button>
            </div>
          </>
        ) : (
          <p className="muted-empty">Select a topic…</p>
        )}
      </div>
    </div>
  )
}
