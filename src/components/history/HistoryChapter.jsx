import { useEffect, useMemo, useRef, useState } from 'react'
import { Rich, Tabs } from './ui'
import { readRecall, setRecall } from '../../lib/historyNotes'

const TABS = [
  { id: 'pattern', label: 'Pattern breakdown' },
  { id: 'ncert', label: 'Marked NCERT' },
  { id: 'cheat', label: 'Cheat sheet' },
]

const HEAT = { high: 5, medium: 3, low: 1 }

function RecallCard({ item, idx, mark, onMark, revealSignal, hideSignal }) {
  const [open, setOpen] = useState(() => new Set())
  const tag = item[0]
  const sentence = item[1]
  const parts = useMemo(() => {
    const out = []
    const rx = /\{([^}]+)\}/g
    let last = 0, m
    while ((m = rx.exec(sentence))) {
      if (m.index > last) out.push({ t: 'text', v: sentence.slice(last, m.index) })
      out.push({ t: 'blank', v: m[1], i: out.length })
      last = m.index + m[0].length
    }
    if (last < sentence.length) out.push({ t: 'text', v: sentence.slice(last) })
    return out
  }, [sentence])

  const allBlanks = parts.filter(p => p.t === 'blank')

  useEffect(() => {
    if (revealSignal) setOpen(new Set(allBlanks.map(p => p.i)))
  }, [revealSignal])

  useEffect(() => {
    if (hideSignal) setOpen(new Set())
  }, [hideSignal])

  return (
    <article className={'hn-recall' + (mark ? ' marked-' + mark : '')}>
      <div className="hn-recall-top">
        <span className="hn-recall-tag">{tag}</span>
        <div className="hn-recall-actions">
          <button className={'hn-mini' + (mark === 'got' ? ' on ok' : '')}
            onClick={() => onMark(mark === 'got' ? null : 'got')}>I knew it</button>
          <button className={'hn-mini' + (mark === 'again' ? ' on warn' : '')}
            onClick={() => onMark(mark === 'again' ? null : 'again')}>Revise again</button>
        </div>
      </div>
      <p className="hn-recall-line">
        {parts.map((p, i) => p.t === 'text'
          ? <span key={i}>{p.v}</span>
          : (
            <button key={i} className={'hn-blank' + (open.has(i) ? ' open' : '')}
              aria-pressed={open.has(i)}
              onClick={() => setOpen(s => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n })}>
              {open.has(i) ? p.v : '·····'}
            </button>
          ))}
      </p>
      {allBlanks.length > 0 && (
        <button className="hn-linkbtn" onClick={() => setOpen(new Set(allBlanks.map(p => p.i)))}>
          Reveal this card
        </button>
      )}
      <span className="hn-recall-idx">{idx + 1}</span>
    </article>
  )
}

