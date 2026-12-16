import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ChevronRight, ChevronDown, ChevronLeft, BookOpen, ArrowRight, ArrowLeft,
  Menu, Info, Printer, ExternalLink, X, ZoomIn, FileText, Grid3x3, Target,
} from 'lucide-react'
import {
  getPsychIndex, loadPsychChapter, sanitizePsychHtml, allTopics, priorityClass, priorityLabel,
  markTopicVisited, markTopicPracticeDone, psychDeepLink, consumePsychDeepLink, readPsychProgress,
  readRecall, setRecallMark,
} from '../lib/psychNotes'
import PsychPractice from './PsychPractice'
import './englishNotes.css'
import './psychPortal.css'
import './psychNotes.css'

const STARS = { high: 5, medium: 3, low: 1 }
const starsOf = t => STARS[t.importance] || 3
const dotsOn = s => Math.round((s / 5) * 9)
const dotTier = s => (s / 5 >= 0.7 ? 'dark' : s / 5 >= 0.4 ? 'mid' : 'light')

/* Psychology Notes — 1 book, 7 NCERT chapters, 62 topics, ported from the
   portal: overview (pattern / chapters / syllabus), chapter page (pattern /
   marked NCERT / cheat sheet with rapid recall) and topic page (notes / marked
   NCERT / practice). */
