import { useState } from 'react'
import { Tabs } from '../history/ui'

const TABS = [
  { id: 'pattern', label: 'Pattern breakdown' },
  { id: 'ncert', label: 'Marked NCERT' },
]

const HEAT = { high: 5, medium: 3, low: 1 }

export default function PolSciChapter({ chapter, importanceLabels, onOpenTopic, onBack }) {
  const [tab, setTab] = useState('pattern')

  return (
    <div className="hn-page">
      <header className="hn-page-head">
        <div>
          <button className="hn-back" onClick={onBack}>← All chapters</button>
          <h2 className="hn-h2">Chapter {chapter.num}: {chapter.title}</h2>
          <p className="hn-sub">{chapter.desc}</p>
        </div>
      </header>

      <Tabs tabs={TABS} value={tab} onChange={setTab} />

      {tab === 'pattern' && (
        <div className="hn-stack">
          <div className="hn-stats">
            <div className="hn-stat">
              <span>Average weightage</span>
              <b>{importanceLabels?.full?.[chapter.importance] || chapter.importance}</b>
            </div>
            <div className="hn-stat">
              <span>Avg. questions in CUET</span>
              <b>{chapter.avgQuestions || '3-4'}</b>
            </div>
          </div>

          <section className="hn-card">
            <h3 className="hn-h3">Topic heat map</h3>
            <p className="hn-note">Tap a topic to open its notes.</p>
            <ul className="hn-heat">
              {chapter.topics.map(t => {
                const n = HEAT[t.importance] || 3
                return (
                  <li key={t.id}>
                    <button className="hn-heat-row" onClick={() => onOpenTopic(t.id)}>
                      <span className="hn-heat-num">{t.num}</span>
                      <span className="hn-heat-title">{t.title}</span>
                      <span className={'hn-heat-cells hn-' + t.importance}>
                        {[0, 1, 2, 3, 4].map(i => <i key={i} className={i < n ? 'on' : ''} />)}
                      </span>
                      <span className="hn-heat-score">{n}/5</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="hn-card">
            <h3 className="hn-h3">Tips and tricks for this chapter</h3>
            <ul className="hn-tips">
              {(chapter.tips || []).map((t, i) => <li key={i}><b>{t.t}</b><span>{t.d}</span></li>)}
            </ul>
          </section>

          <section className="hn-card">
            <h3 className="hn-h3">Most difficult sections and questions</h3>
            <ul className="hn-tips">
              {(chapter.difficult || []).map((t, i) => <li key={i}><b>{t.t}</b><span>{t.d}</span></li>)}
            </ul>
          </section>

          <div className="hn-next">
            <button className="hn-btn" onClick={() => onOpenTopic(chapter.topics[0].id)}>Start first topic →</button>
          </div>
        </div>
      )}

      {tab === 'ncert' && (
        <div className="hn-stack">
          <section className="hn-card">
            <h3 className="hn-h3">{chapter.ncert?.label || 'Marked NCERT'}</h3>
            <p className="hn-note">This is the marked NCERT chapter PDF. Open it in a new tab if the viewer feels cramped.</p>
            <div className="ps-pdf-actions">
              {chapter.ncert?.embed && (
                <a className="hn-btn" href={chapter.ncert.embed} target="_blank" rel="noreferrer">Open in new tab ↗</a>
              )}
              {chapter.ncert?.src && (
                <a className="hn-btn ghost" href={chapter.ncert.src} target="_blank" rel="noreferrer">Official NCERT chapter</a>
              )}
            </div>
            {chapter.ncert?.embed && (
              <iframe className="ps-pdf" src={chapter.ncert.embed} title={chapter.ncert.label || 'NCERT chapter'} loading="lazy" />
            )}
          </section>
        </div>
      )}
    </div>
  )
}
