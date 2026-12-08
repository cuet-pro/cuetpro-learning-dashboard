import { useState } from 'react'
import { Tabs } from '../history/ui'

const TABS = [
  { id: 'breakdown', label: 'Breakdown' },
  { id: 'ncert', label: 'Marked NCERT' },
]

function chapterStats(ch) {
  const years = {}
  for (const t of ch.topics) {
    for (const [y, v] of Object.entries(t.years || {})) {
      years[y] = (years[y] || 0) + (Number(v) || 0)
    }
  }
  const vals = Object.values(years)
  if (!vals.length) return { avg: null, qpy: null }
  const qpy = vals.reduce((a, b) => a + b, 0) / vals.length
  return { avg: Math.round(qpy), qpy: Math.round(qpy) }
}

export default function EconChapter({ chapter, index, onOpenTopic, onBack, onStart }) {
  const [tab, setTab] = useState('breakdown')
  const { avg } = chapterStats(chapter)
  const tier = avg == null ? null : avg >= 5 ? 'high' : avg >= 3 ? 'medium' : 'low'
  const labels = index.importanceLabels.full || {}
  const maxFreq = Math.max(...chapter.topics.map(t => t.frequency || 0), 0.0001)
  const ranked = [...chapter.topics].sort((a, b) => (b.frequency || 0) - (a.frequency || 0))

  return (
    <div className="hn-page">
      <header className="hn-page-head">
        <div>
          <button className="hn-back" onClick={onBack}>← Economics notes</button>
          <span className="hn-kicker">Chapter {String(chapter.num).padStart(2, '0')}</span>
          <h2 className="hn-h2">{chapter.title}</h2>
          <p className="hn-lede">{chapter.desc}</p>
        </div>
        <button className="hn-btn" onClick={onStart}>Start first topic →</button>
      </header>

      <Tabs tabs={TABS} value={tab} onChange={setTab} />

      {tab === 'breakdown' && (
        <div className="hn-stack">
          <p className="hn-note">Weightage and average questions/year are computed from real CUET Economics papers we have on file (2022, 2023, 2025 and 2026 — 44 shift papers, 2024 not yet available); tips and difficulty notes below remain our own editorial judgement. Not official NTA statistics.</p>

          <div className="hn-stats">
            <div className={'hn-stat ' + (tier || '')}>
              <b>{avg == null ? '—' : avg}</b>
              <span>Avg. questions / year</span>
              <em>{tier ? (labels[tier] || tier) : 'Not yet rated'}</em>
            </div>
            <div className={'hn-stat ' + (tier || '')}>
              <b>{avg == null ? '—' : `${Math.round((avg / 50) * 100)}%`}</b>
              <span>Share of a 50-question paper</span>
              <em>{chapter.topics.length} topics</em>
            </div>
          </div>

          <section>
            <h3 className="hn-h3">Topic heat map</h3>
            <div className="hn-heat">
              {ranked.map((t, i) => {
                const dots = Math.round(((t.frequency || 0) / maxFreq) * 9)
                const ratio = (t.frequency || 0) / maxFreq
                const cls = ratio >= 0.7 ? 'hi' : ratio >= 0.4 ? 'md' : 'lo'
                return (
                  <button className="hn-heatrow" key={t.id} onClick={() => onOpenTopic(t.id)}>
                    <span className="hn-rank">{String(i + 1).padStart(2, '0')}</span>
                    <span className="hn-heat-title">{t.title}</span>
                    <span className={'hn-dots ' + cls}>{Array.from({ length: 9 }, (_, k) => <i key={k} className={k < dots ? 'on' : ''} />)}</span>
                    <span className="hn-freq">{t.frequency == null ? '—' : t.frequency}</span>
                    <span className="hn-arrow">→</span>
                  </button>
                )
              })}
            </div>
          </section>

          <section>
            <h3 className="hn-h3">Tips and tricks for this chapter</h3>
            {chapter.insights?.tips?.length
              ? <ul className="hn-tips">{chapter.insights.tips.map((t, i) => <li key={i}><b>{t.title}</b><span>{t.detail}</span></li>)}</ul>
              : <p className="hn-note">Tips &amp; tricks for this chapter are coming soon.</p>}
          </section>

          <section>
            <h3 className="hn-h3">Most difficult sections and questions</h3>
            {chapter.insights?.difficult?.length
              ? <ul className="hn-tips">{chapter.insights.difficult.map((t, i) => <li key={i}><b>{t.title}</b><span>{t.why}</span></li>)}</ul>
              : <p className="hn-note">Coming soon for this chapter.</p>}
          </section>
        </div>
      )}

      {tab === 'ncert' && (
        <section className="hn-card">
          <h3 className="hn-h3">{chapter.ncert?.label || 'Marked NCERT'}</h3>
          <div className="ps-pdf-actions">
            {chapter.ncert?.href && <a className="hn-btn" href={chapter.ncert.href} target="_blank" rel="noreferrer">Open in new tab ↗</a>}
          </div>
          {chapter.ncert?.iframeSrc
            ? <iframe className="ps-pdf" src={chapter.ncert.iframeSrc} title={chapter.ncert.label || 'NCERT'} loading="lazy" />
            : <p className="hn-note">The marked PDF for this chapter has not been uploaded yet.</p>}
        </section>
      )}
    </div>
  )
}
