import { useEffect, useMemo, useState } from 'react'
import {
  ChevronRight, ChevronDown, ChevronLeft, ArrowRight, ArrowLeft, Menu, Check,
  CheckCircle2, Circle, Layers, ExternalLink, Printer, RotateCcw, Info,
} from 'lucide-react'
import {
  getAccIndex, loadAccUnit, inxFmt, inxMoney, inxNum, inxAc, sanitizeAccHtml,
  readingTime, INX_PAL,
} from '../lib/accNotes'
import { ACC_LABS } from '../lib/accLabs'
import './englishNotes.css'
import './accPortal.css'
import './accNotes.css'

const PROGRESS_KEY = 'cp_acc_notes'
const INX_KEY = 'cp_acc_inx'
const readJson = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) || f } catch { return f } }
const writeJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* ignore */ } }
const IMP_LABEL = { high: 'High importance', medium: 'Medium importance', low: 'Low importance' }
const impTier = imp => (imp === 'high' ? 'high' : imp === 'low' ? 'low' : 'med')

export default function AccNotes() {
  const printUnit = new URLSearchParams(window.location.search).get('printUnit')
  if (printUnit) return <PrintDoc unitId={printUnit} />
  return <AccNotesApp />
}

/* print-only document: ?printUnit=b1c4 renders just the cheat sheet and opens the dialog */
function PrintDoc({ unitId }) {
  const idx = useMemo(() => getAccIndex(), [])
  const chapter = idx.chapters.find(c => c.id === unitId)
  const [unit, setUnit] = useState(null)
  useEffect(() => { loadAccUnit(unitId).then(setUnit) }, [unitId])
  useEffect(() => {
    document.body.classList.add('acc-print-mode')
    return () => document.body.classList.remove('acc-print-mode')
  }, [])
  useEffect(() => {
    if (!unit || !chapter) return
    const t = setTimeout(() => window.print(), 600)
    return () => clearTimeout(t)
  }, [unit, chapter])
  if (!chapter) return null
  if (!unit) return <p className="muted-empty">Preparing the cheat sheet…</p>
  return (
    <div className="acc-print-doc">
      <div className="acc-print-head">CUET Pro — Accountancy · Unit {chapter.unitRoman}: {chapter.title}</div>
      <CheatSheet chapter={chapter} unit={unit} printMode />
    </div>
  )
}

