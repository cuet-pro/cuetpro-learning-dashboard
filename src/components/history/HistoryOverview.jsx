import { useMemo, useState } from 'react'
import { ImpBadge, Rich, Tabs } from './ui'

const TABS = [
  { id: 'pattern', label: 'Pattern breakdown' },
  { id: 'chapters', label: 'Chapters' },
  { id: 'syllabus', label: 'Syllabus' },
]

export default function HistoryOverview({ index, onOpenChapter, onOpenTopic }) {
  const [tab, setTab] = useState('pattern')
  const home = index.home
  const books = index.books
  const chById = index.chapters

  const totalTopics = useMemo(
    () => Object.values(chById).reduce((n, c) => n + c.topics.length, 0), [chById])

  return (
    <div className="hn-page">
      <header className="hn-page-head">
        <div>
          <h2 className="hn-h2">History notes</h2>
          <p className="hn-sub">
            {books.length} books · {index.order.length} chapters · {totalTopics} topics · Paper Code {index.subject?.paperCode || 314}
          </p>
        </div>
      </header>

      <Tabs tabs={TABS} value={tab} onChange={setTab} />

      {tab === 'pattern' && (
        <div className="hn-stack">
          <p className="hn-note">{home.notes.examPattern}</p>

          <div className="hn-tiles">
            {(home.examPattern2026 || []).map(t => (
              <div className={'hn-tile' + (t.tone ? ' hn-tile-' + t.tone : '')} key={t.label}>
                <b>{t.value}</b>
                <span>{t.label}</span>
              </div>
            ))}
          </div>

          <section className="hn-card">
            <h3 className="hn-h3">Difficulty trend, 2022–2026</h3>
            <div className="hn-legend">
              <span><i className="hn-sw easy" /> Easy</span>
              <span><i className="hn-sw moderate" /> Moderate</span>
              <span><i className="hn-sw difficult" /> Difficult</span>
            </div>
            <div className="hn-bars">
              {(home.difficultyTrend || []).map(y => (
                <div className="hn-bar-row" key={y.year}>
                  <span className="hn-bar-year">{y.year}</span>
                  <div className="hn-bar">
                    <i className="easy" style={{ width: y.easy + '%' }} title={`Easy ${y.easy}%`} />
                    <i className="moderate" style={{ width: y.moderate + '%' }} title={`Moderate ${y.moderate}%`} />
                    <i className="difficult" style={{ width: y.difficult + '%' }} title={`Difficult ${y.difficult}%`} />
                  </div>
                </div>
              ))}
            </div>
            <p className="hn-note">{home.notes.difficulty}</p>
          </section>

          <section className="hn-card">
            <h3 className="hn-h3">Prep checklist</h3>
            <ol className="hn-checklist">
              {(home.prepChecklist || []).map((item, i) => <li key={i}><Rich html={item} /></li>)}
            </ol>
          </section>
        </div>
      )}

      {tab === 'chapters' && (
        <div className="hn-stack">
          <p className="hn-note">{home.notes.chapterImportance}</p>
          {books.map(b => (
            <section className="hn-card" key={b.id}>
              <h3 className="hn-h3">{b.title}</h3>
              <ul className="hn-chlist">
                {(b.chapterIds || []).map(cid => {
                  const ch = chById[cid]
                  if (!ch) return null
                  return (
                    <li key={cid}>
                      <button className="hn-chrow" onClick={() => onOpenChapter(cid)}>
                        <span className="hn-chrow-num">{String(ch.num).padStart(2, '0')}</span>
                        <span className="hn-chrow-main">
                          <b>{ch.title}</b>
                          <span>{ch.topics.length} topics</span>
                        </span>
                        <ImpBadge level={ch.importance} />
                        <span className="hn-arrow">→</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      )}

      {tab === 'syllabus' && (
        <div className="hn-stack">
          <section className="hn-card">
            <h3 className="hn-h3">Official CUET (UG) 2026 syllabus</h3>
            <p className="hn-note">{home.notes.syllabusVsCbse}</p>
            <ul className="hn-cov">
              {(home.syllabusCoverage || []).map(row => {
                const ch = chById[row.chapterId]
                if (!ch) return null
                return (
                  <li key={row.chapterId}>
                    <button className="hn-cov-row" onClick={() => onOpenChapter(row.chapterId)}>
                      <span className="hn-cov-t">{ch.num}. {ch.title}</span>
                      <span className={'hn-cov-s' + (row.covered ? ' ok' : '')}>{row.covered ? 'Covered' : 'Not covered'}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <p className="hn-note">{home.notes.syllabusVerified}</p>
          </section>
        </div>
      )}
    </div>
  )
}
