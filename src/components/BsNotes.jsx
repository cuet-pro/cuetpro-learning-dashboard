import { useEffect, useMemo, useState } from 'react'
import {
  ChevronRight, ChevronDown, ChevronLeft, ArrowRight, ArrowLeft, Menu, Check,
  CheckCircle2, Circle, Info, Layers, BookOpen, Target, Gauge, ListChecks,
  Sparkles, Puzzle, Settings2, Pin, Search, TrendingUp, Handshake, Compass,
  Lightbulb, FolderTree, Tag, Key, Printer, ExternalLink, Timer, RotateCcw,
} from 'lucide-react'
import {
  getBsV2Index, loadBsV2Unit, sanitizeBsHtml, inxFmt, roman, IMP_LABEL, impTier,
} from '../lib/bsNotesV2'
import './englishNotes.css'
import './bsPortal.css'
import './bsNotesV2.css'

const PROGRESS_KEY = 'cp_bs_notes'
const INX_KEY = 'cp_bs_inx'
const MODE_KEY = 'cp_bs_inx_mode'

const readJson = (k, fallback) => {
  try { return JSON.parse(localStorage.getItem(k)) || fallback } catch { return fallback }
}
const writeJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* ignore */ } }

const SECTION_ICONS = [Target, Puzzle, Settings2, Pin, Search, TrendingUp, Handshake, Compass, Lightbulb, FolderTree, Tag, Key]

/* ─────────────────────────── module shell ─────────────────────────── */