export default function HistoryChapter({ chapter, importanceLabels, onOpenTopic, onBack }) {
  const [tab, setTab] = useState('pattern')
  const cheatRef = useRef(null)
  const [recall, setRecallState] = useState(() => readRecall(chapter.id))
  const [filterAgain, setFilterAgain] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)
  const [hideSignal, setHideSignal] = useState(0)

  const cards = chapter.cheatSheet?.cards || []
  const revise = chapter.cheatSheet?.revise || []

  const marked = Object.keys(recall).length
  const mastered = Object.values(recall).filter(v => v === 'got').length

  const markCard = (i, mark) => {
    setRecall(chapter.id, i, mark)
    setRecallState(readRecall(chapter.id))
  }

  const jumpToCard = topicId => {
    setTab('cheat')
    requestAnimationFrame(() => {
      const el = document.getElementById('hn-card-' + topicId)
      if (!el) return
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el.classList.add('flash')
      setTimeout(() => el.classList.remove('flash'), 1600)
    })
  }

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
            <ul className="hn-heat">
              {chapter.topics.map(t => {
                const n = HEAT[t.importance] || 3
                return (
                  <li key={t.id}>
                    <button className="hn-heat-row" onClick={() => jumpToCard(t.id)}>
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
              {(chapter.tips || []).map((t, i) => (
                <li key={i}><b>{t.t}</b><span>{t.d}</span></li>
              ))}
            </ul>
          </section>

          <section className="hn-card">
            <h3 className="hn-h3">Most difficult sections and questions</h3>
            <ul className="hn-tips">
              {(chapter.difficult || []).map((t, i) => (
                <li key={i}><b>{t.t}</b><span>{t.d}</span></li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {tab === 'ncert' && (
        <div className="hn-stack">
          <section className="hn-card">
            <h3 className="hn-h3">{chapter.ncert?.label || 'Marked NCERT'}</h3>
            <p className="hn-note">This version links out to the official NCERT PDF — open it in a new tab to read the marked chapter.</p>
            {chapter.ncert?.src && (
              <a className="hn-btn" href={chapter.ncert.src} target="_blank" rel="noreferrer">Open PDF ↗</a>
            )}
            {chapter.ncert?.embed && (
              <iframe className="hn-ncert-frame" src={chapter.ncert.embed} title="NCERT" />
            )}
          </section>
        </div>
      )}

      {tab === 'cheat' && (
        <div className="hn-stack hn-printable" ref={cheatRef}>
          <header className="hn-cheat-head">
            <span className="hn-kicker">Last-minute revision</span>
            <h3 className="hn-h2">Cheat sheet and mnemonics</h3>
            <p className="hn-sub">Everything on one scroll — key facts, memory tricks, glossary and quick revision for “{chapter.title}”. Read this the night before the exam.</p>
            <button className="hn-btn" onClick={() => window.print()}>Download PDF</button>
          </header>

          {chapter.lede && <p className="hn-lede"><Rich html={chapter.lede} /></p>}

          <section>
            <h4 className="hn-h4">Key facts, topic by topic</h4>
            <div className="hn-stack">
              {cards.map((c, i) => (
                <article className="hn-card hn-flash-target" id={'hn-card-' + (chapter.topics[i]?.id || i)} key={i}>
                  <h5 className="hn-h5">{c.t}</h5>
                  <ul className="hn-bullets">
                    {(c.p || []).map((p, k) => <li key={k}><Rich html={p} /></li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h4 className="hn-h4">Memory tricks and mnemonics</h4>
            <div className="hn-grid2">
              {(chapter.tips || []).map((t, i) => (
                <article className="hn-card" key={i}>
                  <h5 className="hn-h5">{t.t}</h5>
                  <p className="hn-p">{t.d}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h4 className="hn-h4">Glossary</h4>
            <div className="hn-grid2">
              {(chapter.glossary || []).map(([term, def], i) => (
                <article className="hn-card hn-gloss" key={i}>
                  <b>{term}</b>
                  <p className="hn-p">{def}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h4 className="hn-h4">Important dates, events and leaders</h4>
            {(chapter.timeline || []).length ? (
              <div className="hn-table-wrap">
                <table className="hn-table">
                  <thead><tr><th>Date</th><th>Event</th><th>Leader / figure</th></tr></thead>
                  <tbody>
                    {chapter.timeline.map((row, i) => (
                      <tr key={i}>
                        <td>{row[0]}</td>
                        <td>{row[1]}</td>
                        <td>{row[2] || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <p className="hn-note">No timeline entries for this chapter.</p>}
          </section>

          <section>
            <h4 className="hn-h4">Quick revision: rapid recall</h4>
            <div className="hn-recall-bar">
              <span className="hn-meter">{mastered} of {revise.length} cards mastered</span>
              {mastered === revise.length && revise.length > 0 && <span className="hn-locked">Chapter locked in</span>}
              <div className="hn-recall-tools">
                <button className="hn-mini" onClick={() => setRevealSignal(v => v + 1)}>Reveal all</button>
                <button className="hn-mini" onClick={() => setHideSignal(v => v + 1)}>Hide all</button>
                <button className="hn-mini" onClick={() => setFilterAgain(v => !v)}>{filterAgain ? 'Show all cards' : 'Only “revise again”'}</button>
                <button className="hn-mini" onClick={() => { revise.forEach((_, i) => markCard(i, null)); setFilterAgain(false) }}>Start over</button>
              </div>
            </div>
            <div className="hn-stack">
              {revise.map((item, i) => (filterAgain && recall[i] !== 'again') ? null : (
                <RecallCard key={i} item={item} idx={i} mark={recall[i]} onMark={m => markCard(i, m)}
                  revealSignal={revealSignal} hideSignal={hideSignal} />
              ))}
            </div>
          </section>

          <section className="hn-next">
            <button className="hn-btn" onClick={() => onOpenTopic(chapter.topics[0].id)}>Start first topic →</button>
          </section>
        </div>
      )}
    </div>
  )
}
