import { useState } from 'react'
import { Rich, Tabs } from './ui'
import HistoryPractice from './HistoryPractice'

const TABS = [
  { id: 'notes', label: 'Notes' },
  { id: 'ncert', label: 'Marked NCERT' },
  { id: 'practice', label: 'Practice' },
]

const LINK_LABEL = {
  cause: 'Cause', action: 'Action', effect: 'Effect',
  result: 'Result', turn: 'Turning point', fork: 'Two paths',
}

function FlipCard({ term, text }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <button className={'hn-flip' + (flipped ? ' on' : '')} onClick={() => setFlipped(f => !f)}
      aria-pressed={flipped}>
      <span className="hn-flip-front">{term}</span>
      <span className="hn-flip-back"><Rich html={text} /></span>
    </button>
  )
}

function ChainLink({ link, idx }) {
  return (
    <li className={'hn-link hn-link-' + (link.y || 'action')}>
      {link.a ? <span className="hn-connector">{link.a}</span> : null}
      <div className="hn-link-box">
        <span className="hn-link-type">{LINK_LABEL[link.y] || 'Step'}</span>
        <h4 className="hn-link-title">{link.t}</h4>

        {(link.p || []).length > 0 && (
          <ul className="hn-bullets">
            {link.p.map((p, i) => <li key={i}><Rich html={p} /></li>)}
          </ul>
        )}

        {link.y === 'fork' && (link.b || []).length > 0 && (
          <div className="hn-prongs">
            {link.b.map((br, i) => (
              <div className="hn-prong" key={i}>
                <b>{br.t}</b>
                <ul className="hn-bullets">
                  {(br.p || []).map((p, k) => <li key={k}><Rich html={p} /></li>)}
                </ul>
              </div>
            ))}
          </div>
        )}

        {(link.k || []).length > 0 && (
          <dl className="hn-terms">
            {link.k.map(([term, def], i) => (
              <div key={i}><dt>{term}</dt><dd><Rich html={def} /></dd></div>
            ))}
          </dl>
        )}

        {(link.c || []).length > 0 && (
          <div className="hn-mini-cards">
            {link.c.map(([title, text], i) => (
              <div className="hn-mini-card" key={i}><b>{title}</b><span><Rich html={text} /></span></div>
            ))}
          </div>
        )}

        {(link.x || []).length > 0 && (
          <ul className="hn-examtips">
            {link.x.map((x, i) => (
              <li key={i}><span>Exam tip</span> <Rich html={x} /></li>
            ))}
          </ul>
        )}
      </div>
      <span className="hn-link-idx">{String(idx + 1).padStart(2, '0')}</span>
    </li>
  )
}

export default function HistoryTopic({ chapter, topic, onBack, onPrev, onNext, hasPrev, hasNext, onMarkDone }) {
  const [tab, setTab] = useState('notes')
  const chain = topic.chain || {}
  const links = chain.links || []

  return (
    <div className="hn-page">
      <header className="hn-page-head">
        <div>
          <button className="hn-back" onClick={onBack}>← Chapter {chapter.num}: {chapter.title}</button>
          <h2 className="hn-h2">{topic.num}. {topic.title}</h2>
        </div>
      </header>

      <Tabs tabs={TABS} value={tab} onChange={setTab} />

      {tab === 'notes' && (
        <div className="hn-stack">
          {topic.cuetAngle && (
            <div className="hn-angle">
              <span className="hn-kicker">CUET angle</span>
              <p><Rich html={topic.cuetAngle} /></p>
            </div>
          )}

          <section className="hn-chain">
            <header className="hn-chain-head">
              <h3 className="hn-h3">Chain reaction · {links.length} links</h3>
              {chain.sub && <p className="hn-sub"><Rich html={chain.sub} /></p>}
              <p className="hn-hint">Read top to bottom. Each arrow shows how one link leads to the next.</p>
            </header>
            <ol className="hn-links">
              {links.map((l, i) => <ChainLink key={i} link={l} idx={i} />)}
            </ol>
          </section>

          {chain.exam && (
            <section className="hn-card">
              <h3 className="hn-h3">Write it like this in the exam</h3>
              <p className="hn-p"><Rich html={chain.exam} /></p>
            </section>
          )}

          <section className="hn-card">
            <h3 className="hn-h3">CUET check: can you rebuild the chain from memory?</h3>
            <div className="hn-line">
              {(chain.line || []).map((step, i) => (
                <span key={i} className="hn-line-chip">
                  {step}{i < chain.line.length - 1 && <i>→</i>}
                </span>
              ))}
            </div>
            {chain.trap && <p className="hn-trap"><b>Common trap:</b> <Rich html={chain.trap} /></p>}
          </section>

          {(topic.definitions || []).length > 0 && (
            <section>
              <h3 className="hn-h3">Definitions and key terms</h3>
              <div className="hn-flips">
                {topic.definitions.map(([term, text], i) => <FlipCard key={i} term={term} text={text} />)}
              </div>
            </section>
          )}

          <footer className="hn-topicnav">
            <button className="hn-btn ghost" disabled={!hasPrev} onClick={onPrev}>← Previous topic</button>
            <button className="hn-btn ghost" onClick={onMarkDone}>Mark as done</button>
            <button className="hn-btn" disabled={!hasNext} onClick={onNext}>Next topic →</button>
          </footer>
        </div>
      )}

      {tab === 'ncert' && (
        <div className="hn-stack">
          <section className="hn-card">
            <h3 className="hn-h3">{chapter.ncert?.label || 'Marked NCERT'}</h3>
            <p className="hn-note">Opens the official NCERT PDF for this theme in a new tab.</p>
            {chapter.ncert?.src && (
              <a className="hn-btn" href={chapter.ncert.src} target="_blank" rel="noreferrer">Open PDF ↗</a>
            )}
          </section>
        </div>
      )}

      {tab === 'practice' && <HistoryPractice topic={topic} />}
    </div>
  )
}
