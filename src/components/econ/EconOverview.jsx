import { useState } from 'react'
import { ArrowRight, Target, Grid2x2, BookOpen } from 'lucide-react'
import EconTabs from './EconTabs'
import { sanitizeRich } from '../../lib/econNotes'
import PdfFrame from './PdfFrame'

const TABS = [
  { id: 'pattern', label: 'Pattern breakdown', icon: 'target' },
  { id: 'chapters', label: 'Chapters', icon: 'grid' },
  { id: 'syllabus', label: 'Syllabus', icon: 'book-open' },
]

const TONE = { pos: 'up', neg: 'down' }
const IMP_LABEL = { high: 'HIGH', medium: 'MED', low: 'LOW' }

export default function EconOverview({ index, onOpenChapter, onStart }) {
  const [tab, setTab] = useState(() => {
    const t = new URLSearchParams(window.location.search).get('tab')
    return ['pattern', 'chapters', 'syllabus'].includes(t) ? t : 'pattern'
  })
  const h = index.home
  const n = h.notes || {}
  const chapterCount = index.units.reduce((a, u) => a + u.chapterIds.length, 0)
  const topicCount = Object.values(index.chapters).reduce((a, c) => a + c.topics.length, 0)

  return (
    <div className="hn-page">
      <header className="hn-page-head">
        <div>
          <span className="hn-kicker">Economics · {chapterCount} chapters · {topicCount} topics</span>
          <h2 className="hn-h2">Economics notes</h2>
          <p className="hn-lede">NCERT-based notes, interactive graphs and calculators, chapter cheat sheets and topic practice.</p>
        </div>
      </header>

      <EconTabs tabs={TABS} value={tab} onChange={setTab} />

      {tab === 'pattern' && (
        <div className="hn-stack">
          {n.patternSource && <p className="hn-note">{n.patternSource}</p>}

          <section>
            <h3 className="hn-h3">This year's exam pattern (2026)</h3>
            <div className="ec-facts">
              {h.examFacts2026.map((f, i) => (
                <div className={'ec-fact ' + (TONE[f.tone] || '')} key={i}>
                  <b>{f.value}</b><span>{f.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="hn-h3">Difficulty trend</h3>
            <div className="ec-trends">
              {h.difficultyTrend.map(y => (
                <div className="ec-trend" key={y.year}>
                  <span className="ec-trend-y">{y.year}</span>
                  <span className="ec-trend-bar">
                    <i className="e" style={{ width: y.easy + '%' }} />
                    <i className="m" style={{ width: y.moderate + '%' }} />
                    <i className="h" style={{ width: y.difficult + '%' }} />
                  </span>
                  <span className="ec-trend-v">{y.easy}/{y.moderate}/{y.difficult}%</span>
                </div>
              ))}
            </div>
            <div className="hn-legend">
              <span><i className="e" />Easy</span><span><i className="m" />Moderate</span><span><i className="h" />Difficult</span>
            </div>
            {n.trend2026 && <p className="hn-note" dangerouslySetInnerHTML={{ __html: sanitizeRich(n.trend2026) }} />}
          </section>

          <section>
            <h3 className="hn-h3">Highest score achieved in Economics, by year</h3>
            <TopScore data={h.topScoreByYear} caption={n.scoreAxis} />
            <ul className="hn-bullets ec-scorenotes">
              {(h.scoreNotesHtml || []).map((line, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: sanitizeRich(line) }} />
              ))}
            </ul>
          </section>

          <section>
            <h3 className="hn-h3">How the pattern has changed, 2022–2026</h3>
            <div className="hn-table-wrap">
              <table className="hn-table">
                <thead><tr>{h.patternChangeTable.head.map((x, i) => <th key={i}>{x}</th>)}</tr></thead>
                <tbody>{h.patternChangeTable.rows.map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
            {n.patternChangeSummary && <p className="hn-note">{n.patternChangeSummary}</p>}
          </section>

          <section>
            <h3 className="hn-h3">How the kind of questions has changed</h3>
            <div className="hn-stack-sm">
              {h.questionKindsByYear.map(q => (
                <div className="hn-yearnote" key={q.year}>
                  <b>{q.year}</b>
                  <p dangerouslySetInnerHTML={{ __html: sanitizeRich(q.text) }} />
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="hn-h3">Which topics matter more now</h3>
            <div className="hn-stack-sm">
              {h.topicsMattersThenNow.map((t, i) => (
                <div className="hn-yearnote" key={i}>
                  <b>{t.label}</b>
                  <p dangerouslySetInnerHTML={{ __html: sanitizeRich(t.text) }} />
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="hn-h3">A short prep checklist</h3>
            <ul className="hn-bullets">
              {h.prepChecklist.map((x, i) => <li key={i} dangerouslySetInnerHTML={{ __html: sanitizeRich(x) }} />)}
            </ul>
          </section>
        </div>
      )}

      {tab === 'chapters' && (
        <div className="hn-stack">
          <p className="hn-note">{n.chaptersImportance}</p>
          <div className="hn-legend">
            <span><i className="hi" />HIGH</span><span><i className="md" />MED</span><span><i className="lo" />LOW</span>
          </div>
          {index.units.map(u => (
            <section key={u.id}>
              <h3 className="hn-h3">{u.title} <span className="hn-count">{u.chapterIds.length} chapters</span></h3>
              <div className="ec-chgrid">
                {u.chapterIds.map(cid => {
                  const c = index.chapters[cid]
                  if (!c) return null
                  return (
                    <article className="ec-chcard" key={cid}>
                      <button className="ec-chcard-main" onClick={() => onOpenChapter(cid)}>
                        <span className="ec-chnum">{String(c.num).padStart(2, '0')}</span>
                        <span className="ec-chtext">
                          <span className="ec-chtitle">{c.title}</span>
                          <span className={'hn-pill ' + c.importance}>{IMP_LABEL[c.importance] || 'MED'}</span>
                        </span>
                      </button>
                      <button className="ec-chstart" onClick={() => onStart(cid)}>
                        Start prep <ArrowRight size={14} strokeWidth={2} />
                      </button>
                    </article>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === 'syllabus' && (
        <div className="hn-stack">
          {n.syllabusIntro && <p className="hn-note">{n.syllabusIntro}</p>}
          {h.syllabusPdf && (
            <section className="hn-card">
              <h3 className="hn-h3"><BookOpen size={16} strokeWidth={2} /> CUET Economics syllabus 2026</h3>
              <PdfFrame src={h.syllabusPdf} title="CUET Economics syllabus 2026" label="The CUET Economics syllabus 2026 PDF" />
            </section>
          )}
          <section>
            <h3 className="hn-h3">The three courses, at a glance</h3>
            <div className="hn-stack-sm">
              {h.syllabusCourses.map((c, i) => (
                <div className="hn-yearnote" key={i}>
                  <b>{c.title}</b>
                  <ul className="hn-bullets" dangerouslySetInnerHTML={{ __html: sanitizeRich(c.unitsHtml) }} />
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

/* Line chart: extra right/top padding, edge labels anchored inward, and labels
   alternate above/below the point so they never sit on the line. */
function TopScore({ data, caption }) {
  const pts = data.map(d => {
    const [a, b] = String(d.top).split('/').map(x => Number(String(x).trim()))
    return { year: d.year, pct: b ? (a / b) * 100 : 0, label: d.top }
  })
  const W = 560, H = 230
  const padL = 44, padR = 96, padT = 34, padB = 40
  const lo = 95, hi = 100
  const sx = i => padL + (i / Math.max(1, pts.length - 1)) * (W - padL - padR)
  const sy = p => H - padB - ((p - lo) / (hi - lo)) * (H - padB - padT)
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)},${sy(p.pct).toFixed(1)}`).join(' ')

  return (
    <div className="hn-chart-card">
      <svg viewBox={`0 0 ${W} ${H}`} className="ec-svg" role="img" aria-label="Highest score by year">
        {[95, 96, 97, 98, 99, 100].map(v => (
          <g key={v}>
            <line x1={padL} x2={W - padR + 20} y1={sy(v)} y2={sy(v)} className="ec-grid" />
            <text x={padL - 8} y={sy(v) + 3} textAnchor="end" className="ec-axis-t">{v}%</text>
          </g>
        ))}
        <path d={d} fill="none" stroke="var(--primary)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => {
          const last = i === pts.length - 1
          const above = i % 2 === 0
          const x = sx(i)
          const y = sy(p.pct)
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="4" fill="var(--primary)" />
              <text
                x={last ? x + 8 : x}
                y={above ? y - 12 : y + 18}
                textAnchor={last ? 'end' : 'middle'}
                className="ec-axis-t ec-point-lbl"
              >{p.label}</text>
              <text x={x} y={H - 14} textAnchor={last ? 'end' : 'middle'} className="ec-axis-lbl">{p.year}</text>
            </g>
          )
        })}
      </svg>
      {caption && <p className="hn-hint">{caption}</p>}
    </div>
  )
}