export default function PsychNotes() {
  const idx = useMemo(() => getPsychIndex(), [])
  const chapters = useMemo(() => idx.order.map(id => idx.chapters[id]), [idx])
  const topics = useMemo(() => allTopics(idx), [idx])

  const [route, setRoute] = useState({ view: 'overview', tab: 'pattern', chapterId: null, topicId: null })
  const [openCh, setOpenCh] = useState(() => new Set([chapters[0].id]))
  const [showTree, setShowTree] = useState(false)
  const [data, setData] = useState(null)          // loaded chapter payload
  const [loading, setLoading] = useState(false)
  const [fig, setFig] = useState(null)            // figure dialog
  const [fit, setFit] = useState(true)
  const mainRef = useRef(null)

  const chapter = chapters.find(c => c.id === route.chapterId) || null
  const topic = route.topicId ? topics.find(t => t.id === route.topicId) : null

  const loadChapter = cid => {
    if (!cid) { setData(null); return }
    setLoading(true)
    loadPsychChapter(cid).then(d => { setData(d); setLoading(false) })
  }

  useEffect(() => { loadChapter(route.chapterId) }, [route.chapterId])

  /* deep link, else resume */
  useEffect(() => {
    const dl = psychDeepLink()
    if (dl) {
      consumePsychDeepLink()
      const t = topics.find(x => x.id === dl.topic)
      if (t) { goTopic(t.chapterId, t.id, 'notes'); return }
    }
    const last = readPsychProgress().last
    const t = last && topics.find(x => x.id === last)
    if (t) goTopic(t.chapterId, t.id, 'notes')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const scrollTop = () => { if (mainRef.current) mainRef.current.scrollIntoView({ block: 'start' }) }

  const goOverview = tab => { setRoute({ view: 'overview', tab: tab || 'pattern', chapterId: null, topicId: null }); setShowTree(false); scrollTop() }
  const goChapter = (cid, tab) => {
    setRoute({ view: 'chapter', tab: tab || 'pattern', chapterId: cid, topicId: null })
    setOpenCh(s => new Set([...s, cid])); setShowTree(false); scrollTop()
  }
  const goTopic = (cid, tid, tab) => {
    setRoute({ view: 'topic', tab: tab || 'notes', chapterId: cid, topicId: tid })
    setOpenCh(s => new Set([...s, cid])); setShowTree(false)
    markTopicVisited(tid); scrollTop()
  }

  const pos = topic ? topics.findIndex(t => t.id === topic.id) : -1
  const prevTopic = pos > 0 ? topics[pos - 1] : null
  const nextTopic = pos >= 0 && pos < topics.length - 1 ? topics[pos + 1] : null

  /* figure zoom — figures inside the rendered notes html */
  const onNotesClick = e => {
    const btn = e.target.closest('figure.pn-fig button, figure.geo-fig button')
    if (!btn) return
    const img = btn.querySelector('img')
    const cap = btn.parentElement?.querySelector('figcaption')
    if (!img) return
    setFit(true)
    setFig({ src: img.getAttribute('src'), alt: img.getAttribute('alt') || '', caption: cap ? cap.innerText : '' })
  }

  useEffect(() => {
    if (!fig) return
    const onKey = e => { if (e.key === 'Escape') setFig(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [fig])

  /* figures that were not supplied: hide the broken image, keep the caption */
  const onNotesError = e => {
    if (e.target && e.target.tagName === 'IMG') {
      const fig = e.target.closest('figure')
      if (fig) fig.classList.add('ps-fig-missing')
    }
  }

  return (
    <div className="en ps-root">
      <aside className={'en-tree' + (showTree ? ' open' : '')}>
        <div className="en-tree-head">
          <span className="en-group-label">CUET Psychology</span>
          <button className="en-tree-close" onClick={() => setShowTree(false)} aria-label="Close"><ChevronLeft size={16} /></button>
        </div>

        <button className={'en-chapter-row' + (route.view === 'overview' ? ' on' : '')} onClick={() => goOverview('pattern')}>
          <span className="en-ch-num"><Info size={14} /></span>
          <span className="en-ch-title">Overview</span>
        </button>

        <div className="ps-book">
          <span className="ps-book-lbl">{idx.book.title}</span>
        </div>

        {chapters.map(c => {
          const open = openCh.has(c.id)
          return (
            <div className="en-chapter" key={c.id}>
              <button
                className={'en-chapter-row' + (route.chapterId === c.id && route.view === 'chapter' ? ' on' : '')}
                onClick={() => {
                  setOpenCh(s => { const n = new Set(s); n.has(c.id) ? n.delete(c.id) : n.add(c.id); return n })
                  if (!open) goChapter(c.id)
                }}
                aria-expanded={open}
                title={`CUET importance: ${priorityLabel(c.importance) === 'HIGH' ? 'High' : priorityLabel(c.importance) === 'MED' ? 'Medium' : 'Low'}`}
              >
                <span className="en-ch-num">{String(c.num).padStart(2, '0')}</span>
                <span className="en-ch-title">{c.title}</span>
                <span className={'ps-dot ' + priorityClass(c.importance)} />
                <span className="en-ch-count">{c.topics.length}</span>
                {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {open && (
                <div className="en-topics">
                  {c.topics.map(t => (
                    <button key={t.id} className={'en-topic' + (route.topicId === t.id ? ' on' : '')} onClick={() => goTopic(c.id, t.id, 'notes')}>
                      <span className="en-t-num">{c.num}.{t.num}</span>
                      <span className="en-t-title">{t.title}</span>
                      <span className={'en-pill ' + priorityClass(t.importance)}>{priorityLabel(t.importance)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </aside>

      <div className="en-main" ref={mainRef}>
        <button className="en-chapters-btn" onClick={() => setShowTree(true)}><Menu size={14} /> Chapters</button>

        {route.view === 'overview' && (
          <Overview idx={idx} chapters={chapters} tab={route.tab} setTab={t => goOverview(t)} openChapter={cid => goChapter(cid)} />
        )}

        {route.view === 'chapter' && chapter && (
          <ChapterPage
            idx={idx} chapter={chapter} data={data} loading={loading} tab={route.tab}
            setTab={t => goChapter(chapter.id, t)}
            openTopic={tid => goTopic(chapter.id, tid, 'notes')}
            onPrint={() => window.print()}
          />
        )}

        {route.view === 'topic' && topic && (
          <TopicPage
            idx={idx} chapter={chapter} topic={topic} data={data} loading={loading} tab={route.tab}
            setTab={t => goTopic(chapter.id, topic.id, t)}
            onNotesClick={onNotesClick}
            onNotesError={onNotesError}
            onPracticeDone={(c, t) => markTopicPracticeDone(topic.id, c, t)}
            goChapter={() => goChapter(chapter.id)}
            goOverview={() => goOverview('pattern')}
            prev={prevTopic} next={nextTopic}
            goTopic={t => goTopic(t.chapterId, t.id, 'notes')}
          />
        )}

        {route.view === 'topic' && !topic && <p className="muted-empty">Select a topic…</p>}
      </div>

      {fig && (
        <div className="ps-modal" role="dialog" aria-label={fig.alt || 'Figure'} onClick={() => setFig(null)}>
          <div className="ps-modal-box" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-bar">
              <button className="btn btn-outline-sm" onClick={() => setFit(f => !f)}>
                <ZoomIn size={13} /> {fit ? 'Actual size' : 'Fit to screen'}
              </button>
              <button className="btn btn-outline-sm" onClick={() => setFig(null)}><X size={13} /> Close</button>
            </div>
            <img src={fig.src} alt={fig.alt} className={fit ? 'fit' : 'actual'} />
            {fig.caption && <p className="ps-modal-cap">{fig.caption}</p>}
          </div>
        </div>
      )}
    </div>
  )
}

/* ── Overview ── */

function Overview({ idx, chapters, tab, setTab, openChapter }) {
  const h = idx.home
  return (
    <>
      <header className="en-head">
        <span className="en-chapter-chip">{idx.subject.kicker}</span>
        <h2 className="en-title">{idx.subject.title}</h2>
        <p className="en-subdesc">{idx.subject.subtitle}</p>
      </header>

      <div className="ps-tabs">
        <button className={tab === 'pattern' ? 'on' : ''} onClick={() => setTab('pattern')}>Pattern breakdown</button>
        <button className={tab === 'chapters' ? 'on' : ''} onClick={() => setTab('chapters')}>Chapters</button>
        <button className={tab === 'syllabus' ? 'on' : ''} onClick={() => setTab('syllabus')}>Syllabus</button>
      </div>

      {tab === 'pattern' && (
        <div className="ps-body">
          <p className="ps-note">{h.notes.pattern}</p>

          <h3 className="ps-h">Exam pattern</h3>
          <div className="ps-stats">
            {h.examPattern.map(f => (
              <div className="ps-stat" key={f.label}>
                <span className={f.tone === 'pos' ? 'pos' : f.tone === 'neg' ? 'neg' : ''}>{f.value}</span>
                <b>{f.label}</b>
              </div>
            ))}
          </div>

          <h3 className="ps-h">Question formats to practise</h3>
          <ul className="ps-list">
            {h.questionFormats.map((q, i) => <li key={i} dangerouslySetInnerHTML={{ __html: q }} />)}
          </ul>

          <h3 className="ps-h">A short prep checklist</h3>
          <ul className="ps-list">
            {h.prepChecklist.map((q, i) => <li key={i} dangerouslySetInnerHTML={{ __html: q }} />)}
          </ul>
        </div>
      )}

      {tab === 'chapters' && (
        <div className="ps-body">
          <p className="ps-note">{h.notes.chapters}</p>
          <div className="ps-legend">
            <span className="en-pill high">HIGH</span>
            <span className="en-pill med">MED</span>
            <span className="en-pill low">LOW</span>
          </div>
          <h3 className="ps-h">{idx.book.title} · {chapters.length} chapters</h3>
          {chapters.map(c => (
            <button className="ps-ov-ch" key={c.id} onClick={() => openChapter(c.id)}>
              <span className="ps-ov-num">{String(c.num).padStart(2, '0')}</span>
              <span className="ps-ov-title">{c.title}</span>
              <span className={'en-pill ' + priorityClass(c.importance)}>{priorityLabel(c.importance)}</span>
              <ChevronRight size={14} />
            </button>
          ))}
        </div>
      )}

      {tab === 'syllabus' && (
        <div className="ps-body">
          <p className="ps-note">{h.notes.syllabus}</p>
          <div className="ps-pdf">
            <iframe title="CUET Psychology syllabus" src={`/psych/${h.syllabusPdf}#navpanes=0&toolbar=1`} />
            <a className="btn btn-outline-sm" href={`/psych/${h.syllabusPdf}`} target="_blank" rel="noreferrer">
              <ExternalLink size={13} /> Open in new tab
            </a>
          </div>

          <h3 className="ps-h">NCERT Class 12 book vs CUET syllabus — is anything left out?</h3>
          <div className="ps-callout" dangerouslySetInnerHTML={{ __html: h.notes.syllabusBox }} />

          <h3 className="ps-h">Topic-by-topic verification</h3>
          <div className="ps-verify">
            <table>
              <thead><tr><th>Unit</th><th>Syllabus topic</th><th>Where to find it here</th></tr></thead>
              <tbody>
                {h.syllabusVerification.map(u => (
                  u.rows.map((r, i) => (
                    <tr key={u.unit + i}>
                      {i === 0 && (
                        <td rowSpan={u.rows.length} className="ps-unit">
                          <b>{u.unit}</b>
                          <span>{u.title}</span>
                          <em>{u.ncert}</em>
                        </td>
                      )}
                      <td>{r.syllabusTopic}</td>
                      <td className="ps-found">{r.foundIn}</td>
                    </tr>
                  ))
                ))}
              </tbody>
            </table>
          </div>
          <p className="ps-cap">{h.notes.verifyCaption}</p>
        </div>
      )}
    </>
  )
}

/* ── Chapter page ── */

function ChapterPage({ idx, chapter, data, loading, tab, setTab, openTopic, onPrint }) {
  const avg = chapter.topics.reduce((s, t) => s + starsOf(t), 0) / chapter.topics.length
  const tier = avg >= 3.5 ? 'High importance' : avg >= 2.5 ? 'Medium importance' : 'Low importance'
  const ranked = [...chapter.topics].sort((a, b) => starsOf(b) - starsOf(a))

  return (
    <>
      <nav className="en-breadcrumb">
        Psychology <ChevronRight size={12} /> {idx.book.title} <ChevronRight size={12} /> Ch. {chapter.num}
      </nav>
      <header className="en-head">
        <span className="en-chapter-chip">Chapter {chapter.num}</span>
        <h2 className="en-title">{chapter.title}</h2>
        <p className="en-subdesc">{chapter.desc}</p>
      </header>

      <div className="ps-tabs">
        <button className={tab === 'pattern' ? 'on' : ''} onClick={() => setTab('pattern')}>Pattern breakdown</button>
        <button className={tab === 'ncert' ? 'on' : ''} onClick={() => setTab('ncert')}>Marked NCERT</button>
        <button className={tab === 'cheat' ? 'on' : ''} onClick={() => setTab('cheat')}>Cheat sheet</button>
      </div>

      {tab === 'pattern' && (
        <div className="ps-body">
          <p className="ps-note">Priority rating, heat map, tips and difficulty notes below are our own editorial judgement to help you plan revision — not official CUET statistics. NTA does not publish chapter-wise or topic-wise data.</p>

          <div className="ps-cards2">
            <div className={'ps-prio ' + priorityClass(chapter.importance)}>
              <b>{tier}</b>
              <span>Priority rating</span>
            </div>
            <div className="ps-prio">
              <b>{chapter.topics.length}</b>
              <span>Subtopics to cover</span>
            </div>
          </div>

          <h3 className="ps-h">Topic heat map</h3>
          <div className="ps-heat">
            {ranked.map((t, i) => {
              const s = starsOf(t)
              return (
                <button className="ps-heat-row" key={t.id} onClick={() => openTopic(t.id)}>
                  <span className="ps-heat-rank">{i + 1}</span>
                  <span className="ps-heat-title">{t.title}</span>
                  <span className="ps-dots">
                    {Array.from({ length: 9 }).map((_, d) => (
                      <i key={d} className={d < dotsOn(s) ? 'on ' + dotTier(s) : ''} />
                    ))}
                  </span>
                  <span className="ps-heat-val">{s}</span>
                  <ChevronRight size={13} />
                </button>
              )
            })}
          </div>

          <h3 className="ps-h">Tips and tricks for this chapter</h3>
          {chapter.tips.map((t, i) => (
            <div className="ps-tip" key={i}><b>{t.title}</b><p>{t.detail}</p></div>
          ))}

          <h3 className="ps-h">Most difficult sections and questions</h3>
          {chapter.difficult.map((t, i) => (
            <div className="ps-tip hard" key={i}><b>{t.title}</b><p>{t.detail}</p></div>
          ))}
        </div>
      )}

      {tab === 'ncert' && (
        <div className="ps-body">
          <div className="ps-ncert">
            <b>Marked NCERT — {chapter.ncert.label}</b>
            <p>This lighter copy opens the chapter from the official NCERT website. Internet is needed, and that copy is not highlighted.</p>
            <a className="btn btn-outline-sm" href={chapter.ncert.src} target="_blank" rel="noreferrer">
              <FileText size={13} /> Open NCERT chapter PDF
            </a>
          </div>
        </div>
      )}

      {tab === 'cheat' && (
        loading || !data
          ? <p className="muted-empty">Loading cheat sheet…</p>
          : <CheatSheet chapter={chapter} data={data} onPrint={onPrint} />
      )}
    </>
  )
}

/* ── Cheat sheet + rapid recall ── */

function CheatSheet({ chapter, data, onPrint }) {
  const cs = data.cheatSheet
  return (
    <div className="ps-body">
      <div className="ps-cheat-head">
        <span className="ps-kicker-sm">Last-minute revision</span>
        <h3 className="ps-h-lg">Cheat sheet and mnemonics</h3>
        <p className="ps-note">{cs.subtitle}</p>
        <button className="btn btn-outline-sm" onClick={onPrint}><Printer size={13} /> Download PDF</button>
      </div>

      <div className="ps-cheat-print ps-content" dangerouslySetInnerHTML={{ __html: sanitizePsychHtml(cs.html) }} />

      <Recall chapterId={chapter.id} cards={data.rapidRecall || []} />

      <p className="ps-cap">{cs.footer}</p>
    </div>
  )
}

function Recall({ chapterId, cards }) {
  const [marks, setMarks] = useState(() => readRecall()[chapterId] || {})
  const [open, setOpen] = useState({})
  const [onlyAgain, setOnlyAgain] = useState(false)

  const mastered = cards.filter((_, i) => marks[i] === 'got').length
  const totalBlanks = cards.reduce((n, c) => n + (c.text.match(/\{[^}]+\}/g) || []).length, 0)
  const openBlanks = cards.reduce((n, c, i) => n + (open[i] || 0), 0)

  const setMark = (i, mark) => setMarks(setRecallMark(chapterId, i, mark))
  const revealAll = () => setOpen(Object.fromEntries(cards.map((c, i) => [i, (c.text.match(/\{[^}]+\}/g) || []).length])))
  const hideAll = () => setOpen({})
  const startOver = () => {
    Object.keys(marks).forEach(i => setRecallMark(chapterId, Number(i), marks[i]))
    setMarks({}); setOpen({}); setOnlyAgain(false)
  }

  const shown = cards.map((c, i) => ({ c, i })).filter(({ i }) => !onlyAgain || marks[i] === 'again')

  return (
    <section className="ps-recall">
      <h3 className="ps-h-lg">Quick revision: rapid recall</h3>
      <p className="ps-note">Say the hidden word aloud, tap the blank to check, then mark the card.</p>

      <div className="ps-recall-bar">
        <span className="ps-recall-count">
          {mastered === cards.length && cards.length > 0
            ? 'Chapter locked in'
            : `${mastered} of ${cards.length} cards mastered`}
          {' · '}
          {openBlanks} of {totalBlanks} blanks open
        </span>
        <span className="ps-meter"><i style={{ width: `${cards.length ? (mastered / cards.length) * 100 : 0}%` }} /></span>
      </div>

      <div className="ps-recall-tools">
        <button className="btn btn-outline-sm" onClick={revealAll}>Reveal all</button>
        <button className="btn btn-outline-sm" onClick={hideAll}>Hide all</button>
        <button className={'btn btn-outline-sm' + (onlyAgain ? ' on' : '')} onClick={() => setOnlyAgain(v => !v)}>Only “revise again”</button>
        <button className="btn btn-outline-sm" onClick={startOver}>Start over</button>
      </div>

      {shown.length === 0 && onlyAgain && <p className="muted-empty">No cards are marked “revise again” in this chapter.</p>}

      {shown.map(({ c, i }) => {
        const parts = c.text.split(/(\{[^}]+\})/g)
        let blankIdx = 0
        return (
          <article className={'ps-rr' + (marks[i] ? ' ' + marks[i] : '')} key={i}>
            <div className="ps-rr-top">
              <span className="ps-rr-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="ps-rr-tag">{c.tag}</span>
            </div>
            <p className="ps-rr-text">
              {parts.map((p, k) => {
                if (!p.startsWith('{')) return <span key={k}>{p}</span>
                const word = p.slice(1, -1)
                const idx = blankIdx++
                const isOpen = (open[i] || 0) > idx
                return (
                  <button key={k} className={'ps-blank' + (isOpen ? ' on' : '')} aria-label="Hidden answer, tap to reveal"
                    onClick={() => setOpen(o => ({ ...o, [i]: (o[i] || 0) > idx ? idx : idx + 1 }))}>
                    {isOpen ? word : '____'}
                  </button>
                )
              })}
            </p>
            <div className="ps-rr-marks">
              <button className={'ps-mark' + (marks[i] === 'got' ? ' on' : '')} onClick={() => setMark(i, 'got')}>I knew it</button>
              <button className={'ps-mark' + (marks[i] === 'again' ? ' on' : '')} onClick={() => setMark(i, 'again')}>Revise again</button>
            </div>
          </article>
        )
      })}
    </section>
  )
}

/* ── Topic page ── */

function TopicPage({ idx, chapter, topic, data, loading, tab, setTab, onNotesClick, onNotesError, onPracticeDone, goChapter, goOverview, prev, next, goTopic }) {
  const t = data?.topics?.[topic.id]
  return (
    <>
      <nav className="en-breadcrumb">
        <button className="ps-crumb" onClick={goOverview}>Psychology</button> <ChevronRight size={12} />
        <button className="ps-crumb" onClick={goChapter}>{idx.book.title}</button> <ChevronRight size={12} />
        <button className="ps-crumb" onClick={goChapter}>Ch. {chapter.num}</button> <ChevronRight size={12} />
        {topic.title}
      </nav>
      <header className="en-head">
        <span className="en-chapter-chip">Chapter {chapter.num} · {chapter.title}</span>
        <h2 className="en-title">{topic.title}</h2>
        <div className="en-chips">
          <span className={'en-pill ' + priorityClass(topic.importance)}>{priorityLabel(topic.importance)} priority</span>
        </div>
      </header>

      <div className="ps-tabs">
        <button className={tab === 'notes' ? 'on' : ''} onClick={() => setTab('notes')}>Notes</button>
        <button className={tab === 'ncert' ? 'on' : ''} onClick={() => setTab('ncert')}>Marked NCERT</button>
        <button className={tab === 'practice' ? 'on' : ''} onClick={() => setTab('practice')}>Practice</button>
      </div>

      {tab === 'notes' && (
        loading || !t
          ? <p className="muted-empty">Loading notes…</p>
          : <div className="ps-notes ps-content" onClick={onNotesClick} onErrorCapture={onNotesError} dangerouslySetInnerHTML={{ __html: sanitizePsychHtml(t.notesHtml) }} />
      )}

      {tab === 'ncert' && (
        <div className="ps-body">
          <div className="ps-ncert">
            <b>Marked NCERT — {topic.title}</b>
            <p>This lighter copy opens the chapter from the official NCERT website. Internet is needed, and that copy is not highlighted.</p>
            <a className="btn btn-outline-sm" href={chapter.ncert.src} target="_blank" rel="noreferrer">
              <FileText size={13} /> Open NCERT chapter PDF
            </a>
          </div>
        </div>
      )}

      {tab === 'practice' && (
        loading || !t
          ? <p className="muted-empty">Loading practice…</p>
          : <div className="ps-body"><PsychPractice topic={{ ...topic, quiz: t.quiz, flashcards: t.flashcards, match: t.match }} onPracticeDone={onPracticeDone} /></div>
      )}

      <div className="en-pager">
        <button className="btn btn-outline-sm" onClick={() => prev && goTopic(prev)} disabled={!prev}>
          <ArrowLeft size={13} /> Previous topic
        </button>
        <button className="btn btn-outline-sm" onClick={goChapter}>Chapter</button>
        <button className="btn btn-outline-sm" onClick={() => next && goTopic(next)} disabled={!next}>
          Next topic <ArrowRight size={13} />
        </button>
      </div>
    </>
  )
}
