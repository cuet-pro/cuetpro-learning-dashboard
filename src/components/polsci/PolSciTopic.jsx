import { useState } from 'react'
import { Rich, Tabs } from '../history/ui'
import PolSciPractice from './PolSciPractice'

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
    <button className={'hn-flip' + (flipped ? ' on' : '')} onClick={() => setFlipped(f => !f)} aria-pressed={flipped}>
      <span className="hn-flip-front">{term}</span>
      <span className="hn-flip-back"><Rich html={text} /></span>
    </button>
  )
}

function Figure({ img }) {
  if (!img) return null
  return (
    <figure className="ps-fig">
      <img src={img.src} alt={img.caption || ''} loading="lazy" />
      {img.caption && <figcaption>{img.caption}</figcaption>}
    </figure>
  )
}

function Terms({ list }) {
  if (!list || !list.length) return null
  return (
    <dl className="hn-terms">
      {list.map(([term, def], i) => (
        <div key={i}><dt>{term}</dt><dd><Rich html={def} /></dd></div>
      ))}
    </dl>
  )
}

function Tips({ list }) {
  if (!list || !list.length) return null
  return (
    <ul className="hn-examtips">
      {list.map((x, i) => <li key={i}><span>Exam tip</span> <Rich html={x} /></li>)}
    </ul>
  )
}

function Chain({ diagram, topic }) {
  const links = diagram.links || []
  return (
    <>
      <section className="hn-chain">
        <header className="hn-chain-head">
          <h3 className="hn-h3">Chain reaction · {links.length} links</h3>
          {diagram.sub && <p className="hn-sub"><Rich html={diagram.sub} /></p>}
          <p className="hn-hint">Read top to bottom. Each arrow shows how one link leads to the next.</p>
        </header>
        <ol className="hn-links">
          {links.map((link, idx) => (
            <li className={'hn-link hn-link-' + (link.y || 'action')} key={idx}>
              {link.a ? <span className="hn-connector">{link.a}</span> : null}
              <div className="hn-link-box">
                <span className="hn-link-type">{LINK_LABEL[link.y] || 'Step'}</span>
                <h4 className="hn-link-title">{link.t}</h4>

                <div className="ps-step">
                  <div className="ps-step-text">
                    {(link.p || []).length > 0 && (
                      <ul className="hn-bullets">{link.p.map((p, i) => <li key={i}><Rich html={p} /></li>)}</ul>
                    )}
                  </div>
                  <Figure img={link.img === 1 ? topic.image : link.img === 2 ? topic.image2 : null} />
                </div>

                {link.y === 'fork' && (link.b || []).length > 0 && (
                  <div className="hn-prongs">
                    {link.b.map((br, i) => (
                      <div className="hn-prong" key={i}>
                        <b>{br.t}</b>
                        <ul className="hn-bullets">{(br.p || []).map((p, k) => <li key={k}><Rich html={p} /></li>)}</ul>
                      </div>
                    ))}
                  </div>
                )}

                <Terms list={link.k} />
                {(link.c || []).length > 0 && (
                  <div className="hn-mini-cards">
                    {link.c.map(([title, text], i) => (
                      <div className="hn-mini-card" key={i}><b>{title}</b><span><Rich html={text} /></span></div>
                    ))}
                  </div>
                )}
                <Tips list={link.x} />
              </div>
              <span className="hn-link-idx">{String(idx + 1).padStart(2, '0')}</span>
            </li>
          ))}
        </ol>
      </section>
      {diagram.exam && (
        <section className="hn-card">
          <h3 className="hn-h3">Write it like this in the exam</h3>
          <p className="hn-p"><Rich html={diagram.exam} /></p>
        </section>
      )}
    </>
  )
}

