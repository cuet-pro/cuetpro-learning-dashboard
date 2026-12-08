import { useState } from 'react'
import EconTabs from './EconTabs'
import PdfFrame from './PdfFrame'
import EconSprite from './EconSprite'

const TABS = [
  { id: 'breakdown', label: 'Breakdown', icon: 'grid' },
  { id: 'ncert', label: 'Marked NCERT', icon: 'highlighter' },
]

function chapterStats(ch) {
  const years = {}
  for (const t of ch.topics) {
    for (const [y, v] of Object.entries(t.years || {})) {
      years[y] = (years[y] || 0) + (Number(v) || 0)
    }
  }
  const vals = Object.values(years)
  if (!vals.length) return { avg: null }
  return { avg: Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) }
}

/* Markup follows the portal's chapter breakdown (overview-stats / hy-list), so the
   ported stylesheet — including the tier gradients — applies unchanged. */
export default function EconChapter({ chapter, index, onOpenTopic, onBack, onStart }) {
  const [tab, setTab] = useState('breakdown')
  const { avg } = chapterStats(chapter)
  const tier = avg == null ? null : avg >= 5 ? 'high' : avg >= 3 ? 'medium' : 'low'
  const labels = index.importanceLabels.full || {}
  const maxFreq = Math.max(...chapter.topics.map(t => t.frequency || 0), 0.0001)
  const ranked = [...chapter.topics].sort((a, b) => (b.frequency || 0) - (a.frequency || 0))

  return (
    <div className="hn-page ec-notes">
      <EconSprite />
      <div className="wrap ec-wrap">
        <header className="masthead">
          <button className="hn-back" onClick={onBack}>← Economics notes</button>
          <p className="kicker">Chapter {String(chapter.num).padStart(2, '0')} · {labels[tier] || 'Breakdown'}</p>
          <h1 className="title">{chapter.title}</h1>
          <p className="subtitle">{chapter.desc}</p>
        </header>

        <EconTabs tabs={TABS} value={tab} onChange={setTab} />

        {tab === 'breakdown' && (
          <>
            <p className="disclaimer-note">
              Weightage and average questions/year are computed from real CUET Economics papers we have on file (2022, 2023, 2025 and 2026 — 44 shift papers, 2024 not yet available); tips and difficulty notes below remain our own editorial judgement. Not official NTA statistics.
            </p>

            <div className="overview-stats">
              <div className={'ov-stat-card weightage' + (tier ? ' tier-' + tier : '')}>
                <div className="osv">{tier ? (labels[tier] || tier) : 'Not yet rated'}</div>
                <div className="osl">Average weightage</div>
              </div>
              <div className="ov-stat-card">
                <div className="osv">{avg == null ? '—' : avg}</div>
                <div className="osl">Avg. questions / year</div>
              </div>
            </div>

            <h2 className="h2"><svg className="ico ico-lg"><use href="#ec-i-grid" /></svg> Topic heat map</h2>
            <p className="section-lede">Topics ranked by how often CUET has actually asked them. Tap a row to open its notes.</p>
            <div className="hy-list">
              {ranked.map((t, i) => {
                const ratio = (t.frequency || 0) / maxFreq
                const colour = ratio >= 0.7 ? 'var(--danger)' : ratio >= 0.4 ? 'var(--warning)' : 'var(--success)'
                return (
                  <button className="hy-row" key={t.id} onClick={() => onOpenTopic(t.id)}>
                    <span className="hy-rank">{String(i + 1).padStart(2, '0')}</span>
                    <span className="hy-name">{t.title}</span>
                    <span className="hy-bar"><i style={{ width: Math.max(4, Math.round(ratio * 100)) + '%', background: colour }} /></span>
                    <span className="hy-val">{t.frequency == null ? '—' : t.frequency}</span>
                    <svg className="ico ico-sm" aria-hidden="true"><use href="#ec-i-arrow-right" /></svg>
                  </button>
                )
              })}
            </div>

            <h2 className="h2"><svg className="ico ico-lg"><use href="#ec-i-lightbulb" /></svg> Tips and tricks for this chapter</h2>
            {chapter.insights?.tips?.length
              ? <ul className="tips-list">{chapter.insights.tips.map((t, i) => (
                <li key={i}>
                  <svg className="ico" aria-hidden="true"><use href="#ec-i-lightbulb" /></svg>
                  <span className="tip-body"><b>{t.title}</b> {t.detail}</span>
                </li>
              ))}</ul>
              : <p className="section-lede">Tips &amp; tricks for this chapter are coming soon.</p>}

            <h2 className="h2"><svg className="ico ico-lg"><use href="#ec-i-alert-triangle" /></svg> Most difficult sections and questions</h2>
            {chapter.insights?.difficult?.length
              ? <ul className="tips-list">{chapter.insights.difficult.map((t, i) => (
                <li key={i}>
                  <svg className="ico" aria-hidden="true"><use href="#ec-i-alert-triangle" /></svg>
                  <span className="tip-body"><b>{t.title}</b> {t.why}</span>
                </li>
              ))}</ul>
              : <p className="section-lede">Coming soon for this chapter.</p>}

            <button className="letsgo-btn" onClick={onStart}>
              Start first topic <svg className="ico" aria-hidden="true"><use href="#ec-i-arrow-right" /></svg>
            </button>
          </>
        )}

        {tab === 'ncert' && (
          <section>
            <h2 className="h2"><svg className="ico ico-lg"><use href="#ec-i-book-open" /></svg> {chapter.ncert?.label || 'Marked NCERT'}</h2>
            <PdfFrame src={chapter.ncert?.iframeSrc || chapter.ncert?.href} title={chapter.ncert?.label} label="The marked NCERT chapter PDF" />
          </section>
        )}
      </div>
    </div>
  )
}
