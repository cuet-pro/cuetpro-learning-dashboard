import { useState } from 'react'
import { Tabs } from '../history/ui'
import { sanitizeRich } from '../../lib/econNotes'

const TABS = [
  { id: 'pattern', label: 'Pattern breakdown' },
  { id: 'chapters', label: 'Chapters' },
  { id: 'syllabus', label: 'Syllabus' },
]

const TONE = { pos: 'up', neg: 'down' }

export default function EconOverview({ index, onOpenChapter, onStart }) {
  const [tab, setTab] = useState('pattern')
  const h = index.home
  const n = h.notes || {}

  return (
    <div className="hn-page">
      <header className="hn-page-head">
        <div>
          <span className="hn-kicker">Economics · {index.units.reduce((a, u) => a + u.chapterIds.length, 0)} chapters · {Object.values(index.chapters).reduce((a, c) => a + c.topics.length, 0)} topics</span>
          <h2 className="hn-h2">Economics notes</h2>
          <p className="hn-lede">NCERT-based notes, interactive graphs and calculators, chapter cheat sheets and topic practice.</p>
        </div>
      </header>

      <Tabs tabs={TABS} value={tab} onChange={setTab} />

      {tab === 'pattern' && (
        <div className="hn-stack">
          {n.patternSource && <p className="hn-note">{n.patternSource}</p>}

          <section>
            <h3 className="hn-h3">This year's exam pattern (2026)</h3>
            <div className="hn-facts">
              {h.examFacts2026.map((f, i) => (
                <div className={'hn-fact ' + (TONE[f.tone] || '')} key={i}>
                  <b>{f.value}</b><span>{f.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="hn-h3">Difficulty trend</h3>
            <div className="hn-stack-sm">
              {h.difficultyTrend.map(y => (
                <div className="hn-trend" key={y.year}>
                  <span className="hn-trend-y">{y.year}</span>
                  <span className="hn-trend-bar">
                    <i className="e" style={{ width: y.easy + '%' }} />
                    <i className="m" style={{ width: y.moderate + '%' }} />
                    <i className="h" style={{ width: y.difficult + '%' }} />
                  </span>
                  <span className="hn-trend-v">{y.easy}/{y.moderate}/{y.difficult}%</span>
                </div>
              ))}
            </div>
            <div className="hn-legend">
              <span><i className="e" />Easy</span><span><i className="m" />Moderate</span><span><i className="h" />Difficult</span>
            </div>
            {n.trend2026 && <p className="hn-note">{n.trend2026}</p>}
          </section>

          <section>
            <h3 className="hn-h3">Highest score achieved in Economics, by year</h3>
            <TopScore data={h.topScoreByYear} caption={n.scoreAxis} />
            <div className="hn-note" dangerouslySetInnerHTML={{ __html: sanitizeRich((h.scoreNotesHtml || []).join('')) }} />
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
                <div className="hn-yearnote" key={q.year}><b>{q.year}</b><p>{q.text}</p></div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="hn-h3">Which topics matter more now</h3>
            <div className="hn-stack-sm">
              {h.topicsMattersThenNow.map((t, i) => (
                <div className="hn-yearnote" key={i}><b>{t.label}</b><p>{t.text}</p></div>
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
              <div className="hn-chlist">
                {u.chapterIds.map(cid => {
                  const c = index.chapters[cid]
                  if (!c) return null
                  return (
                    <div className="hn-chrow" key={cid}>
                      <button className="hn-chrow-main" onClick={() => onOpenChapter(cid)}>
                        <span className="hn-chnum">{String(c.num).padStart(2, '0')}</span>
                        <span className="hn-chtitle">{c.title}</span>
                        <span className={'hn-pill ' + c.importance}>{c.importance === 'high' ? 'HIGH' : c.importance === 'medium' ? 'MED' : 'LOW'}</span>
                      </button>
                      <button className="hn-mini" onClick={() => onStart(cid)}>Start your prep</button>
                    </div>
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
              <h3 className="hn-h3">CUET Economics syllabus 2026</h3>
              <div className="ps-pdf-actions">
                <a className="hn-btn" href={h.syllabusPdf} target="_blank" rel="noreferrer">Open in new tab ↗</a>
              </div>
              <iframe className="ps-pdf" src={h.syllabusPdf} title="CUET Economics syllabus" loading="lazy" />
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

function TopScore({ data, caption }) {
  const pts = data.map(d => {
    const [a, b] = String(d.top).split('/').map(x => Number(String(x).trim()))
    return { year: d.year, pct: b ? (a / b) * 100 : 0, label: d.top }
  })
  const W = 520, H = 190, pad = 34
  const lo = 95, hi = 100
  const sx = i => pad + (i / Math.max(1, pts.length - 1)) * (W - pad - 16)
  const sy = p => H - pad - ((p - lo) / (hi - lo)) * (H - pad - 22)
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)},${sy(p.pct).toFixed(1)}`).join(' ')
  return (
    <div className="hn-chart-card">
      <svg viewBox={`0 0 ${W} ${H}`} className="ec-svg" role="img" aria-label="Highest score by year">
        {[95, 96, 97, 98, 99, 100].map(v => (
          <g key={v}>
            <line x1={pad} x2={W - 16} y1={sy(v)} y2={sy(v)} className="ec-grid" />
            <text x={pad - 6} y={sy(v) + 3} textAnchor="end" className="ec-axis-t">{v}%</text>
          </g>
        ))}
        <path d={d} fill="none" stroke="var(--primary)" strokeWidth="2.6" strokeLinecap="round" />
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={sx(i)} cy={sy(p.pct)} r="4" fill="var(--primary)" />
            <text x={sx(i)} y={sy(p.pct) - 9} textAnchor="middle" className="ec-axis-t">{p.label}</text>
            <text x={sx(i)} y={H - 12} textAnchor="middle" className="ec-axis-lbl">{p.year}</text>
          </g>
        ))}
      </svg>
      {caption && <p className="hn-hint">{caption}</p>}
    </div>
  )
}