function RouteMap({ diagram, topic }) {
  const stops = diagram.stops || []
  const legend = diagram.legend || []
  const firstImg = stops.findIndex(s => s.img === 1 || s.img === 2)
  return (
    <>
      <section className="hn-chain">
        <header className="hn-chain-head">
          <h3 className="hn-h3">Route map · {stops.length} stops</h3>
          {diagram.sub && <p className="hn-sub"><Rich html={diagram.sub} /></p>}
          <div className="ps-legend">
            {legend.map((label, i) => (
              <span className={'ps-chip ph' + (i + 1)} key={i}>{label}</span>
            ))}
          </div>
        </header>

        <ol className="ps-route">
          {stops.map((s, i) => {
            const ph = Math.min(4, Math.max(1, s.ph || 1))
            const img = s.img === 1 ? topic.image : s.img === 2 ? topic.image2 : (i === (firstImg < 0 ? 0 : firstImg) && i === 0 ? topic.image : null)
            return (
              <li className={'ps-stop ph' + ph} key={i}>
                <div className="ps-node">
                  <span className="ps-dot" />
                  <span className="ps-mile">{(s.mDisplay || s.m || []).map((line, k) => <b key={k}>{line}</b>)}</span>
                </div>
                <div className="ps-stop-card">
                  <h4 className="hn-link-title">{s.t}</h4>
                  <div className="ps-step">
                    <div className="ps-step-text">
                      {(s.p || []).length > 0 && (
                        <ul className="hn-bullets">{s.p.map((p, k) => <li key={k}><Rich html={p} /></li>)}</ul>
                      )}
                    </div>
                    <Figure img={img} />
                  </div>
                  <Terms list={s.k} />
                  <Tips list={s.x} />
                </div>
              </li>
            )
          })}
        </ol>
      </section>
      {diagram.exam && (
        <section className="hn-card">
          <h3 className="hn-h3">Write it like this in the exam</h3>
          <p className="hn-p"><Rich html={diagram.exam} /></p>
        </section>
      )}
    </>
  )
}

export default function PolSciTopic({ chapter, topic, onBack, onPrev, onNext, hasPrev, hasNext, onMarkDone }) {
  const [tab, setTab] = useState('notes')
  const diagram = topic.diagram || {}
  const isRoute = topic.diagramType === 'route'
  const steps = isRoute ? (diagram.stops || []) : (diagram.links || [])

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

          {isRoute ? <RouteMap diagram={diagram} topic={topic} /> : <Chain diagram={diagram} topic={topic} />}

          <section className="hn-card">
            <h3 className="hn-h3">{isRoute ? 'Can you say this route from memory?' : 'CUET check: can you rebuild the chain from memory?'}</h3>
            <div className="hn-line">
              {(diagram.line || []).map((step, i) => (
                <span key={i} className="hn-line-chip">
                  {step}{i < diagram.line.length - 1 && <i>→</i>}
                </span>
              ))}
            </div>
            {diagram.trap && <p className="hn-trap"><b>Common trap:</b> <Rich html={diagram.trap} /></p>}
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
          <p className="hn-hint">{steps.length} {isRoute ? 'stops' : 'links'} · topic {topic.num} of {chapter.topics.length}</p>
        </div>
      )}

      {tab === 'ncert' && (
        <div className="hn-stack">
          <section className="hn-card">
            <h3 className="hn-h3">{chapter.ncert?.label || 'Marked NCERT'}</h3>
            <p className="hn-note">This is the full NCERT chapter PDF — the topic above is one section within it.</p>
            <div className="ps-pdf-actions">
              {chapter.ncert?.embed && (
                <a className="hn-btn" href={chapter.ncert.embed} target="_blank" rel="noreferrer">Open in new tab ↗</a>
              )}
              {chapter.ncert?.src && (
                <a className="hn-btn ghost" href={chapter.ncert.src} target="_blank" rel="noreferrer">Official NCERT chapter</a>
              )}
            </div>
            {chapter.ncert?.embed && (
              <iframe className="ps-pdf" src={chapter.ncert.embed} title="NCERT chapter" loading="lazy" />
            )}
          </section>
        </div>
      )}

      {tab === 'practice' && <PolSciPractice topic={topic} />}
    </div>
  )
}
