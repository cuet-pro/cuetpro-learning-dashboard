import { useEffect, useMemo, useState } from 'react'
import {
  ChevronRight, ChevronDown, ChevronLeft, ArrowRight, ArrowLeft, Menu, Check,
  CheckCircle2, Circle, Layers, ExternalLink, Info, BookOpen,
} from 'lucide-react'
import { getGeoIndex, loadGeoChapter, sanitizeGeoHtml, roman, tierOf, tierLabel, tierClass } from '../lib/geoNotes'
import './englishNotes.css'
import './geoPortal.css'
import './geoNotes.css'

const PROGRESS_KEY = 'cp_geo_notes'
const readJson = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) || f } catch { return f } }
const writeJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* ignore */ } }

export default function GeoNotes() {
  const idx = useMemo(() => getGeoIndex(), [])
  const chapters = idx.chapters
  const [chapterId, setChapterId] = useState(null)
  const [topicId, setTopicId] = useState(null)
  const [tab, setTab] = useState('pattern')
  const [body, setBody] = useState(null)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(() => new Set(readJson(PROGRESS_KEY, {}).done || []))
  const [showTree, setShowTree] = useState(false)
  const [openBooks, setOpenBooks] = useState(() => new Set(idx.books.map(b => b.id)))
  const [openChapters, setOpenChapters] = useState(() => new Set())

  const chapter = chapters.find(c => c.id === chapterId) || null
  const topic = chapter ? chapter.topics.find(t => t.id === topicId) || null : null
  const flat = useMemo(() => chapters.flatMap(c => c.topics.map(t => ({ ...t, chapterId: c.id }))), [chapters])

  useEffect(() => {
    if (!chapterId) { setBody(null); return }
    let alive = true
    setLoading(true)
    loadGeoChapter(chapterId).then(d => { if (alive) { setBody(d); setLoading(false) } })
    return () => { alive = false }
  }, [chapterId])

  const goOverview = () => { setChapterId(null); setTopicId(null); setShowTree(false) }
  const goChapter = (id, nextTab = 'pattern') => {
    setChapterId(id); setTopicId(null); setTab(nextTab); setShowTree(false)
    setOpenChapters(s => new Set([...s, id]))
    const c = chapters.find(x => x.id === id)
    if (c) setOpenBooks(s => new Set([...s, c.book]))
  }
  const goTopic = (cid, tid) => {
    setChapterId(cid); setTopicId(tid); setShowTree(false)
    setOpenChapters(s => new Set([...s, cid]))
    const c = chapters.find(x => x.id === cid)
    if (c) setOpenBooks(s => new Set([...s, c.book]))
    writeJson(PROGRESS_KEY, { ...readJson(PROGRESS_KEY, {}), last: tid })
  }

  useEffect(() => {
    const last = readJson(PROGRESS_KEY, {}).last
    const hit = last ? flat.find(t => t.id === last) : null
    if (hit) goTopic(hit.chapterId, hit.id)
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
    if (nxt) goTopic(nxt.chapterId, nxt.id)
  }

  return (
    <div className="en geo-root">
      <aside className={'en-tree' + (showTree ? ' open' : '')}>
        <div className="en-tree-head">
          <span className="en-group-label">CUET Geography · {done.size}/{flat.length}</span>
          <button className="en-tree-close" onClick={() => setShowTree(false)} aria-label="Close"><ChevronLeft size={16} /></button>
        </div>
        <button className={'en-chapter-row' + (!chapterId ? ' on' : '')} onClick={goOverview}>
          <span className="en-ch-num"><Info size={14} /></span>
          <span className="en-ch-title">Overview</span>
        </button>

        {idx.books.map(b => {
          const bOpen = openBooks.has(b.id)
          const list = b.chapterIds.map(id => chapters.find(c => c.id === id)).filter(Boolean)
          return (
            <div key={b.id} className="geo-book">
              <button className="en-chapter-row geo-book-row" aria-expanded={bOpen}
                onClick={() => setOpenBooks(s => { const n = new Set(s); n.has(b.id) ? n.delete(b.id) : n.add(b.id); return n })}>
                <span className="en-ch-num"><Layers size={13} /></span>
                <span className="en-ch-title">{b.title}</span>
                <span className="en-ch-count">{list.length}</span>
                {bOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {bOpen && list.map(c => {
                const cOpen = openChapters.has(c.id)
                return (
                  <div className="en-chapter" key={c.id}>
                    <button className={'en-chapter-row geo-chapter-row' + (chapterId === c.id && !topicId ? ' on' : '')}
                      aria-expanded={cOpen}
                      onClick={() => { setOpenChapters(s => { const n = new Set(s); n.has(c.id) ? n.delete(c.id) : n.add(c.id); return n }); goChapter(c.id) }}>
                      <span className="en-ch-num">{c.num}</span>
                      <span className="en-ch-title">{c.title}</span>
                      <span className={'geo-dot ' + tierClass(tierOf(c.id))} />
                      <span className="en-ch-count">{c.topics.length}</span>
                      {cOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                    {cOpen && (
                      <div className="en-topics">
                        {c.topics.map(t => (
                          <button key={t.id} className={'en-topic' + (topicId === t.id ? ' on' : '')}
                            onClick={() => goTopic(c.id, t.id)} title={t.label}>
                            <span className="en-t-num">{c.num}.{t.num}</span>
                            <span className="en-t-title">{t.label}</span>
                            {done.has(t.id) && <Check size={13} className="en-done-ic" />}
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
        <button className="en-chapters-btn" onClick={() => setShowTree(true)}><Menu size={14} /> Chapters</button>

        {!chapterId && <Overview idx={idx} onOpenChapter={goChapter} onOpenTopic={goTopic} />}

        {chapter && !topic && (
          <ChapterPage chapter={chapter} data={body} loading={loading} tab={tab} setTab={setTab}
            onOpenTopic={tid => goTopic(chapter.id, tid)} idx={idx} />
        )}

        {chapter && topic && (
          <TopicPage chapter={chapter} topic={topic} data={body} loading={loading}
            done={done.has(topic.id)} onToggleDone={() => toggleDone(topic.id)}
            onStep={step} onOverview={goOverview} />
        )}
      </div>
    </div>
  )
}

/* ───────────────────────── overview ───────────────────────── */

function Overview({ idx, onOpenChapter, onOpenTopic }) {
  const [tab, setTab] = useState('pattern')
  const chapters = idx.chapters
  const maxTopics = Math.max(...chapters.map(c => c.topics.length), 1)

  return (
    <div className="geo-ov">
      <header className="en-head">
        <span className="en-chapter-chip">CUET Class 12 · Paper Code {idx.subject.paperCode}</span>
        <h2 className="en-title">Geography</h2>
        <p className="en-subdesc">Two books, {chapters.length} chapters and {chapters.reduce((n, c) => n + c.topics.length, 0)} topics — NCERT India: People and Economy, plus Fundamentals of Human Geography.</p>
      </header>

      <div className="en-tabs">
        {[['pattern', 'Pattern breakdown'], ['units', 'Chapters'], ['syllabus', 'Syllabus']].map(([id, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'pattern' && (
        <>
          <p className="geo-note">
            Geography is Domain Subject Paper Code <b>{idx.subject.paperCode}</b> in CUET (UG). The paper is fully
            MCQ-based and the syllabus covers both NCERT books — Fundamentals of Human Geography and
            India: People and Economy — so questions come from both.
          </p>

          <h3 className="geo-h">This year's exam pattern</h3>
          <div className="gat-stat-row">
            {[['50', 'Questions'], ['All 50', 'Compulsory'], ['60 min', 'Time given'], ['+5', 'Per correct answer'], ['−1', 'Per wrong answer'], ['250', 'Maximum marks']].map(([v, l], i) => (
              <div className="gat-stat" key={l}>
                <span className={i === 3 ? 'pos' : i === 4 ? 'neg' : ''}>{v}</span>
                <b>{l}</b>
              </div>
            ))}
          </div>
          <p className="geo-note">About 72 seconds per question, so map-based and data-based questions need instant recall rather than calculation.</p>

          <h3 className="geo-h">Chapters, by how much there is to learn</h3>
          <div className="geo-bars">
            {chapters.map(c => (
              <button className="geo-bar-row" key={c.id} onClick={() => onOpenChapter(c.id)}>
                <span className="geo-bar-label"><b>{c.num}</b> {c.title}</span>
                <span className="geo-bar-track"><i className={'geo-bar-fill ' + tierClass(tierOf(c.id))} style={{ width: (c.topics.length / maxTopics) * 100 + '%' }} /></span>
                <span className="geo-bar-val">{c.topics.length}</span>
              </button>
            ))}
          </div>
          <p className="geo-note">Bar length is the number of topics in that chapter — it shows where the reading is, not an official weightage.</p>

          <h3 className="geo-h">Question formats to practise</h3>
          <div className="geo-fmt-grid">
            {[
              ['Map and identification', 'Which state, which river, which port — the map-based MCQs that need exact location recall.'],
              ['Data and table reading', 'Population density, growth rates and land-use shares read straight off a table or graph.'],
              ['Definition and concept', 'Terms such as physiological density, conurbation, hinterland — one clean definition, four close options.'],
              ['Match the following', 'A term in List-I with its example or state in List-II.'],
              ['Assertion–reason', 'A statement and a reason, with the four standard combinations.'],
              ['Case-based', 'A short passage about a region or a scheme, followed by an application question.'],
            ].map(([t, d]) => (
              <div className="geo-fmt" key={t}><b>{t}</b><span>{d}</span></div>
            ))}
          </div>
        </>
      )}

      {tab === 'units' && (
        <>
          <p className="geo-note">CUET splits the two NCERT books into chapters; open a chapter for its topic list, tips and NCERT link.</p>
          {idx.books.map(b => {
            const list = b.chapterIds.map(id => chapters.find(c => c.id === id)).filter(Boolean)
            return (
              <div className="geo-ov-book" key={b.id}>
                <div className="geo-ov-book-head"><b>{b.title}</b><span>{list.length} chapters</span></div>
                {list.map(c => (
                  <button className="geo-ov-unit" key={c.id} onClick={() => onOpenChapter(c.id)}>
                    <span className="geo-ov-num">{c.num}</span>
                    <span className="geo-ov-title">{c.title}</span>
                    <span className={'en-pill ' + tierClass(tierOf(c.id))}>{tierOf(c.id).slice(0, 3).toUpperCase()}</span>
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
          <p className="geo-note">The official CUET syllabus for Paper {idx.subject.paperCode}, unit by unit. Click a chapter name to open its notes.</p>
          {idx.syllabusPdf && (
            <div className="geo-pdf">
              <iframe title="CUET Geography syllabus" src={idx.syllabusPdf} loading="lazy" />
              <a className="geo-pdf-open" href={idx.syllabusPdf.replace('/preview', '/view')} target="_blank" rel="noreferrer">
                <ExternalLink size={13} /> Open in new tab
              </a>
            </div>
          )}
          {Object.entries(idx.syllabus).map(([bookId, units]) => {
            const book = idx.books.find(b => b.id === bookId)
            return (
              <div className="geo-syl-book" key={bookId}>
                <div className="geo-ov-book-head"><b>{book ? book.title : bookId}</b><span>{units.length} units</span></div>
                {units.map((u, i) => (
                  <div className="geo-syl-unit" key={i}>
                    <div className="geo-syl-head"><b>{u.unit}</b> <span>{u.title}</span></div>
                    {u.points.length > 0 && <ul>{u.points.map((p, k) => <li key={k}>{p}</li>)}</ul>}
                  </div>
                ))}
              </div>
            )
          })}
        </>
      )}
    </div>
  )
}

/* ───────────────────────── chapter ───────────────────────── */

function ChapterPage({ chapter, data, loading, tab, setTab, onOpenTopic, idx }) {
  const tier = tierOf(chapter.id)
  const ncert = idx.ncertPdf[chapter.id]
  return (
    <div className="geo-chapter-page">
      <nav className="en-breadcrumb">
        <span>{chapter.book === 'b1' ? 'Indian People and Economy' : 'Fundamentals of Human Geography'}</span>
        <ChevronRight size={12} /> Chapter {chapter.num}
      </nav>

      <header className="en-head">
        <span className="en-chapter-chip">Chapter {chapter.num} · {chapter.topics.length} topics</span>
        <h2 className="en-title">{chapter.title}</h2>
        <p className="en-subdesc">{chapter.desc}</p>
        <div className="en-chips">
          <span className={'en-pill ' + tierClass(tier)}>{tierLabel(tier)}</span>
          {chapter.ncertLabel && <span className="geo-avg">{chapter.ncertLabel}</span>}
        </div>
      </header>

      <div className="en-tabs">
        {[['pattern', 'Topics and tips'], ['ncert', 'Marked NCERT']].map(([id, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'pattern' && (
        <>
          <h3 className="geo-h">Topics in this chapter</h3>
          <div className="heat-list">
            {chapter.topics.map(t => (
              <button className="heat-row" key={t.id} onClick={() => onOpenTopic(t.id)}>
                <span className="heat-num">{t.num}</span>
                <span className="heat-title">{t.label}</span>
                <span className="heat-val">{t.num}/{chapter.topics.length}</span>
                <span className="heat-arrow"><ChevronRight size={14} /></span>
              </button>
            ))}
          </div>

          {data && (data.tips || []).length > 0 && (
            <>
              <h3 className="geo-h">Tips and tricks for this chapter</h3>
              <div className="geo-tip-grid">
                {data.tips.map((t, i) => <div className="geo-tip" key={i}><b>{t.t}</b><span>{t.d}</span></div>)}
              </div>
            </>
          )}

          <button className="btn btn-primary-sm geo-start" onClick={() => onOpenTopic(chapter.topics[0]?.id)}>
            Start first topic <ArrowRight size={13} />
          </button>
        </>
      )}

      {tab === 'ncert' && (
        <div className="geo-ncert">
          <span className="geo-ncert-label">Official NCERT chapter</span>
          <b>{chapter.ncertLabel || chapter.title}</b>
          {ncert
            ? <iframe title={`NCERT ${chapter.title}`} src={ncert} loading="lazy" className="geo-ncert-pdf" />
            : <p className="geo-note">The NCERT PDF for this chapter is not linked in the portal yet.</p>}
          {ncert && <a className="btn btn-outline-sm" href={ncert.replace('/preview', '/view')} target="_blank" rel="noreferrer"><ExternalLink size={13} /> Open in new tab</a>}
        </div>
      )}
    </div>
  )
}

/* ───────────────────────── topic ───────────────────────── */

function TopicPage({ chapter, topic, data, loading, done, onToggleDone, onStep, onOverview }) {
  const html = data ? sanitizeGeoHtml(data.topics[topic.id] || '') : ''
  return (
    <div className="geo-topic-page">
      <nav className="en-breadcrumb">
        <button className="geo-crumb" onClick={onOverview}>Geography</button>
        <ChevronRight size={12} /> <span>Chapter {chapter.num}</span>
        <ChevronRight size={12} /> {topic.label}
      </nav>

      <header className="en-head">
        <span className="en-chapter-chip">Chapter {chapter.num} · {chapter.title}</span>
        <h2 className="en-title">{topic.label}</h2>
        <div className="en-chips">
          <span className={'en-pill ' + tierClass(tierOf(chapter.id))}>{tierLabel(tierOf(chapter.id))}</span>
          <button className={'en-done-btn' + (done ? ' on' : '')} onClick={onToggleDone}>
            {done ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            {done ? 'Completed' : 'Mark done'}
          </button>
        </div>
      </header>

      {loading && <p className="muted-empty">Loading notes…</p>}
      {!loading && html && <div className="geo-content" dangerouslySetInnerHTML={{ __html: html }} />}
      {!loading && !html && <p className="muted-empty">No notes saved for this topic.</p>}

      <div className="en-pager">
        <button className="btn btn-outline-sm" onClick={() => onStep(-1)}><ArrowLeft size={13} /> Previous topic</button>
        <button className="btn btn-outline-sm" onClick={onOverview}>Overview</button>
        <button className="btn btn-outline-sm" onClick={() => onStep(1)}>Next topic <ArrowRight size={13} /></button>
      </div>
    </div>
  )
}