export default function BsNotes() {
  const idx = useMemo(() => getBsV2Index(), [])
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
  const flat = useMemo(
    () => chapters.flatMap(c => c.topics.map(t => ({ ...t, unitId: c.id }))),
    [chapters],
  )

  useEffect(() => {
    if (!unitId) { setUnit(null); return }
    let alive = true
    setLoading(true)
    loadBsV2Unit(unitId).then(u => { if (alive) { setUnit(u); setLoading(false) } })
    return () => { alive = false }
  }, [unitId])

  const goOverview = () => { setUnitId(null); setTopicId(null); setShowTree(false) }
  const goUnit = (id, nextTab = 'breakdown') => {
    setUnitId(id); setTopicId(null); setTab(nextTab); setShowTree(false)
    const c = chapters.find(x => x.id === id)
    setOpenUnits(s => new Set([...s, id]))
    if (c) setOpenBooks(s => new Set([...s, c.book]))
  }
  const goTopic = (unit, topicId, nextTab = 'notes') => {
    setUnitId(unit); setTopicId(topicId); setTab(nextTab); setShowTree(false)
    setOpenUnits(s => new Set([...s, unit]))
    const c = chapters.find(x => x.id === unit)
    if (c) setOpenBooks(s => new Set([...s, c.book]))
  }

  /* deep link (?subject=Business%20Studies&topic=<id>) and resume */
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

  const toggleBook = id => setOpenBooks(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  const toggleUnit = id => setOpenUnits(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })

  const step = dir => {
    if (!topic) return
    const i = flat.findIndex(t => t.id === topic.id)
    const nxt = flat[i + dir]
    if (nxt) goTopic(nxt.unitId, nxt.id)
  }

  return (
    <div className="en bs-root">
      <aside className={'en-tree' + (showTree ? ' open' : '')}>
        <div className="en-tree-head">
          <span className="en-group-label">CUET Business Studies · {done.size}/{flat.length}</span>
          <button className="en-tree-close" onClick={() => setShowTree(false)} aria-label="Close"><ChevronLeft size={16} /></button>
        </div>
        <button className={'en-chapter-row' + (!unitId ? ' on' : '')} onClick={goOverview}>
          <span className="en-ch-num"><Info size={14} /></span>
          <span className="en-ch-title">Overview</span>
        </button>

        {idx.books.map(b => {
          const bOpen = openBooks.has(b.id)
          const bookChapters = b.chapterIds.map(id => chapters.find(c => c.id === id)).filter(Boolean)
          return (
            <div key={b.id} className="bs-book">
              <button className="en-chapter-row bs-book-row" onClick={() => toggleBook(b.id)} aria-expanded={bOpen}>
                <span className="en-ch-num"><Layers size={13} /></span>
                <span className="en-ch-title">{b.title}</span>
                <span className="en-ch-count">{bookChapters.length}</span>
                {bOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {bOpen && bookChapters.map(c => {
                const uOpen = openUnits.has(c.id)
                return (
                  <div className="en-chapter" key={c.id}>
                    <button
                      className={'en-chapter-row bs-unit-row' + (unitId === c.id && !topicId ? ' on' : '')}
                      onClick={() => { toggleUnit(c.id); goUnit(c.id) }}
                      aria-expanded={uOpen}
                    >
                      <span className="en-ch-num">{roman(c.num)}</span>
                      <span className="en-ch-title">{c.title}</span>
                      <span className={'bs-dot ' + impTier(c.importance)} />
                      <span className="en-ch-count">{c.topics.length}</span>
                      {uOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                    {uOpen && (
                      <div className="en-topics">
                        {c.topics.map(t => (
                          <button
                            key={t.id}
                            className={'en-topic' + (topicId === t.id ? ' on' : '')}
                            onClick={() => goTopic(c.id, t.id)}
                            title={`${t.title} — ${IMP_LABEL[t.importance] || ''}`}
                          >
                            <span className="en-t-num">{c.num}.{t.num}</span>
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

        {!unitId && <Overview idx={idx} onOpenUnit={goUnit} />}

        {unitId && chapter && !topicId && (
          <UnitPage
            chapter={chapter}
            unit={unit}
            loading={loading}
            tab={tab}
            setTab={setTab}
            onOpenTopic={tid => goTopic(chapter.id, tid)}
          />
        )}

        {unitId && chapter && topic && (
          <TopicPage
            chapter={chapter}
            topic={topic}
            unit={unit}
            loading={loading}
            tab={tab}
            setTab={setTab}
            done={done.has(topic.id)}
            onToggleDone={() => toggleDone(topic.id)}
            onStep={step}
            onOverview={goOverview}
          />
        )}
      </div>
    </div>
  )
}

/* ─────────────────────────── overview ─────────────────────────── */

function Overview({ idx, onOpenUnit }) {
  const [tab, setTab] = useState('breakdown')
  const h = idx.home
  const chapters = idx.chapters
  const maxQ = Math.max(...chapters.map(c => midQ(c.avgQuestions)))

  return (
    <div className="bs-ov">
      <header className="en-head">
        <span className="en-chapter-chip">{idx.subject.kicker} · Paper Code 305</span>
        <h2 className="en-title">{idx.subject.title}</h2>
        <p className="en-subdesc">{idx.subject.subtitle}</p>
      </header>

      <div className="en-tabs">
        {[['breakdown', 'Pattern breakdown'], ['units', 'Units'], ['syllabus', 'Syllabus']].map(([id, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'breakdown' && (
        <>
          <p className="bs-note" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(h.notes.pattern) }} />

          <h3 className="bs-h">This year's exam pattern (2026)</h3>
          <div className="gat-stat-row">
            {h.examFacts2026.map(f => (
              <div className="gat-stat" key={f.label}>
                <span className={f.tone === 'pos' ? 'pos' : f.tone === 'neg' ? 'neg' : ''}>{f.value}</span>
                <b>{f.label}</b>
              </div>
            ))}
          </div>
          <p className="bs-note" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(h.perQuestionNote) }} />

          <h3 className="bs-h">Expected difficulty mix</h3>
          <div className="bs-mix">
            {['easy', 'moderate', 'difficult'].map(k => (
              <span key={k} className={'bs-mix-seg ' + k} style={{ width: h.difficultyMix2026[k] + '%' }}>
                {h.difficultyMix2026[k]}%
              </span>
            ))}
          </div>
          <div className="bs-legend">
            <span><i className="bs-sw easy" /> Easy {h.difficultyMix2026.easy}%</span>
            <span><i className="bs-sw moderate" /> Moderate {h.difficultyMix2026.moderate}%</span>
            <span><i className="bs-sw difficult" /> Difficult {h.difficultyMix2026.difficult}%</span>
          </div>
          <p className="bs-note" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(h.notes.difficulty) }} />

          <h3 className="bs-h">Where the 50 questions are likely to come from</h3>
          <div className="bs-bars">
            {chapters.map(c => {
              const n = midQ(c.avgQuestions)
              return (
                <button className="bs-bar-row" key={c.id} onClick={() => onOpenUnit(c.id)}>
                  <span className="bs-bar-label"><b>{roman(c.num)}</b> {c.title}</span>
                  <span className="bs-bar-track">
                    <i className={'bs-bar-fill ' + impTier(c.importance)} style={{ width: (n / maxQ) * 100 + '%' }} />
                  </span>
                  <span className="bs-bar-val">~{n}</span>
                </button>
              )
            })}
          </div>
          <p className="bs-note" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(h.notes.unitBars) }} />

          <h3 className="bs-h">Question formats to practise</h3>
          <div className="bs-fmt-grid">
            {h.questionFormats.map(f => (
              <div className="bs-fmt" key={f.title}>
                <b>{f.title}</b>
                <span dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(f.html) }} />
              </div>
            ))}
          </div>

          <h3 className="bs-h">A short prep checklist</h3>
          <ul className="checklist">
            {h.prepChecklist.map((c, i) => <li key={i} dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(c) }} />)}
          </ul>
        </>
      )}

      {tab === 'units' && (
        <>
          <p className="bs-note" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(h.notes.chaptersImportance) }} />
          <div className="bs-legend">
            <span><i className="bs-sw high" /> HIGH</span>
            <span><i className="bs-sw med" /> MED</span>
            <span><i className="bs-sw low" /> LOW</span>
          </div>
          <p className="bs-note" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(h.notes.chaptersSource) }} />
          {idx.books.map(b => {
            const bookChapters = b.chapterIds.map(id => chapters.find(c => c.id === id)).filter(Boolean)
            return (
              <div className="bs-ov-book" key={b.id}>
                <div className="bs-ov-book-head">
                  <b>{b.title}</b>
                  <span>{bookChapters.length} chapters</span>
                </div>
                {bookChapters.map(c => (
                  <button className="bs-ov-unit" key={c.id} onClick={() => onOpenUnit(c.id)}>
                    <span className="bs-ov-num">{roman(c.num)}</span>
                    <span className="bs-ov-title">{c.title}</span>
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
          <p className="bs-note" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(h.notes.syllabusIntro) }} />
          <div className="bs-pdf">
            <iframe title="CUET Business Studies syllabus" src={`/bs/${h.syllabusPdf}#navpanes=0&toolbar=1`} loading="lazy" />
            <a className="bs-pdf-open" href={`/bs/${h.syllabusPdf}`} target="_blank" rel="noreferrer"><ExternalLink size={13} /> Open in new tab</a>
          </div>

          <h3 className="bs-h">Syllabus at a glance — click any point to jump to its notes</h3>
          {idx.books.map(b => {
            const bookChapters = b.chapterIds.map(id => chapters.find(c => c.id === id)).filter(Boolean)
            return (
              <div className="bs-syl-book" key={b.id}>
                <div className="bs-ov-book-head"><b>{b.title}</b><span>{bookChapters.length} units</span></div>
                {bookChapters.map(c => (
                  <div className="bs-syl-unit" key={c.id}>
                    <div className="bs-syl-head">
                      <button onClick={() => onOpenUnit(c.id)}>{c.unitLabel}: {c.title}</button>
                      <span className={'en-pill ' + impTier(c.importance)}>{(c.importance || 'med').slice(0, 3).toUpperCase()}</span>
                    </div>
                    <ul>
                      {(c.syllabus || []).map((s, i) => (
                        <li key={i}>
                          <button onClick={() => onOpenTopicFromSyllabus(c, s.topicIdx)}>{s.label}</button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )
          })}

          <h3 className="bs-h">CUET syllabus vs CBSE board syllabus — what's different?</h3>
          <p className="bs-note" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(h.notes.syllabusCompare) }} />
          <p className="bs-note" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(h.syllabusCompareLedeHtml) }} />
          <div className="ex-table bs-verify">
            <table>
              <thead><tr><th>Part</th><th>CUET unit</th><th>In CUET syllabus?</th></tr></thead>
              <tbody>
                {idx.books.map(b => b.chapterIds.map((id, i) => {
                  const c = chapters.find(x => x.id === id)
                  if (!c) return null
                  return (
                    <tr key={id}>
                      <td>{i === 0 ? (b.id === 'b1' ? 'Part I — Management' : 'Part II — Finance, Marketing & Consumers') : ''}</td>
                      <td>Unit {roman(c.num)}: {c.title}</td>
                      <td>Covered</td>
                    </tr>
                  )
                }))}
              </tbody>
            </table>
          </div>
          <p className="bs-note" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(h.notes.verifyCaption) }} />
        </>
      )}
    </div>
  )

  function onOpenTopicFromSyllabus(c, topicIdx) {
    const t = c.topics[topicIdx] || c.topics[0]
    if (t) onOpenUnit(c.id, t.id)
  }
}

/* ─────────────────────────── unit page ─────────────────────────── */

function UnitPage({ chapter, unit, loading, tab, setTab, onOpenTopic }) {
  return (
    <div className="bs-unit-page">
      <nav className="en-breadcrumb">
        <button className="bs-crumb" onClick={() => setTab('breakdown')}>Business Studies</button>
        <ChevronRight size={12} /> Unit {roman(chapter.num)}: {chapter.title}
      </nav>
      <header className="en-head">
        <span className="en-chapter-chip">{chapter.unitLabel} · {chapter.topics.length} topics</span>
        <h2 className="en-title">Unit {roman(chapter.num)}: {chapter.title}</h2>
        <p className="en-subdesc">{chapter.desc}</p>
        <div className="en-chips">
          <span className={'en-pill ' + impTier(chapter.importance)}>{IMP_LABEL[chapter.importance] || 'Medium importance'}</span>
          <span className="bs-avg">~{chapter.avgQuestions} questions in CUET</span>
        </div>
      </header>

      <div className="en-tabs">
        {[['breakdown', 'Pattern breakdown'], ['ncert', 'Marked NCERT'], ['cheat', 'Cheat sheet']].map(([id, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'breakdown' && (
        <>
          <p className="bs-note">
            Importance, weightage, heat map and difficulty notes below are our own editorial judgement to help you
            prioritise revision — not official CUET statistics. NTA does not publish chapter- or topic-wise data.
          </p>
          <div className="bs-stat-cards">
            <div className={'bs-stat ' + impTier(chapter.importance)}>
              <span>Average weightage</span>
              <b>{IMP_LABEL[chapter.importance] || 'Medium importance'}</b>
            </div>
            <div className={'bs-stat ' + impTier(chapter.importance)}>
              <span>Avg. questions in CUET</span>
              <b>{chapter.avgQuestions}</b>
            </div>
          </div>

          <h3 className="bs-h">Topic heat map <small>rated out of 5</small></h3>
          <div className="heat-list">
            {chapter.topics.map(t => {
              const score = t.importance === 'high' ? 5 : t.importance === 'low' ? 1 : 3
              return (
                <button className="heat-row" key={t.id} onClick={() => onOpenTopic(t.id)}>
                  <span className="heat-num">{chapter.num}.{t.num}</span>
                  <span className="heat-title">{t.title}</span>
                  <span className="heat-squares">
                    {[1, 2, 3, 4, 5].map(i => (
                      <i key={i} className={'heat-square ' + (i <= score ? impTier(t.importance) : 'off')} />
                    ))}
                  </span>
                  <span className="heat-val">{score}/5</span>
                  <span className="heat-arrow"><ChevronRight size={14} /></span>
                </button>
              )
            })}
          </div>

          <h3 className="bs-h">Tips and tricks for this unit</h3>
          <div className="bs-tip-grid">
            {(chapter.tips || []).map((t, i) => (
              <div className="bs-tip" key={i}><b>{t.title}</b><span>{t.detail}</span></div>
            ))}
          </div>

          <h3 className="bs-h">Most difficult sections and questions</h3>
          <div className="bs-tip-grid">
            {(chapter.difficult || []).map((t, i) => (
              <div className="bs-tip hard" key={i}><b>{t.title}</b><span>{t.detail}</span></div>
            ))}
          </div>

          <button className="btn btn-primary-sm bs-start" onClick={() => onOpenTopic(chapter.topics[0]?.id)}>
            Start first topic <ArrowRight size={13} />
          </button>
        </>
      )}

      {tab === 'ncert' && <NcertCard chapter={chapter} />}

      {tab === 'cheat' && (
        loading || !unit
          ? <p className="muted-empty">Loading cheat sheet…</p>
          : <CheatSheet chapter={chapter} unit={unit} />
      )}
    </div>
  )
}

function NcertCard({ chapter }) {
  const n = chapter.ncert || {}
  if (!n.src) {
    return (
      <div className="bs-ncert">
        <p><b>{chapter.title}</b> — no separate chapter in this NCERT edition.</p>
        <p className="bs-note">The portal notes for this unit are compiled from general reference material.</p>
      </div>
    )
  }
  return (
    <div className="bs-ncert">
      <span className="bs-ncert-label">Official NCERT chapter</span>
      <b>{n.label}</b>
      <p className="bs-note">Opens the exact same textbook file straight from ncert.nic.in.</p>
      <a className="btn btn-outline-sm" href={n.src} target="_blank" rel="noreferrer">
        <ExternalLink size={13} /> Open PDF
      </a>
    </div>
  )
}

/* ─────────────────────────── cheat sheet ─────────────────────────── */

function CheatSheet({ chapter, unit }) {
  const html = useMemo(() => {
    let out = sanitizeBsHtml(unit.cheatSheetHtml || '')
    const chips = (unit.terms || []).map(t => `<span>${t[0]}</span>`).join('')
    if (chips) {
      out = out.includes('cs-chips')
        ? out.replace(/<div class="cs-chips"[^>]*>/, m => m + chips)
        : out
    }
    const rows = (unit.timeline || [])
    if (rows.length) {
      const table = '<h3>Important dates, laws and thinkers</h3><div class="ex-table"><table><thead><tr><th>Date / Year</th><th>Event / Law</th><th>Key person / body</th></tr></thead><tbody>'
        + rows.map(t => `<tr><td>${t[0]}</td><td>${t[1]}</td><td>${t[2] || '—'}</td></tr>`).join('')
        + '</tbody></table></div>'
      out = out.includes('cs-dates') ? out.replace(/<div class="cs-dates"[^>]*><\/div>/, `<div class="cs-dates">${table}</div>`) : out + table
    }
    return out
  }, [unit])

  return (
    <>
      <div className="bs-cheat-head">
        <div>
          <span className="en-chapter-chip">Last-minute revision</span>
          <h3 className="bs-h-flat">Cheat sheet and mnemonics</h3>
          <p className="bs-note">Everything on one scroll — key facts, memory tricks and the glossary for “{chapter.title}”. Read this the night before the exam.</p>
        </div>
        <button className="btn btn-outline-sm" onClick={() => window.print()}><Printer size={13} /> Download PDF</button>
      </div>
      <div className="bs-content"><div className="bs-cheat-print cs" dangerouslySetInnerHTML={{ __html: html }} /></div>
    </>
  )
}

/* ─────────────────────────── topic page ─────────────────────────── */

function TopicPage({ chapter, topic, unit, loading, tab, setTab, done, onToggleDone, onStep, onOverview }) {
  return (
    <div className="bs-topic-page">
      <nav className="en-breadcrumb">
        <button className="bs-crumb" onClick={onOverview}>Business Studies</button>
        <ChevronRight size={12} />
        <button className="bs-crumb" onClick={() => onOverview()}>{chapter.unitLabel}</button>
        <ChevronRight size={12} /> {topic.title}
      </nav>

      <header className="en-head">
        <span className="en-chapter-chip">{chapter.unitLabel} · {chapter.title}</span>
        <h2 className="en-title">{topic.title}</h2>
        <div className="en-chips">
          <span className={'en-pill ' + impTier(topic.importance)}>{(topic.importance || 'med').toUpperCase()} priority</span>
          <button className={'en-done-btn' + (done ? ' on' : '')} onClick={onToggleDone}>
            {done ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            {done ? 'Completed' : 'Mark done'}
          </button>
        </div>
      </header>

      <div className="en-tabs">
        {[['notes', 'Notes'], ['ncert', 'Marked NCERT'], ['practice', 'Practice']].map(([id, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'notes' && (loading || !unit
        ? <p className="muted-empty">Loading notes…</p>
        : <NotesPane data={unit.topics[topic.id]} topic={topic} onPractice={() => setTab('practice')} />)}

      {tab === 'ncert' && <NcertCard chapter={chapter} />}

      {tab === 'practice' && (loading || !unit
        ? <p className="muted-empty">Loading practice…</p>
        : <PracticePane data={unit.topics[topic.id]} topic={topic} />)}

      <div className="en-pager">
        <button className="btn btn-outline-sm" onClick={() => onStep(-1)}><ArrowLeft size={13} /> Previous topic</button>
        <button className="btn btn-outline-sm" onClick={onOverview}>Overview</button>
        <button className="btn btn-outline-sm" onClick={() => onStep(1)}>Next topic <ArrowRight size={13} /></button>
      </div>
    </div>
  )
}

/* ─────────────────────────── notes pane ─────────────────────────── */

function NotesPane({ data, topic, onPractice }) {
  const [mode, setMode] = useState(() => readJson(MODE_KEY, 'inx') === 'classic' ? 'classic' : 'inx')
  const [progress, setProgress] = useState(() => readJson(INX_KEY, {})[topic.id] || { done: {}, known: [] })

  useEffect(() => {
    setProgress(readJson(INX_KEY, {})[topic.id] || { done: {}, known: [] })
  }, [topic.id])

  const save = next => {
    setProgress(next)
    const all = readJson(INX_KEY, {})
    all[topic.id] = next
    writeJson(INX_KEY, all)
  }
  const setModePersist = m => { setMode(m); writeJson(MODE_KEY, m) }

  if (!data) return <p className="muted-empty">No notes for this topic.</p>
  const D = data.interactive || {}
  const doneCount = ['try', 'defs', 'sort', 'tf', 'cloze'].filter(k => progress.done?.[k]).length

  return (
    <div className="bs-content">
    <div className="inx">
      <div className="inx-bar">
        <div className="inx-switch">
          <button className={mode === 'inx' ? 'on' : ''} onClick={() => setModePersist('inx')}>Interactive</button>
          <button className={mode === 'classic' ? 'on' : ''} onClick={() => setModePersist('classic')}>Classic notes</button>
        </div>
        {mode === 'inx' && (
          <div className="inx-prog">
            <svg className="inx-ring" viewBox="0 0 34 34">
              <circle className="bg" cx="17" cy="17" r="14" />
              <circle className="fg" cx="17" cy="17" r="14" strokeDasharray={`${(doneCount / 5) * 88} 88`} />
            </svg>
            <span>{doneCount}/5 activities done</span>
          </div>
        )}
      </div>

      {mode === 'classic' ? (
        <div className="bs-content"><div className="cx" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(D.classic || '') }} /></div>
      ) : (
        <div className="inx-body">
          <InteractiveSections D={D} data={data} topic={topic} progress={progress} save={save} onPractice={onPractice} />
        </div>
      )}
    </div>
    </div>
  )
}

function DoneBtn({ id, progress, save }) {
  const on = !!progress.done?.[id]
  return (
    <button
      className={'inx-done' + (on ? ' on' : '')}
      onClick={() => save({ ...progress, done: { ...progress.done, [id]: !on } })}
    >{on ? 'Done' : 'Mark done'}</button>
  )
}

function InteractiveSections({ D, data, topic, progress, save, onPractice }) {
  const tier = impTier(topic.importance)
  return (
    <>
      <div className="inx-hero">
        <p className="k">Topic snapshot · NCERT-based · revise without opening the book</p>
        <p className="h" dangerouslySetInnerHTML={{ __html: inxFmt(D.hook) }} />
        <div className="inx-pillrow">
          <span className={'inx-chip ' + tier}>CUET priority: {tier.toUpperCase()}</span>
          {D.cuet && <span className="inx-chip">{D.cuet}</span>}
        </div>
      </div>

      <section className="inx-sec">
        <div className="inx-sec-h"><h3>At a glance</h3><span className="inx-tag">4 things to hold</span></div>
        <div className="inx-glance">
          {(D.tiles || []).map((it, i) => (
            <div className="inx-tile" key={i}>
              <span className="n" dangerouslySetInnerHTML={{ __html: inxFmt(it[0]) }} />
              <span className="l" dangerouslySetInnerHTML={{ __html: inxFmt(it[1]) }} />
            </div>
          ))}
        </div>
      </section>

      <section className="inx-sec">
        <div className="inx-sec-h"><h3>Understand it</h3><span className="inx-tag">the whole idea, in plain words</span></div>
        <div className="inx-learn">
          {(D.learn || []).map((c, i) => {
            const Ic = SECTION_ICONS[i % SECTION_ICONS.length]
            return (
              <div className={'inx-lc' + (c.wide ? ' wide' : '')} key={i}>
                <h4><i><Ic size={14} /></i>{c.h}</h4>
                <div dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(c.html) }} />
              </div>
            )
          })}
        </div>
      </section>

      {(D.formula || []).length > 0 && (
        <section className="inx-sec">
          <div className="inx-sec-h"><h3>{D.formula.length > 1 ? 'Formulas to know' : 'Formula'}</h3><span className="inx-tag">learn by heart</span></div>
          {D.formula.map((f, i) => (
            <div className="inx-eq" key={i}>
              <p style={{ margin: '0 0 6px', fontWeight: 800 }}>{f[0]}</p>
              <div className="e" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(f[1]) }} />
            </div>
          ))}
        </section>
      )}

      {D.try && (
        <TrySection D={D} progress={progress} save={save} />
      )}

      {data.compare && <CompareTable compare={data.compare} />}

      {data.flow && (
        <section className="inx-sec">
          <div className="inx-sec-h"><h3>{data.flow.cap || 'Process at a glance'}</h3><span className="inx-tag">in this order</span></div>
          <div className="inx-flow">
            {data.flow.steps.map((s, i) => (
              <span key={i} className="inx-flow-item">
                {i > 0 && <span className="inx-arr">→</span>}
                <span className="inx-fn"><i>Step {i + 1}</i><b>{s}</b></span>
              </span>
            ))}
          </div>
        </section>
      )}

      {data.pyramid && (
        <section className="inx-sec">
          <div className="inx-sec-h"><h3>Maslow's hierarchy of needs</h3><span className="inx-tag">bottom is satisfied first</span></div>
          <div className="inx-pyr">
            {data.pyramid.map((l, i) => (
              <div key={i} style={{ width: (44 + i * 14) + '%' }}><b>{l[0]}</b>{l[1]}</div>
            ))}
          </div>
        </section>
      )}

      {data.definitions?.length > 0 && (
        <TermsSection defs={data.definitions} progress={progress} save={save} />
      )}

      {D.sort && <RapidSection id="sort" title={D.sort.title} tag="classify · rapid fire" items={D.sort.items}
        makeOpts={it => D.sort.cats.map((c, k) => ({ t: c, ok: k === it[1] }))}
        progress={progress} save={save} />}

      {D.tf && <RapidSection id="tf" title="CUET trap: true or false?" tag="rapid fire · spot the trap" items={D.tf}
        makeOpts={it => [{ t: 'True', ok: !!it[1] }, { t: 'False', ok: !it[1] }]}
        progress={progress} save={save} />}

      {D.cloze && <ClozeSection lines={D.cloze} progress={progress} save={save} />}

      <section className="inx-sec">
        <div className="inx-sec-h"><h3>Lock it in</h3><span className="inx-tag">memory trick · traps</span></div>
        <div className="inx-two">
          <div className="inx-mn"><span className="t">Memory trick</span><div dangerouslySetInnerHTML={{ __html: inxFmt(D.mn) }} /></div>
          <div className="inx-mn inx-traps">
            <span className="t">Common traps</span>
            <ul>{(D.traps || []).map((x, i) => <li key={i} dangerouslySetInnerHTML={{ __html: inxFmt(x) }} />)}</ul>
          </div>
        </div>
      </section>

      <div className="inx-end">
        <p>Done with the notes? Test yourself with the quick flashcards.</p>
        <button className="inx-btn" onClick={onPractice}>Open practice <ArrowRight size={13} /></button>
      </div>
    </>
  )
}

function TrySection({ D, progress, save }) {
  const [open, setOpen] = useState(false)
  return (
    <section className="inx-sec">
      <div className="inx-sec-h">
        <h3>Try this first</h3><span className="inx-tag">case study · think, then reveal</span>
        <DoneBtn id="try" progress={progress} save={save} />
      </div>
      <div className="inx-try">
        <p className="q" dangerouslySetInnerHTML={{ __html: inxFmt(D.try.q) }} />
        {!open && <button className="inx-btn" onClick={() => setOpen(true)}>Reveal the working</button>}
        {open && (
          <div className="a">
            {(D.try.steps || []).map((x, i) => (
              <p key={i} style={{ margin: '0 0 6px' }}><b>{i + 1}.</b> <span dangerouslySetInnerHTML={{ __html: inxFmt(x) }} /></p>
            ))}
            <p style={{ margin: '8px 0 0' }}><b>Answer:</b> <span dangerouslySetInnerHTML={{ __html: inxFmt(D.try.a) }} /></p>
          </div>
        )}
      </div>
    </section>
  )
}

function CompareTable({ compare }) {
  return (
    <section className="inx-sec">
      <div className="inx-sec-h"><h3>{compare.cap || 'Compare and contrast'}</h3><span className="inx-tag">side by side</span></div>
      <div className="ex-table">
        <table>
          <thead>
            <tr><th>{compare.basis || 'Basis'}</th>{compare.cols.map((h, i) => <th key={i}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {compare.rows.map((r, i) => (
              <tr key={i}>{r.map((c, k) => <td key={k} dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(c) }} />)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function TermsSection({ defs, progress, save }) {
  const known = progress.known || []
  const toggle = name => {
    const has = known.includes(name)
    save({ ...progress, known: has ? known.filter(x => x !== name) : [...known, name] })
  }
  return (
    <section className="inx-sec">
      <div className="inx-sec-h">
        <h3>Key terms</h3><span className="inx-tag">tap to flip · tick when known</span>
        <DoneBtn id="defs" progress={progress} save={save} />
      </div>
      <div className="inx-flips">
        {defs.map(([term, def], i) => {
          const isKnown = known.includes(term)
          return (
            <TermCard key={i} term={term} def={def} known={isKnown} onToggle={() => toggle(term)} />
          )
        })}
      </div>
    </section>
  )
}

function TermCard({ term, def, known, onToggle }) {
  const [flip, setFlip] = useState(false)
  return (
    <div className={'inx-flip' + (flip ? ' on' : '') + (known ? ' known' : '')} role="button" tabIndex={0}
      onClick={() => setFlip(f => !f)}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlip(f => !f) } }}
    >
      <div className="in">
        <div className="f"><span>{term}</span><small>tap to flip</small></div>
        <div className="b" dangerouslySetInnerHTML={{ __html: sanitizeBsHtml(def) }} />
      </div>
      <button className="tick" onClick={e => { e.stopPropagation(); onToggle() }}>{known ? 'Known' : 'Know it?'}</button>
    </div>
  )
}

function RapidSection({ id, title, tag, items, makeOpts, progress, save }) {
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [res, setRes] = useState([])
  const [picked, setPicked] = useState(null)
  const [why, setWhy] = useState('')

  const restart = () => { setI(0); setScore(0); setRes([]); setPicked(null); setWhy('') }
  const opts = items?.[i] ? makeOpts(items[i]) : []
  const finished = i >= (items?.length || 0)

  useEffect(() => {
    if (finished && score === items.length && items.length) {
      if (!progress.done?.[id]) save({ ...progress, done: { ...progress.done, [id]: true } })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished])

  const pick = k => {
    if (picked !== null) return
    const ok = opts[k].ok
    setPicked(k)
    setRes(r => { const n = [...r]; n[i] = ok ? 1 : 0; return n })
    if (ok) setScore(s => s + 1)
    setWhy(items[i][2] || '')
  }
  const next = () => { setI(v => v + 1); setPicked(null); setWhy('') }

  return (
    <section className="inx-sec">
      <div className="inx-sec-h">
        <h3>{title}</h3><span className="inx-tag">{tag}</span>
        <DoneBtn id={id} progress={progress} save={save} />
      </div>
      {finished ? (
        <div className="inx-card">
          Score: {score} / {items.length}{score === items.length ? ' — perfect.' : score >= items.length / 2 ? ' — nice, review the misses.' : ' — revisit the notes above and retry.'}
          <div><button className="inx-btn" onClick={restart}><RotateCcw size={13} /> Retry</button></div>
        </div>
      ) : (
        <>
          <div className="inx-rf-top">
            <span>Q {i + 1} of {items.length}</span>
            <div className="inx-dots">
              {items.map((_, k) => <i key={k} className={k === i ? 'cur' : res[k] === 1 ? 'ok' : res[k] === 0 ? 'no' : ''} />)}
            </div>
          </div>
          <div className="inx-card" dangerouslySetInnerHTML={{ __html: inxFmt(items[i][0]) }} />
          <div className="inx-opts">
            {opts.map((o, k) => (
              <button
                key={k}
                className={'inx-opt' + (picked === null ? '' : o.ok ? ' ok' : picked === k ? ' no' : '')}
                onClick={() => pick(k)}
                dangerouslySetInnerHTML={{ __html: inxFmt(o.t) }}
              />
            ))}
          </div>
          {picked !== null && (
            <div className="inx-why" dangerouslySetInnerHTML={{ __html: (opts[picked].ok ? 'Correct. ' : 'Not quite. ') + inxFmt(why) }} />
          )}
          {picked !== null && (
            <div className="inx-rf-nav">
              <span />
              <button className="inx-btn" onClick={next}>{i === items.length - 1 ? 'See score' : 'Next'}</button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

function ClozeSection({ lines, progress, save }) {
  const [open, setOpen] = useState({})
  return (
    <section className="inx-sec">
      <div className="inx-sec-h">
        <h3>Recall mode</h3><span className="inx-tag">fill the blanks</span>
        <DoneBtn id="cloze" progress={progress} save={save} />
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
                  onClick={() => setOpen(o => ({ ...o, [key]: !isOpen }))}>
                  {isOpen ? seg : 'TAP'}
                </button>
              )
            })}
          </p>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────── practice ─────────────────────────── */

function PracticePane({ data, topic }) {
  const [tool, setTool] = useState(null)
  if (!data) return <p className="muted-empty">No practice for this topic.</p>
  if (tool === 'test') return <><BackBar onBack={() => setTool(null)} /><TestZone quiz={data.quiz || []} /></>
  if (tool === 'cards') return <><BackBar onBack={() => setTool(null)} /><FlashCards cards={data.flashcards || []} /></>
  if (tool === 'match') return <><BackBar onBack={() => setTool(null)} /><MatchGame pairs={data.match || []} /></>
  return (
    <div className="bs-practice">
      {[
        ['test', 'Test zone', 'Exam mode: activated.', Timer],
        ['cards', 'Flash cards', 'Quick peeks, fast wins.', Sparkles],
        ['match', 'Match the following', 'Connect the dots, literally.', Puzzle],
      ].map(([id, title, sub, Ic]) => (
        <button className="bs-practice-card" key={id} onClick={() => setTool(id)}>
          <span className="bs-practice-ic"><Ic size={16} /></span>
          <b>{title}</b>
          <span>{sub}</span>
          <ChevronRight size={14} />
        </button>
      ))}
    </div>
  )
}

function BackBar({ onBack }) {
  return (
    <div className="bs-backbar">
      <button className="btn btn-outline-sm" onClick={onBack}><ArrowLeft size={13} /> Back to practice</button>
    </div>
  )
}

function shuffle(a) {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] }
  return r
}

function TestZone({ quiz }) {
  const items = useMemo(() => quiz.map(it => {
    if (!it.shuffle) return it
    const order = shuffle(it.options.map((_, i) => i))
    return { ...it, options: order.map(i => it.options[i]), correct: order.indexOf(it.correct) }
  }), [quiz])
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState(() => items.map(() => null))
  const [skipped, setSkipped] = useState(() => items.map(() => false))
  const [left, setLeft] = useState(items.length * 72)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (done || !items.length) return
    const t = setInterval(() => setLeft(v => { if (v <= 1) { setDone(true); return 0 } return v - 1 }), 1000)
    return () => clearInterval(t)
  }, [done, items.length])

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  if (!items.length) return <p className="muted-empty">No quiz questions available for this topic yet.</p>

  if (done) {
    const correct = items.filter((it, i) => answers[i] === it.correct).length
    const wrong = items.filter((it, i) => answers[i] !== null && answers[i] !== it.correct).length
    const skippedN = items.filter((it, i) => answers[i] === null).length
    return (
      <div className="quiz-results">
        <h3>Test ended</h3>
        <p className="quiz-score">{correct * 5 - wrong} / {items.length * 5} marks</p>
        <p className="bs-note">{correct} of {items.length} correct ({Math.round((correct / items.length) * 100)}%) · CUET marking: +5 correct, −1 wrong, 0 skipped</p>
        <div className="quiz-res-boxes">
          <span className="ok">{correct} correct</span>
          <span className="no">{wrong} incorrect</span>
          <span>{skippedN} skipped</span>
        </div>
        <button className="btn btn-outline-sm" onClick={() => { setIdx(0); setAnswers(items.map(() => null)); setSkipped(items.map(() => false)); setLeft(items.length * 72); setDone(false) }}>
          <RotateCcw size={13} /> Try again
        </button>
        <div className="quiz-review">
          {items.map((it, i) => {
            const mine = answers[i]
            const status = mine === null ? 'SKIPPED' : mine === it.correct ? 'CORRECT' : 'INCORRECT'
            return (
              <div className={'quiz-rev ' + status.toLowerCase()} key={i}>
                <span className={'quiz-rev-pill ' + status.toLowerCase()}>{status}</span>
                <p className="quiz-rev-q">{it.q}</p>
                <p className="quiz-rev-a">Your answer: {mine === null ? '—' : `${'ABCD'[mine]}. ${it.options[mine]}`}</p>
                {mine !== it.correct && <p className="quiz-rev-a ok">Correct: {'ABCD'[it.correct]}. {it.options[it.correct]}</p>}
                {it.explain && <p className="quiz-rev-e">{it.explain}</p>}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const item = items[idx]
  return (
    <div className="quiz-layout">
      <div className="quiz-sidebar">
        <div className="quiz-sidebar-label">Questions</div>
        <div className="quiz-tile-grid">
          {items.map((_, i) => (
            <button key={i} type="button"
              className={'quiz-tile' + (i === idx ? ' current' : answers[i] !== null ? ' answered' : skipped[i] ? ' skipped' : '')}
              onClick={() => setIdx(i)}>{i + 1}</button>
          ))}
        </div>
        <div className="quiz-legend">
          <span><i className="ql-dot answered" /> Answered</span>
          <span><i className="ql-dot skipped" /> Skipped</span>
          <span><i className="ql-dot current" /> Current</span>
        </div>
      </div>
      <div className="quiz-main">
        <div className="quiz-top-row">
          <div className="quiz-progress">
            Question {idx + 1} of {items.length}
            <span className={'quiz-diff-pill quiz-diff-' + (item.difficulty || 'medium').toLowerCase()}>{item.difficulty}</span>
          </div>
          <div className="quiz-timer">{fmt(left)}</div>
        </div>
        <div className="quiz-type-pill">{item.type}</div>
        <div className="quiz-card">
          <div className="quiz-q">{item.q}</div>
          {item.options.map((opt, i) => (
            <button key={i} type="button" className={'quiz-opt' + (answers[idx] === i ? ' selected' : '')}
              onClick={() => setAnswers(a => { const n = [...a]; n[idx] = i; return n })}>
              <span className="quiz-opt-radio" aria-hidden="true" /><span>{opt}</span>
            </button>
          ))}
        </div>
        <div className="quiz-actions">
          <button className="quiz-skip-btn" type="button"
            onClick={() => { setSkipped(s => { const n = [...s]; n[idx] = true; return n }); if (idx < items.length - 1) setIdx(idx + 1) }}>
            Skip question
          </button>
          <button className="quiz-nav-btn" type="button"
            onClick={() => { if (idx === items.length - 1) setDone(true); else setIdx(idx + 1) }}>
            {idx === items.length - 1 ? 'Submit test' : 'Next question →'}
          </button>
        </div>
      </div>
    </div>
  )
}

function FlashCards({ cards }) {
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)
  const [known, setKnown] = useState({})
  if (!cards.length) return <p className="muted-empty">No flash cards available for this topic yet.</p>
  const it = cards[i]
  const n = cards.length
  const go = d => { setI((i + d + n) % n); setFlip(false) }
  return (
    <div className="fx">
      <div className="fx-top">
        <span>Card {i + 1} / {n}</span>
        <div className="fx-bar"><i style={{ width: ((i + 1) / n) * 100 + '%' }} /></div>
        <span>{Object.keys(known).length} / {n} mastered</span>
      </div>
      <div className="fx-scene">
        <div className={'fx-card' + (flip ? ' on' : '')} role="button" tabIndex={0}
          onClick={() => setFlip(f => !f)}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlip(f => !f) } }}>
          <div className="fx-face fx-front">
            <span className="fx-kind">{it.k}</span>
            <p className="fx-q" dangerouslySetInnerHTML={{ __html: inxFmt(it.q) }} />
            <span className="fx-hint">Tap to flip</span>
          </div>
          <div className="fx-face fx-back">
            <span className="fx-kind">{it.k}</span>
            <p className="fx-ans" dangerouslySetInnerHTML={{ __html: inxFmt(it.ans) }} />
            <p className="fx-asked" dangerouslySetInnerHTML={{ __html: inxFmt(it.q) }} />
            <span className="fx-hint">Tap to flip back</span>
          </div>
        </div>
      </div>
      <div className="fx-nav">
        <button className="btn btn-outline-sm" onClick={() => go(-1)}>Prev</button>
        <button className="btn btn-outline-sm" onClick={() => { setKnown(k => { const n2 = { ...k }; delete n2[i]; return n2 }); go(1) }}>Shaky</button>
        <button className="btn btn-outline-sm" onClick={() => { setKnown(k => ({ ...k, [i]: true })); go(1) }}>Got it</button>
        <button className="btn btn-outline-sm" onClick={() => go(1)}>Next</button>
      </div>
    </div>
  )
}

function MatchGame({ pairs }) {
  const [left, setLeft] = useState(() => shuffle(pairs.map((_, i) => i)))
  const [right, setRight] = useState(() => shuffle(pairs.map((_, i) => i)))
  const [selL, setSelL] = useState(null)
  const [selR, setSelR] = useState(null)
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [flash, setFlash] = useState(false)

  useEffect(() => {
    if (selL === null || selR === null) return
    setMoves(m => m + 1)
    if (selL === selR) {
      setMatched(m => [...m, selL]); setSelL(null); setSelR(null)
    } else {
      setFlash(true)
      const t = setTimeout(() => { setFlash(false); setSelL(null); setSelR(null) }, 700)
      return () => clearTimeout(t)
    }
  }, [selL, selR])

  if (!pairs.length) return <p className="muted-empty">No matching pairs available for this topic yet.</p>

  return (
    <div className="match-wrap">
      <div className="match-meta"><span>Moves {moves}</span><span>Matched {matched.length} / {pairs.length}</span></div>
      <div className={'match-grid' + (flash ? ' flash' : '')}>
        <div className="match-col">
          <div className="match-col-label">Term</div>
          {left.map(i => (
            <button key={i} className={'match-item' + (matched.includes(i) ? ' matched' : '') + (selL === i ? ' selected' : '')}
              disabled={matched.includes(i)} onClick={() => setSelL(i)}>{pairs[i][0]}</button>
          ))}
        </div>
        <div className="match-col">
          <div className="match-col-label">Match</div>
          {right.map(i => (
            <button key={i} className={'match-item' + (matched.includes(i) ? ' matched' : '') + (selR === i ? ' selected' : '')}
              disabled={matched.includes(i)} onClick={() => setSelR(i)}>{pairs[i][1]}</button>
          ))}
        </div>
      </div>
      {matched.length === pairs.length && <p className="match-done">All pairs matched.</p>}
      <div className="match-actions">
        <button className="btn btn-outline-sm" onClick={() => { setLeft(shuffle(pairs.map((_, i) => i))); setRight(shuffle(pairs.map((_, i) => i))); setSelL(null); setSelR(null); setMatched([]); setMoves(0) }}>Restart round</button>
        <button className="btn btn-outline-sm" onClick={() => { setLeft(shuffle(pairs.map((_, i) => i))); setRight(shuffle(pairs.map((_, i) => i))); setSelL(null); setSelR(null) }}>Shuffle again</button>
      </div>
    </div>
  )
}

function midQ(range) {
  if (typeof range === 'number') return range
  const m = String(range || '').match(/([\d.]+)\s*[-–]\s*([\d.]+)/)
  if (m) return (Number(m[1]) + Number(m[2])) / 2
  const n = parseFloat(range)
  return Number.isFinite(n) ? n : 1
}