function AccNotesApp() {
  const idx = useMemo(() => getAccIndex(), [])
  const chapters = idx.chapters
  const [unitId, setUnitId] = useState(null)
  const [topicId, setTopicId] = useState(null)
  const [tab, setTab] = useState('breakdown')
  const [unit, setUnit] = useState(null)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(() => new Set(readJson(PROGRESS_KEY, {}).done || []))
  const [showTree, setShowTree] = useState(false)
  const [openBooks, setOpenBooks] = useState(() => new Set(idx.books.map(b => b.id)))
  const [openUnits, setOpenUnits] = useState(() => new Set())

  const chapter = chapters.find(c => c.id === unitId) || null
  const topic = chapter ? chapter.topics.find(t => t.id === topicId) || null : null
  const flat = useMemo(() => chapters.flatMap(c => c.topics.map(t => ({ ...t, unitId: c.id }))), [chapters])

  useEffect(() => {
    if (!unitId) { setUnit(null); return }
    let alive = true
    setLoading(true)
    loadAccUnit(unitId).then(u => { if (alive) { setUnit(u); setLoading(false) } })
    return () => { alive = false }
  }, [unitId])

  const goOverview = () => { setUnitId(null); setTopicId(null); setShowTree(false) }
  const goUnit = (id, nextTab = 'breakdown') => {
    setUnitId(id); setTopicId(null); setTab(nextTab); setShowTree(false)
    setOpenUnits(s => new Set([...s, id]))
    const c = chapters.find(x => x.id === id)
    if (c) setOpenBooks(s => new Set([...s, c.book]))
  }
  const goTopic = (unitId2, tid) => {
    setUnitId(unitId2); setTopicId(tid); setTab('notes'); setShowTree(false)
    setOpenUnits(s => new Set([...s, unitId2]))
    const c = chapters.find(x => x.id === unitId2)
    if (c) setOpenBooks(s => new Set([...s, c.book]))
  }

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const wanted = q.get('topic')
    const hit = wanted ? flat.find(t => t.id === wanted) : null
    if (hit) { goTopic(hit.unitId, hit.id); return }
    const last = readJson(PROGRESS_KEY, {}).last
    const res = last ? flat.find(t => t.id === last) : null
    if (res) goTopic(res.unitId, res.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleDone = id => {
    const next = new Set(done)
    next.has(id) ? next.delete(id) : next.add(id)
    setDone(next)
    writeJson(PROGRESS_KEY, { ...readJson(PROGRESS_KEY, {}), done: [...next], last: id })
  }
  const step = dir => {
    if (!topic) return
    const i = flat.findIndex(t => t.id === topic.id)
    const nxt = flat[i + dir]
    if (nxt) goTopic(nxt.unitId, nxt.id)
  }

  return (
    <div className="en acc-root">
      <aside className={'en-tree' + (showTree ? ' open' : '')}>
        <div className="en-tree-head">
          <span className="en-group-label">CUET Accountancy · {done.size}/{flat.length}</span>
          <button className="en-tree-close" onClick={() => setShowTree(false)} aria-label="Close"><ChevronLeft size={16} /></button>
        </div>
        <button className={'en-chapter-row' + (!unitId ? ' on' : '')} onClick={goOverview}>
          <span className="en-ch-num"><Info size={14} /></span>
          <span className="en-ch-title">Overview</span>
        </button>

        {idx.books.map(b => {
          const bOpen = openBooks.has(b.id)
          const list = b.chapterIds.map(id => chapters.find(c => c.id === id)).filter(Boolean)
          return (
            <div key={b.id} className="acc-book">
              <button className="en-chapter-row acc-book-row" aria-expanded={bOpen}
                onClick={() => setOpenBooks(s => { const n = new Set(s); n.has(b.id) ? n.delete(b.id) : n.add(b.id); return n })}>
                <span className="en-ch-num"><Layers size={13} /></span>
                <span className="en-ch-title">{b.title}</span>
                <span className="en-ch-count">{list.length}</span>
                {bOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {bOpen && list.map(c => {
                const uOpen = openUnits.has(c.id)
                return (
                  <div className="en-chapter" key={c.id}>
                    <button className={'en-chapter-row acc-unit-row' + (unitId === c.id && !topicId ? ' on' : '')}
                      aria-expanded={uOpen}
                      onClick={() => { setOpenUnits(s => { const n = new Set(s); n.has(c.id) ? n.delete(c.id) : n.add(c.id); return n }); goUnit(c.id) }}>
                      <span className="en-ch-num">{c.unitRoman}</span>
                      <span className="en-ch-title">{c.title}</span>
                      <span className={'acc-dot ' + impTier(c.importance)} />
                      <span className="en-ch-count">{c.topics.length}</span>
                      {uOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                    {uOpen && (
                      <div className="en-topics">
                        {c.topics.map(t => (
                          <button key={t.id} className={'en-topic' + (topicId === t.id ? ' on' : '')}
                            onClick={() => goTopic(c.id, t.id)}
                            title={`${t.title} — ${IMP_LABEL[t.importance] || ''}`}>
                            <span className="en-t-num">{c.unitRoman}.{t.num}</span>
                            <span className="en-t-title">{t.sidebarLabel || t.title}</span>
                            {done.has(t.id) && <Check size={13} className="en-done-ic" />}
                            <span className={'en-pill ' + impTier(t.importance)}>{(t.importance || 'med').slice(0, 3).toUpperCase()}</span>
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

        {!unitId && <Overview idx={idx} onOpenUnit={goUnit} onOpenTopic={goTopic} />}

        {unitId && chapter && !topicId && (
          <UnitPage chapter={chapter} unit={unit} loading={loading} tab={tab} setTab={setTab}
            onOpenTopic={tid => goTopic(chapter.id, tid)} />
        )}

        {unitId && chapter && topic && (
          <TopicPage chapter={chapter} topic={topic} unit={unit} loading={loading} tab={tab} setTab={setTab}
            done={done.has(topic.id)} onToggleDone={() => toggleDone(topic.id)} onStep={step} onOverview={goOverview} />
        )}
      </div>
    </div>
  )
}

/* ─────────────────────────── overview ─────────────────────────── */

function Overview({ idx, onOpenUnit, onOpenTopic }) {
  const [tab, setTab] = useState('breakdown')
  const h = idx.home
  const chapters = idx.chapters
  const midQ = r => {
    if (typeof r === 'number') return r
    const m = String(r || '').match(/([\d.]+)\s*[-–]\s*([\d.]+)/)
    if (m) return (Number(m[1]) + Number(m[2])) / 2
    const n = parseFloat(r)
    return Number.isFinite(n) ? n : 1
  }
  const maxQ = Math.max(...chapters.map(c => midQ(c.avgQuestions)))

  return (
    <div className="acc-ov">
      <header className="en-head">
        <span className="en-chapter-chip">{h.kicker} · Paper Code {idx.subject.paperCode}</span>
        <h2 className="en-title">{h.title}</h2>
        <p className="en-subdesc">{h.subtitle}</p>
      </header>

      <div className="en-tabs">
        {[['breakdown', 'Pattern breakdown'], ['units', 'Units'], ['syllabus', 'Syllabus']].map(([id, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'breakdown' && (
        <>
          <p className="acc-note" dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(h.notes.pattern) }} />
          <h3 className="acc-h">This year's exam pattern (2026)</h3>
          <div className="gat-stat-row">
            {h.examFacts2026.map(f => (
              <div className="gat-stat" key={f.label}>
                <span className={f.tone === 'pos' ? 'pos' : f.tone === 'neg' ? 'neg' : ''}>{f.value}</span>
                <b>{f.label}</b>
              </div>
            ))}
          </div>
          <p className="acc-note" dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(h.perQuestionNote) }} />

          <h3 className="acc-h">Expected difficulty mix</h3>
          <div className="acc-mix">
            {h.difficultyMix2026.map(m => (
              <span key={m.label} className={'acc-mix-seg ' + m.label} style={{ width: m.pct + '%' }}>{m.pct}%</span>
            ))}
          </div>
          <div className="acc-legend">
            {h.difficultyMix2026.map(m => (
              <span key={m.label}><i className={'acc-sw ' + m.label} /> {m.label[0].toUpperCase() + m.label.slice(1)} {m.pct}%</span>
            ))}
          </div>
          <p className="acc-note" dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(h.notes.difficulty) }} />

          <h3 className="acc-h">Where the 50 questions are likely to come from</h3>
          <div className="acc-bars">
            {chapters.map(c => {
              const n = midQ(c.avgQuestions)
              return (
                <button className="acc-bar-row" key={c.id} onClick={() => onOpenUnit(c.id)}>
                  <span className="acc-bar-label"><b>{c.unitRoman}</b> {c.title}</span>
                  <span className="acc-bar-track"><i className={'acc-bar-fill ' + impTier(c.importance)} style={{ width: (n / maxQ) * 100 + '%' }} /></span>
                  <span className="acc-bar-val">~{n}</span>
                </button>
              )
            })}
          </div>
          <p className="acc-note" dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(h.notes.unitBars) }} />

          <h3 className="acc-h">Question formats to practise</h3>
          <div className="acc-fmt-grid">
            {h.questionFormats.map(f => (
              <div className="acc-fmt" key={f.title}>
                <b>{f.title}</b>
                <span dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(f.html) }} />
              </div>
            ))}
          </div>

          <h3 className="acc-h">A short prep checklist</h3>
          <ul className="checklist">
            {h.prepChecklist.map((c, i) => (
              <li key={i}>
                <b>{c.title}</b>
                <span dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(c.html) }} />
              </li>
            ))}
          </ul>
        </>
      )}

      {tab === 'units' && (
        <>
          <p className="acc-note" dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(h.notes.chaptersImportance) }} />
          <div className="acc-legend">
            <span><i className="acc-sw high" /> HIGH</span>
            <span><i className="acc-sw med" /> MED</span>
            <span><i className="acc-sw low" /> LOW</span>
          </div>
          <p className="acc-note" dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(h.notes.chaptersSource) }} />
          {idx.books.map(b => {
            const list = b.chapterIds.map(id => chapters.find(c => c.id === id)).filter(Boolean)
            return (
              <div className="acc-ov-book" key={b.id}>
                <div className="acc-ov-book-head"><b>{b.title}</b><span>{list.length} chapters</span></div>
                {list.map(c => (
                  <button className="acc-ov-unit" key={c.id} onClick={() => onOpenUnit(c.id)}>
                    <span className="acc-ov-num">{c.unitRoman}</span>
                    <span className="acc-ov-title">{c.title}</span>
                    <span className={'en-pill ' + impTier(c.importance)}>{(c.importance || 'med').slice(0, 3).toUpperCase()}</span>
                    <ChevronRight size={14} />
                  </button>
                ))}
              </div>
            )
          })}
        </>
      )}

      {tab === 'syllabus' && (
        <>
          <p className="acc-note" dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(h.notes.syllabusIntro) }} />
          <div className="acc-pdf">
            <iframe title="CUET Accountancy syllabus" src={`/acc/${h.syllabusPdf}#navpanes=0&toolbar=1`} loading="lazy" />
            <a className="acc-pdf-open" href={`/acc/${h.syllabusPdf}`} target="_blank" rel="noreferrer"><ExternalLink size={13} /> Open in new tab</a>
          </div>

          <h3 className="acc-h">Syllabus at a glance — click any point to jump to its notes</h3>
          {idx.books.map(b => {
            const list = b.chapterIds.map(id => chapters.find(c => c.id === id)).filter(Boolean)
            return (
              <div className="acc-syl-book" key={b.id}>
                <div className="acc-ov-book-head"><b>{b.title}</b><span>{list.length} units</span></div>
                {list.map(c => (
                  <div className="acc-syl-unit" key={c.id}>
                    <div className="acc-syl-head">
                      <button onClick={() => onOpenUnit(c.id)}>{c.unitRoman}. {c.title}</button>
                      <span className={'en-pill ' + impTier(c.importance)}>{(c.importance || 'med').slice(0, 3).toUpperCase()}</span>
                    </div>
                    <ul>
                      {(c.syllabus || []).map((s, i) => (
                        <li key={i}>
                          <button onClick={() => {
                            const t = c.topics[s.topicIndex] || c.topics[0]
                            if (t) onOpenTopic(c.id, t.id)
                          }}>{s.item}</button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )
          })}

          <h3 className="acc-h">CUET syllabus vs CBSE board syllabus — what's different?</h3>
          <p className="acc-note" dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(h.notes.syllabusCompare) }} />
          <p className="acc-note" dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(h.syllabusCompareLedeHtml) }} />
          <div className="ex-table acc-verify">
            <table>
              <thead><tr><th>Part</th><th>CUET unit</th><th>In CUET syllabus?</th></tr></thead>
              <tbody>
                {chapters.map((c, i) => {
                  const firstOfPart = i === 0 || chapters[i - 1].book !== c.book
                  return (
                    <tr key={c.id}>
                      <td>{firstOfPart ? (h.verifyTable?.partLabels?.[c.book] || '') : ''}</td>
                      <td>Unit {c.unitRoman}: {c.title}</td>
                      <td>{h.verifyTable?.status || 'Covered'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="acc-note" dangerouslySetInnerHTML={{ __html: sanitizeAccHtml(h.notes.verifyCaption) }} />
        </>
      )}
    </div>
  )
}

/* ─────────────────────────── unit page ─────────────────────────── */

function UnitPage({ chapter, unit, loading, tab, setTab, onOpenTopic }) {
  return (
    <div className="acc-unit-page">
      <nav className="en-breadcrumb">
        <button className="acc-crumb" onClick={() => setTab('breakdown')}>Accountancy</button>
        <ChevronRight size={12} /> Unit {chapter.unitRoman}: {chapter.title}
      </nav>
      <header className="en-head">
        <span className="en-chapter-chip">Unit {chapter.unitRoman} · {chapter.topics.length} topics</span>
        <h2 className="en-title">Unit {chapter.unitRoman}: {chapter.title}</h2>
        <p className="en-subdesc">{chapter.description}</p>
        <div className="en-chips">
          <span className={'en-pill ' + impTier(chapter.importance)}>{IMP_LABEL[chapter.importance] || 'High importance'}</span>
          <span className="acc-avg">~{chapter.avgQuestions} questions in CUET</span>
        </div>
      </header>

      <div className="en-tabs">
        {[['breakdown', 'Pattern breakdown'], ['ncert', 'Marked NCERT'], ['cheat', 'Cheat sheet']].map(([id, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'breakdown' && (
        <>
          <p className="acc-note">
            Importance, weightage, heat map and difficulty notes below are our own editorial judgement to help you
            prioritise revision — not official CUET statistics. NTA does not publish chapter- or topic-wise data.
          </p>
          <div className="acc-stat-cards">
            <div className={'acc-stat ' + impTier(chapter.importance)}>
              <span>Average weightage</span><b>{IMP_LABEL[chapter.importance] || 'High importance'}</b>
            </div>
            <div className={'acc-stat ' + impTier(chapter.importance)}>
              <span>Avg. questions in CUET</span><b>{chapter.avgQuestions}</b>
            </div>
          </div>

          <h3 className="acc-h">Topic heat map <small>rated out of 5</small></h3>
          <div className="heat-list">
            {chapter.topics.map(t => {
              const score = t.importance === 'high' ? 5 : t.importance === 'low' ? 1 : 3
              return (
                <button className="heat-row" key={t.id} onClick={() => onOpenTopic(t.id)}>
                  <span className="heat-num">{t.num}</span>
                  <span className="heat-title">{t.title}</span>
                  <span className="heat-squares">
                    {[1, 2, 3, 4, 5].map(i => <i key={i} className={'heat-square ' + (i <= score ? impTier(t.importance) : 'off')} />)}
                  </span>
                  <span className="heat-val">{score}/5</span>
                  <span className="heat-arrow"><ChevronRight size={14} /></span>
                </button>
              )
            })}
          </div>

          <h3 className="acc-h">Tips and tricks for this unit</h3>
          <div className="acc-tip-grid">
            {(chapter.pattern?.tips || []).map((t, i) => (
              <div className="acc-tip" key={i}><b>{t.t}</b><span>{t.d}</span></div>
            ))}
          </div>

          <h3 className="acc-h">Most difficult sections and questions</h3>
          <div className="acc-tip-grid">
            {(chapter.pattern?.difficult || []).map((t, i) => (
              <div className="acc-tip hard" key={i}><b>{t.t}</b><span>{t.d}</span></div>
            ))}
          </div>

          <button className="btn btn-primary-sm acc-start" onClick={() => onOpenTopic(chapter.topics[0]?.id)}>
            Start first topic <ArrowRight size={13} />
          </button>
        </>
      )}

      {tab === 'ncert' && <NcertCard chapter={chapter} />}

      {tab === 'cheat' && (loading || !unit
        ? <p className="muted-empty">Loading cheat sheet…</p>
        : <CheatSheet chapter={chapter} unit={unit} />)}
    </div>
  )
}

function NcertCard({ chapter }) {
  const n = chapter.ncert || {}
  const label = n.chapter ? `${n.part || ''}${n.part ? ' — ' : ''}${n.chapter}` : (n.label || chapter.title)
  return (
    <div className="acc-ncert">
      <span className="acc-ncert-label">Official NCERT chapter</span>
      <b>{n.label || label}</b>
      {!n.chapter && (
        <p className="acc-note">This unit has no NCERT chapter of its own — the notes follow the syllabus structure.</p>
      )}
      <p className="acc-note">The button opens the official NCERT textbook page (ncert.nic.in) — choose Class XII → Accountancy and open the chapter named above.</p>
      <a className="btn btn-outline-sm" href={n.url || 'https://ncert.nic.in/textbook.php'} target="_blank" rel="noreferrer">
        <ExternalLink size={13} /> Open NCERT
      </a>
    </div>
  )
}

/* ─────────────────────────── cheat sheet ─────────────────────────── */

export function CheatSheet({ chapter, unit, printMode = false, showHead = true }) {
  const cs = unit.cheatSheet || {}
  const nums = cs.headlineNumbers || []
  const cards = cs.cards || []
  const openPrint = () => {
    const q = new URLSearchParams(window.location.search)
    q.set('printUnit', chapter.id)
    window.open(`${window.location.pathname}?${q.toString()}`, '_blank', 'noopener')
  }
  return (
    <>
      {!printMode && showHead && (
        <div className="acc-cheat-head">
          <div>
            <span className="en-chapter-chip">Last-minute revision</span>
            <h2 className="en-title">Cheat sheet</h2>
            <p className="acc-note">The whole unit in short pointers, for a quick revision. For explanations, open the Notes of a subtopic.</p>
          </div>
          <a className="btn btn-outline-sm" href={`/acc/cheats/${chapter.id}.pdf`}
            download={`CUET-Pro-Accountancy-Unit-${chapter.unitRoman}-Cheat-Sheet.pdf`}>
            <Printer size={13} /> Download PDF
          </a>
        </div>
      )}

      <div className={'acc-content acc-cheat-print cs' + (printMode ? ' print-mode' : '')}>
        {nums.length > 0 && (
          <div className="cs-nums">
            {nums.map((n, i) => (
              <div className="cs-num" key={i}><b>{n.value}</b><span>{n.label}</span></div>
            ))}
          </div>
        )}
        {cards.map((card, i) => {
          const t = chapter.topics[card.topicIndex] || chapter.topics[i]
          return (
            <details className="cs-card" key={i} open>
              <summary>{i + 1}. {t ? t.title : `Topic ${i + 1}`}</summary>
              <div className="cs-body">
                {(card.blocks || []).map((b, k) => <Block key={k} b={b} compact />)}
              </div>
            </details>
          )
        })}
      </div>
    </>
  )
}

/* ─────────────────────────── topic page ─────────────────────────── */

function TopicPage({ chapter, topic, unit, loading, tab, setTab, done, onToggleDone, onStep, onOverview }) {
  return (
    <div className="acc-topic-page">
      <nav className="en-breadcrumb">
        <button className="acc-crumb" onClick={onOverview}>Accountancy</button>
        <ChevronRight size={12} /> <span>Unit {chapter.unitRoman}</span>
        <ChevronRight size={12} /> {topic.title}
      </nav>

      <header className="en-head">
        <span className="en-chapter-chip">Unit {chapter.unitRoman} · {chapter.title}</span>
        <h2 className="en-title">{topic.title}</h2>
        <div className="en-chips">
          <span className={'en-pill ' + impTier(topic.importance)}>{(topic.importance || 'high').toUpperCase()} priority</span>
          <button className={'en-done-btn' + (done ? ' on' : '')} onClick={onToggleDone}>
            {done ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            {done ? 'Completed' : 'Mark done'}
          </button>
        </div>
      </header>

      <div className="en-tabs">
        {[['notes', 'Notes'], ['ncert', 'Marked NCERT']].map(([id, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'notes' && (loading || !unit
        ? <p className="muted-empty">Loading notes…</p>
        : <NotesPane chapter={chapter} topic={topic} data={unit.topics[topic.id]} />)}

      {tab === 'ncert' && <NcertCard chapter={chapter} />}

      <div className="en-pager">
        <button className="btn btn-outline-sm" onClick={() => onStep(-1)}><ArrowLeft size={13} /> Previous topic</button>
        <button className="btn btn-outline-sm" onClick={onOverview}>Overview</button>
        <button className="btn btn-outline-sm" onClick={() => onStep(1)}>Next topic <ArrowRight size={13} /></button>
      </div>
    </div>
  )
}

/* ─────────────────────────── notes ─────────────────────────── */

function NotesPane({ chapter, topic, data }) {
  const [progress, setProgress] = useState(() => readJson(INX_KEY, {})[topic.id] || { done: {}, known: [], parts: [] })
  useEffect(() => { setProgress(readJson(INX_KEY, {})[topic.id] || { done: {}, known: [], parts: [] }) }, [topic.id])

  const save = next => {
    setProgress(next)
    const all = readJson(INX_KEY, {})
    all[topic.id] = next
    writeJson(INX_KEY, all)
  }
  if (!data) return <p className="muted-empty">No notes for this topic.</p>
  const notes = data.notes || {}
  const parts = notes.parts || []
  const labs = ACC_LABS[data.labKey || topic.labKey] || []
  const activities = labs.length + (data.charts || []).length + (data.journalDrill || []).length
    + ((data.keyTerms || []).length ? 1 : 0) + 3
  const doneCount = Object.values(progress.done || {}).filter(Boolean).length
  const pages = parts.map(p => Number(p.ncertPage)).filter(n => Number.isFinite(n) && n > 0)
  const pageRange = pages.length ? (Math.min(...pages) === Math.max(...pages) ? `page ${Math.min(...pages)}` : `pages ${Math.min(...pages)}–${Math.max(...pages)}`) : ''

  return (
    <div className="acc-content">
      <div className="inx">
        <div className="inx-bar">
          <span className="inx-cap">Detailed notes · {parts.length} parts · {readingTime(parts)} min read</span>
          <div className="inx-prog">
            <svg className="inx-ring" viewBox="0 0 34 34">
              <circle className="bg" cx="17" cy="17" r="14" />
              <circle className="fg" cx="17" cy="17" r="14" strokeDasharray={`${Math.min(1, doneCount / Math.max(activities, 1)) * 88} 88`} />
            </svg>
            <span>{doneCount}/{activities} practice activities done</span>
          </div>
        </div>

        <div className="inx-body">
          <div className="inx-hero">
            <p className="k">Detailed notes · Unit {chapter.unitRoman} · Subtopic {topic.num} of {chapter.topics.length}</p>
            <p className="h">{notes.title || topic.title}</p>
            {notes.intro && <p className="acc-intro" dangerouslySetInnerHTML={{ __html: inxFmt(notes.intro) }} />}
            <div className="inx-pillrow">
              {chapter.notesBook && <span className="inx-chip">{chapter.notesBook}{pageRange ? ` · ${pageRange}` : ''}</span>}
              <span className="inx-chip">CUET priority: {(topic.importance || 'high').toUpperCase()}</span>
            </div>
          </div>

          {(data.atAGlance || []).length > 0 && (
            <section className="inx-sec">
              <div className="inx-sec-h"><h3>At a glance</h3><span className="inx-tag">4 things to hold</span></div>
              <div className="inx-glance">
                {data.atAGlance.map((t, i) => (
                  <div className="inx-tile" key={i}><span className="n">{t.value}</span><span className="l">{t.label}</span></div>
                ))}
              </div>
            </section>
          )}

          {parts.length > 0 && (
            <Parts parts={parts} progress={progress} save={save} chapter={chapter} topic={topic} />
          )}

          {labs.length > 0 && (
            <section className="inx-sec">
              <div className="inx-sec-h"><h3>Calculators</h3><span className="inx-tag">change the numbers</span></div>
              {labs.map((L, i) => <Lab key={i} L={L} idx={i} progress={progress} save={save} />)}
            </section>
          )}

          {(data.charts || []).length > 0 && (
            <section className="inx-sec">
              <div className="inx-sec-h"><h3>Charts</h3><span className="inx-tag">see the split</span></div>
              {data.charts.map((c, i) => (
                <div className="acc-chart-block" key={i}>
                  <p className="acc-chart-t">{c.title}</p>
                  <Chart c={c} />
                </div>
              ))}
            </section>
          )}

          {(data.journalDrill || []).length > 0 && <Drill entries={data.journalDrill} progress={progress} save={save} />}
          {(data.keyTerms || []).length > 0 && <Terms terms={data.keyTerms} progress={progress} save={save} />}
          {data.sortGame && <SortGame game={data.sortGame} progress={progress} save={save} />}
          {(data.trueFalse || []).length > 0 && <TrueFalse items={data.trueFalse} progress={progress} save={save} />}
          {(data.cloze || []).length > 0 && <Cloze lines={data.cloze} progress={progress} save={save} />}

          {(data.memoryTrick || (data.commonTraps || []).length > 0) && (
            <section className="inx-sec">
              <div className="inx-sec-h"><h3>Lock it in</h3><span className="inx-tag">memory trick · traps</span></div>
              <div className="inx-two">
                {data.memoryTrick && (
                  <div className="inx-mn"><span className="t">Memory trick</span>
                    <div dangerouslySetInnerHTML={{ __html: inxFmt(data.memoryTrick) }} /></div>
                )}
                {(data.commonTraps || []).length > 0 && (
                  <div className="inx-mn inx-traps"><span className="t">Common traps</span>
                    <ul>{data.commonTraps.map((x, i) => <li key={i} dangerouslySetInnerHTML={{ __html: inxFmt(x) }} />)}</ul>
                  </div>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

function Parts({ parts, progress, save, chapter, topic }) {
  const understood = progress.parts || []
  const [open, setOpen] = useState(() => new Set(parts.map((_, i) => i)))
  const allOpen = open.size === parts.length
  const togglePart = i => setOpen(s => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n })
  const markPart = i => {
    const has = understood.includes(i)
    save({ ...progress, parts: has ? understood.filter(x => x !== i) : [...understood, i] })
    if (!has && i + 1 < parts.length) setOpen(s => new Set([...s, i + 1]))
  }

  return (
    <section className="inx-sec">
      <div className="inx-sec-h">
        <h3>In these notes</h3>
        <span className="inx-tag">{understood.length} of {parts.length} parts understood</span>
        <button className="inx-done" onClick={() => setOpen(allOpen ? new Set() : new Set(parts.map((_, i) => i)))}>
          {allOpen ? 'Close all parts' : 'Open all parts'}
        </button>
      </div>

      {parts.map((p, i) => {
        const isOpen = open.has(i)
        return (
          <details className="dn-part" key={i} open={isOpen} onToggle={e => { const d = e.currentTarget.open; if (d !== isOpen) togglePart(i) }}>
            <summary>
              <span className="dn-num">{i + 1}</span>
              <span className="dn-h">Part {i + 1} of {parts.length} — {p.heading}</span>
              <ChevronDown size={14} className="dn-chev" />
            </summary>
            <div className="dn-body">
              {p.ncertSection && (
                <a className="dn-ncert" href={(chapter.ncert || {}).url || 'https://ncert.nic.in/textbook.php'} target="_blank" rel="noreferrer">
                  NCERT §{p.ncertSection}{p.ncertPage ? ` · page ${p.ncertPage}` : ''} <ExternalLink size={11} />
                </a>
              )}
              {(p.blocks || []).map((b, k) => <Block key={k} b={b} />)}
              <button className={'inx-done' + (understood.includes(i) ? ' on' : '')} onClick={() => markPart(i)}>
                {understood.includes(i) ? 'Understood' : 'I understood this part'}
              </button>
            </div>
          </details>
        )
      })}
    </section>
  )
}

/* one content block — mirrors the portal's dnBlock for all 21 types */
function Block({ b, compact = false }) {
  const t = b.type
  const d = b.data
  const F = ({ s }) => <span dangerouslySetInnerHTML={{ __html: inxFmt(s) }} />
  switch (t) {
    case 'p': return <p className="dn-p"><F s={d[0]} /></p>
    case 'ul': return <ul className="dn-ul">{d[0].map((x, i) => <li key={i}><F s={x} /></li>)}</ul>
    case 'book': return <blockquote className="dn-book"><span>NCERT says</span><F s={d[0]} /></blockquote>
    case 'words': return (
      <div className="dn-words"><span className="dn-lab">Hard words, made easy</span>
        {d[0].map((w, i) => <p key={i}><b>{w[0]}</b> <F s={w[1]} /></p>)}</div>
    )
    case 'tip': return <p className="dn-note tip"><span>CUET tip</span><F s={d[0]} /></p>
    case 'warn': return <p className="dn-note warn"><span>Common mistake</span><F s={d[0]} /></p>
    case 'f': return <div className="ex-f"><b><F s={d[0]} /></b><span><F s={d[1]} /></span></div>
    case 'table': return (
      <div className="ex-table"><table>
        <thead><tr>{d[0][0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>{d[0].slice(1).map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k}><F s={c} /></td>)}</tr>)}</tbody>
      </table></div>
    )
    case 'cards': return (
      <div className="v-cards">{d[0].map((c, i) => (
        <div className="v-card" key={i}><i>{i + 1}</i><b><F s={c[1]} /></b>{c[2] ? <span><F s={c[2]} /></span> : null}</div>
      ))}</div>
    )
    case 'cols': return (
      <div className={'v-cols n' + Math.min(d[0].length, 4)}>{d[0].map((c, i) => (
        <div className={'v-col k' + (i % 4)} key={i}>
          <h5><F s={c[0]} /></h5>
          <ul>{c[1].map((x, k) => <li key={k}><F s={x} /></li>)}</ul>
        </div>
      ))}</div>
    )
    case 'tacc': return (
      <div className="v-tacc">
        <div className="v-tacc-h"><F s={d[0]} /></div>
        <div className="v-tacc-b">
          <div><h6><F s={d[1]} /></h6>{(d[3] || []).map((x, i) => <p key={i}><F s={x} /></p>)}</div>
          <div><h6><F s={d[2]} /></h6>{(d[4] || []).map((x, i) => <p key={i}><F s={x} /></p>)}</div>
        </div>
      </div>
    )
    case 'layers': return (
      <div className="v-layers">{d[0].map((c, i) => (
        <div key={i} style={{ width: (100 - i * (d[0].length > 4 ? 6 : 9)) + '%' }}>
          <b><F s={c[0]} /></b><span><F s={c[1]} /></span>
        </div>
      ))}</div>
    )
    case 'tree': return (
      <div className="v-tree">
        <div className="v-root"><F s={d[0]} /></div>
        <div className="v-branches">{d[1].map((br, i) => (
          <div className={'v-br k' + (i % 4)} key={i}>
            <h5><F s={br[0]} /></h5>
            {br[1].map((x, k) => <p key={k}><F s={x} /></p>)}
          </div>
        ))}</div>
      </div>
    )
    case 'time': return (
      <ol className="v-time">{d[0].map((c, i) => (
        <li key={i}><i>{c[0] || i + 1}</i><div><b><F s={c[1]} /></b>{c[2] ? <span><F s={c[2]} /></span> : null}</div></li>
      ))}</ol>
    )
    case 'steps': return <Block b={{ type: 'time', data: [d[0].map((s, i) => ['', s[0], s[1]])] }} />
    case 'sum': return (
      <div className="v-sum">{d[0].map((c, i) => (
        <div key={i} className={c[0] === '=' ? 'tot' : c[0] === '−' ? 'minus' : ''}>
          <i>{c[0]}</i><span><F s={c[1]} /></span><b><F s={c[2]} /></b>
        </div>
      ))}</div>
    )
    case 'flow': return <div className="v-flow"><span className="dn-lab">Decide step by step</span><Flow nodes={d[0]} /></div>
    case 'j': return (
      <div className="dn-jwrap"><span className="dn-lab">Journal entries</span>
        <div className="je-list">{d[0].map((j, i) => (
          <div className="je" key={i}>
            <p className="je-what"><F s={j[0]} /></p>
            {j[1].split(' + ').map((a, k) => (
              <div className="je-dr" key={'d' + k}><span><F s={a} />{inxAc(a)}</span><b>Dr.</b></div>
            ))}
            {j[2].split(' + ').map((a, k) => (
              <div className="je-cr" key={'c' + k}>To <F s={a} />{inxAc(a)}</div>
            ))}
          </div>
        ))}</div>
      </div>
    )
    case 'ex': return <Example data={d} />
    case 'cases': return <Cases items={d[0]} />
    case 'chk': return <CheckYourself q={d[0]} a={d[1]} />
    default: return null
  }
}

function Flow({ nodes }) {
  return (
    <div className="fc">
      {nodes.map((n, i) => (
        <div key={i}>
          {i > 0 && <div className="fc-arr" />}
          {n[0] === 'ask' ? (
            <>
              <div className="fc-ask"><span dangerouslySetInnerHTML={{ __html: inxFmt(n[1]) }} /></div>
              <div className="fc-arr" />
              <div className={'fc-split n' + n[2].length}>
                {n[2].map((br, k) => (
                  <div className="fc-col" key={k}>
                    <em dangerouslySetInnerHTML={{ __html: inxFmt(br[0]) }} />
                    <Flow nodes={br[1]} />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="fc-box">
              <b dangerouslySetInnerHTML={{ __html: inxFmt(n[1]) }} />
              {n[2] ? <span dangerouslySetInnerHTML={{ __html: inxFmt(n[2]) }} /> : null}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function Example({ data }) {
  const [n, setN] = useState(0)
  const [ansShown, setAns] = useState(false)
  const steps = data[1] || []
  return (
    <div className="dn-ex">
      <span className="dn-lab">Solved example</span>
      <p className="q" dangerouslySetInnerHTML={{ __html: inxFmt(data[0]) }} />
      {steps.slice(0, n).map((s, i) => (
        <p className="st" key={i}><i>{i + 1}</i><span dangerouslySetInnerHTML={{ __html: inxFmt(s) }} /></p>
      ))}
      {ansShown && <p className="an"><b>Answer:</b> <span dangerouslySetInnerHTML={{ __html: inxFmt(data[2]) }} /></p>}
      <div className="dn-row">
        {n < steps.length && (
          <button className="inx-btn" onClick={() => setN(n + 1)}>Show step {n + 1}</button>
        )}
        {n >= steps.length && !ansShown && (
          <button className="inx-btn" onClick={() => setAns(true)}>Show the answer</button>
        )}
        {(n < steps.length || !ansShown) && (
          <button className="inx-btn ghost" onClick={() => { setN(steps.length); setAns(true) }}>Show full solution</button>
        )}
        {(n > 0 || ansShown) && (
          <button className="inx-btn ghost" onClick={() => { setN(0); setAns(false) }}><RotateCcw size={12} /> Try again</button>
        )}
      </div>
    </div>
  )
}

function Cases({ items }) {
  const [sel, setSel] = useState(0)
  return (
    <div className="dn-cases">
      <span className="dn-lab">Tap a situation</span>
      <div className="chips">
        {items.map((c, i) => (
          <button key={i} className={sel === i ? 'on' : ''} onClick={() => setSel(i)}
            dangerouslySetInnerHTML={{ __html: inxFmt(c[0]) }} />
        ))}
      </div>
      <div className="out" dangerouslySetInnerHTML={{ __html: inxFmt(items[sel]?.[1] || '') }} />
    </div>
  )
}

function CheckYourself({ q, a }) {
  const [show, setShow] = useState(false)
  return (
    <div className="dn-chk">
      <span className="dn-lab">Check yourself</span>
      <p className="q" dangerouslySetInnerHTML={{ __html: inxFmt(q) }} />
      <button className="inx-btn" onClick={() => setShow(s => !s)}>{show ? 'Hide answer' : 'Show answer'}</button>
      {show && <p className="an" dangerouslySetInnerHTML={{ __html: inxFmt(a) }} />}
    </div>
  )
}

/* ─────────────────────────── calculators + charts ─────────────────────────── */

function Lab({ L, idx, progress, save }) {
  const init = useMemo(() => {
    const P = {}
    L.inputs.forEach(p => { P[p.k] = p.val })
    return P
  }, [L])
  const [P, setP] = useState(init)
  const R = useMemo(() => L.run(P), [L, P])
  const set = (k, v) => setP(s => ({ ...s, [k]: v }))

  return (
    <div className="lab">
      <div className="dn-lab">{L.title}</div>
      {L.hint && <p className="inx-hint" dangerouslySetInnerHTML={{ __html: inxFmt(L.hint) }} />}
      <div className="lab-grid">
        {L.inputs.map(p => p.opts ? (
          <div className="lab-in opts" key={p.k}>
            <span>{p.label}</span>
            <div className="lab-opts">
              {p.opts.map((o, i) => (
                <button key={i} className={P[p.k] === o[1] ? 'on' : ''} onClick={() => set(p.k, o[1])}>{o[0]}</button>
              ))}
            </div>
          </div>
        ) : (
          <label className="lab-in" key={p.k}>
            <span>{p.label}{p.unit ? ` (${p.unit})` : ''}</span>
            <input type="number" min={p.min} max={p.max} step="any" value={P[p.k]}
              onChange={e => { const v = parseFloat(e.target.value); if (Number.isFinite(v)) set(p.k, Math.min(p.max, Math.max(p.min, v))) }} />
            <input type="range" min={p.min} max={p.max} step={p.step || 1} value={P[p.k]}
              aria-label={p.label} onChange={e => set(p.k, parseFloat(e.target.value))} />
          </label>
        ))}
      </div>

      <div className="inx-outs">
        {R.outs.map((o, i) => (
          <div className="inx-out" key={i}>
            <div className="l">{o[0]}</div>
            <div className="v">{typeof o[1] === 'number' ? inxMoney(o[1], o[2] === undefined ? '₹' : o[2]) : o[1]}</div>
          </div>
        ))}
      </div>

      {R.work && R.work.length > 0 && (
        <div className="lab-work">
          {R.work.map((w, i) => <p key={i} dangerouslySetInnerHTML={{ __html: inxFmt(w) }} />)}
        </div>
      )}
      {R.chart && R.chart.d.some(x => x[1]) && (
        <div className="acc-chart-block">
          <p className="acc-chart-t">{R.chart.title}</p>
          <Chart c={R.chart} />
        </div>
      )}

      <div className="dn-row">
        <button className="inx-btn ghost" onClick={() => setP(init)}><RotateCcw size={12} /> Reset numbers</button>
        <button className={'inx-done' + (progress.done?.['lab' + idx] ? ' on' : '')}
          onClick={() => save({ ...progress, done: { ...progress.done, ['lab' + idx]: !progress.done?.['lab' + idx] } })}>
          {progress.done?.['lab' + idx] ? 'Done' : 'Mark done'}
        </button>
      </div>
    </div>
  )
}

function Chart({ c }) {
  const [sel, setSel] = useState(null)
  const items = (c.d || []).map((r, i) => ({ l: r[0], v: r[1], c: INX_PAL[i % INX_PAL.length] }))
  const unit = c.unit === undefined ? '₹' : c.unit
  const total = items.reduce((a, b) => a + Math.abs(b.v), 0) || 1

  if (!items.length) return null

  if (c.type === 'donut') {
    let acc = 0
    const R = 40, C = 2 * Math.PI * R
    return (
      <div className="inx-chart">
        <svg viewBox="0 0 110 110" className="acc-donut">
          {items.map((it, i) => {
            const frac = Math.abs(it.v) / total
            const dash = frac * C
            const el = (
              <circle key={i} cx="55" cy="55" r={R} fill="none" stroke={it.c} strokeWidth={sel === i ? 18 : 14}
                strokeDasharray={`${dash} ${C - dash}`} strokeDashoffset={-acc}
                transform="rotate(-90 55 55)" onClick={() => setSel(i)} style={{ cursor: 'pointer' }} />
            )
            acc += dash
            return el
          })}
          {c.center && (
            <text x="55" y="53" textAnchor="middle" className="v" fontSize="11" fontWeight="700" fill="currentColor">{c.center[0]}</text>
          )}
          {c.center && c.center[1] && (
            <text x="55" y="66" textAnchor="middle" fontSize="7" fill="currentColor" opacity="0.65">{c.center[1]}</text>
          )}
        </svg>
        <div className="inx-legend">
          {items.map((it, i) => (
            <button key={i} className={'inx-leg' + (sel === i ? ' on' : '')} onClick={() => setSel(i)}>
              <i style={{ background: it.c }} /><span>{it.l}</span><em>{inxMoney(it.v, unit)}</em>
            </button>
          ))}
        </div>
        <div className="inx-detail">
          {sel === null
            ? 'Tap a slice to see its share.'
            : <><b>{items[sel].l}</b> — {inxMoney(items[sel].v, unit)} ({Math.round(Math.abs(items[sel].v) / total * 1000) / 10}% of the whole)</>}
        </div>
      </div>
    )
  }

  const max = Math.max(...items.map(i => Math.abs(i.v)), 1)
  return (
    <div className="inx-chart acc-bars-chart">
      {items.map((it, i) => (
        <button key={i} className={'acc-chart-row' + (sel === i ? ' on' : '')} onClick={() => setSel(i)}>
          <span className="acc-chart-l">{it.l}</span>
          <span className="acc-chart-track"><i style={{ width: (Math.abs(it.v) / max) * 100 + '%', background: it.c }} /></span>
          <span className="acc-chart-v">{inxMoney(it.v, unit)}</span>
        </button>
      ))}
      {sel !== null && <div className="inx-detail"><b>{items[sel].l}</b> — {inxMoney(items[sel].v, unit)}</div>}
    </div>
  )
}

/* ─────────────────────────── drill, terms, games ─────────────────────────── */

function Drill({ entries, progress, save }) {
  const [i, setI] = useState(0)
  const [show, setShow] = useState(false)
  const e = entries[i]
  if (!e) return null
  return (
    <section className="inx-sec">
      <div className="inx-sec-h">
        <h3>Journal entry drill</h3><span className="inx-tag">entry {i + 1} of {entries.length}</span>
        <button className={'inx-done' + (progress.done?.journal ? ' on' : '')}
          onClick={() => save({ ...progress, done: { ...progress.done, journal: !progress.done?.journal } })}>
          {progress.done?.journal ? 'Done' : 'Mark done'}
        </button>
      </div>
      <div className="dn-ex">
        <p className="q">{e.question}</p>
        {show && (
          <div className="je-list">
            <div className="je">
              {e.debit.split(' + ').map((a, k) => <div className="je-dr" key={'d' + k}><span>{a}{inxAc(a)}</span><b>Dr.</b></div>)}
              {e.credit.split(' + ').map((a, k) => <div className="je-cr" key={'c' + k}>To {a}{inxAc(a)}</div>)}
            </div>
          </div>
        )}
        <div className="dn-row">
          <button className="inx-btn" onClick={() => setShow(s => !s)}>{show ? 'Hide entry' : 'Show the entry'}</button>
          <button className="inx-btn ghost" onClick={() => { setShow(false); setI((i + 1) % entries.length) }}>Next entry</button>
        </div>
      </div>
    </section>
  )
}

function Terms({ terms, progress, save }) {
  const known = progress.known || []
  const toggle = name => {
    const has = known.includes(name)
    save({ ...progress, known: has ? known.filter(x => x !== name) : [...known, name] })
  }
  return (
    <section className="inx-sec">
      <div className="inx-sec-h">
        <h3>Key terms</h3><span className="inx-tag">tap to flip · tick when known</span>
        <button className={'inx-done' + (progress.done?.defs ? ' on' : '')}
          onClick={() => save({ ...progress, done: { ...progress.done, defs: !progress.done?.defs } })}>
          {progress.done?.defs ? 'Done' : 'Mark done'}
        </button>
      </div>
      <div className="inx-flips">
        {terms.map((t, i) => <TermCard key={i} term={t.term} meaning={t.meaning} known={known.includes(t.term)} onToggle={() => toggle(t.term)} />)}
      </div>
    </section>
  )
}

function TermCard({ term, meaning, known, onToggle }) {
  const [flip, setFlip] = useState(false)
  return (
    <div className={'inx-flip' + (flip ? ' on' : '') + (known ? ' known' : '')} role="button" tabIndex={0}
      onClick={() => setFlip(f => !f)}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlip(f => !f) } }}>
      <div className="in">
        <div className="f"><span>{term}</span><small>tap to flip</small></div>
        <div className="b" dangerouslySetInnerHTML={{ __html: inxFmt(meaning) }} />
      </div>
      <button className="tick" onClick={e => { e.stopPropagation(); onToggle() }}>{known ? 'Known' : 'Know it?'}</button>
    </div>
  )
}

function SortGame({ game, progress, save }) {
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [res, setRes] = useState([])
  const [picked, setPicked] = useState(null)
  const [why, setWhy] = useState('')
  const items = game.items || []
  const finished = i >= items.length

  useEffect(() => {
    if (finished && score === items.length && items.length && !progress.done?.sort) {
      save({ ...progress, done: { ...progress.done, sort: true } })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished])

  const pick = k => {
    if (picked !== null) return
    const ok = k === items[i].categoryIndex
    setPicked(k); setRes(r => { const n = [...r]; n[i] = ok ? 1 : 0; return n })
    if (ok) setScore(s => s + 1)
    setWhy(items[i].why || '')
  }

  return (
    <section className="inx-sec">
      <div className="inx-sec-h">
        <h3>{game.title}</h3><span className="inx-tag">classify · rapid fire</span>
        <button className={'inx-done' + (progress.done?.sort ? ' on' : '')}
          onClick={() => save({ ...progress, done: { ...progress.done, sort: !progress.done?.sort } })}>
          {progress.done?.sort ? 'Done' : 'Mark done'}
        </button>
      </div>
      {finished ? (
        <div className="inx-card">
          Score: {score} / {items.length}{score === items.length ? ' — perfect.' : ' — review the misses.'}
          <div><button className="inx-btn" onClick={() => { setI(0); setScore(0); setRes([]); setPicked(null); setWhy('') }}><RotateCcw size={12} /> Retry</button></div>
        </div>
      ) : (
        <>
          <div className="inx-rf-top">
            <span>Q {i + 1} of {items.length}</span>
            <div className="inx-dots">{items.map((_, k) => <i key={k} className={k === i ? 'cur' : res[k] === 1 ? 'ok' : res[k] === 0 ? 'no' : ''} />)}</div>
          </div>
          <div className="inx-card">{items[i].text}</div>
          <div className="inx-opts">
            {game.categories.map((c, k) => (
              <button key={k} className={'inx-opt' + (picked === null ? '' : k === items[i].categoryIndex ? ' ok' : picked === k ? ' no' : '')}
                onClick={() => pick(k)}>{c}</button>
            ))}
          </div>
          {picked !== null && <div className="inx-why" dangerouslySetInnerHTML={{ __html: (picked === items[i].categoryIndex ? 'Correct. ' : 'Not quite. ') + inxFmt(why) }} />}
          {picked !== null && (
            <div className="inx-rf-nav"><span />
              <button className="inx-btn" onClick={() => { setI(i + 1); setPicked(null); setWhy('') }}>{i === items.length - 1 ? 'See score' : 'Next'}</button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

function TrueFalse({ items, progress, save }) {
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [res, setRes] = useState([])
  const [picked, setPicked] = useState(null)
  const finished = i >= items.length

  useEffect(() => {
    if (finished && score === items.length && items.length && !progress.done?.tf) {
      save({ ...progress, done: { ...progress.done, tf: true } })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished])

  const pick = v => {
    if (picked !== null) return
    const ok = v === !!items[i].answer
    setPicked(v); setRes(r => { const n = [...r]; n[i] = ok ? 1 : 0; return n })
    if (ok) setScore(s => s + 1)
  }

  return (
    <section className="inx-sec">
      <div className="inx-sec-h">
        <h3>CUET trap: true or false?</h3><span className="inx-tag">rapid fire · spot the trap</span>
        <button className={'inx-done' + (progress.done?.tf ? ' on' : '')}
          onClick={() => save({ ...progress, done: { ...progress.done, tf: !progress.done?.tf } })}>
          {progress.done?.tf ? 'Done' : 'Mark done'}
        </button>
      </div>
      {finished ? (
        <div className="inx-card">
          Score: {score} / {items.length}{score === items.length ? ' — perfect.' : ' — review the misses.'}
          <div><button className="inx-btn" onClick={() => { setI(0); setScore(0); setRes([]); setPicked(null) }}><RotateCcw size={12} /> Retry</button></div>
        </div>
      ) : (
        <>
          <div className="inx-rf-top">
            <span>Q {i + 1} of {items.length}</span>
            <div className="inx-dots">{items.map((_, k) => <i key={k} className={k === i ? 'cur' : res[k] === 1 ? 'ok' : res[k] === 0 ? 'no' : ''} />)}</div>
          </div>
          <div className="inx-card">{items[i].statement}</div>
          <div className="inx-opts">
            {[true, false].map(v => (
              <button key={String(v)} className={'inx-opt' + (picked === null ? '' : v === !!items[i].answer ? ' ok' : picked === v ? ' no' : '')}
                onClick={() => pick(v)}>{v ? 'True' : 'False'}</button>
            ))}
          </div>
          {picked !== null && <div className="inx-why" dangerouslySetInnerHTML={{ __html: (picked === !!items[i].answer ? 'Correct. ' : 'Not quite. ') + inxFmt(items[i].why || '') }} />}
          {picked !== null && (
            <div className="inx-rf-nav"><span />
              <button className="inx-btn" onClick={() => { setI(i + 1); setPicked(null) }}>{i === items.length - 1 ? 'See score' : 'Next'}</button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

function Cloze({ lines, progress, save }) {
  const [open, setOpen] = useState({})
  return (
    <section className="inx-sec">
      <div className="inx-sec-h">
        <h3>Recall mode</h3><span className="inx-tag">fill the blanks</span>
        <button className={'inx-done' + (progress.done?.cloze ? ' on' : '')}
          onClick={() => save({ ...progress, done: { ...progress.done, cloze: !progress.done?.cloze } })}>
          {progress.done?.cloze ? 'Done' : 'Mark done'}
        </button>
      </div>
      <p className="inx-hint">Say the answer in your head first, then tap the blank to check.</p>
      <div className="inx-cloze">
        {lines.map((line, i) => (
          <p key={i}>
            {line.split(/\[\[(.+?)\]\]/).map((seg, k) => {
              if (k % 2 === 0) return <span key={k}>{seg}</span>
              const key = `${i}-${k}`
              const isOpen = !!open[key]
              return (
                <button key={k} className={'inx-blank' + (isOpen ? ' r' : '')}
                  onClick={() => setOpen(o => ({ ...o, [key]: !isOpen }))}>{isOpen ? seg : 'TAP'}</button>
              )
            })}
          </p>
        ))}
      </div>
    </section>
  )
}
