import { useEffect, useMemo, useState } from 'react'
import { DiffPill } from '../history/ui'

const LETTERS = 'ABCD'
const PER_Q = 60

function shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] } return r }

function TestZone({ topic, chapter, onBack }) {
  const bank = topic.pyq || []
  const [qs, setQs] = useState(() => shuffle(bank).slice(0, 15))
  const [answers, setAnswers] = useState({})
  const [idx, setIdx] = useState(0)
  const [left, setLeft] = useState(PER_Q)
  const [phase, setPhase] = useState('quiz') // quiz | checkpoint | done
  const [skipped, setSkipped] = useState(() => new Set())

  useEffect(() => {
    if (phase !== 'quiz') return
    const t = setTimeout(() => setLeft(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [left, phase])

  const next = () => {
    if (idx + 1 >= qs.length) { setPhase('done'); return }
    if (idx + 1 === 5 && qs.length > 5) { setPhase('checkpoint'); return }
    setIdx(i => i + 1); setLeft(PER_Q)
  }
  const skip = () => { setSkipped(s => new Set(s).add(idx)); next() }
  const harder = () => {
    const used = new Set(qs.map(q => q.q))
    const hard = bank.filter(q => !used.has(q.q) && /hard/i.test(q.difficulty || ''))
    const extra = (hard.length ? hard : bank.filter(q => !used.has(q.q))).slice(0, qs.length - 5)
    setQs(prev => [...prev.slice(0, 5), ...shuffle(extra).slice(0, 15 - 5)])
    setPhase('quiz'); setIdx(5); setLeft(PER_Q)
  }

  if (phase === 'checkpoint') {
    return (
      <div className="hn-stack">
        <div className="hn-card">
          <h3 className="hn-h3">Keep this pace, or turn up the difficulty?</h3>
          <p className="hn-note">You are 5 questions in. The rest can stay as they are or switch to the hardest unused questions of this topic.</p>
          <div className="ps-pdf-actions">
            <button className="hn-btn" onClick={harder}>Show me harder questions</button>
            <button className="hn-btn ghost" onClick={() => { setPhase('quiz'); setIdx(5); setLeft(PER_Q) }}>Keep going at this pace</button>
          </div>
        </div>
      </div>
    )
  }

  if (phase === 'done') {
    const correct = qs.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0)
    const attempted = Object.keys(answers).length
    const acc = attempted ? Math.round((correct / attempted) * 100) : 0
    return (
      <div className="hn-stack">
        <button className="hn-back" onClick={onBack}>← Back to practice options</button>
        <div className="hn-score">
          <b>{correct}/{qs.length}</b>
          <span>{acc}% of attempted · {qs.length - attempted} skipped</span>
        </div>
        <div className="hn-review">
          {qs.map((q, i) => {
            const mine = answers[i]
            return (
              <article className={'hn-rev-card' + (mine === q.answer ? ' ok' : mine == null ? '' : ' bad')} key={i}>
                <header>
                  <span className="hn-rev-num">Q{i + 1}</span>
                  <DiffPill level={q.difficulty} />
                  <span className="hn-type">{q.source || chapter.pyqLabel || 'CUET Pro MCQs'}</span>
                </header>
                <p className="hn-qtext" dangerouslySetInnerHTML={{ __html: q.q }} />
                <ul className="hn-opts">
                  {q.opts.map((o, k) => (
                    <li key={k} className={'hn-opt' + (k === q.answer ? ' correct' : '') + (k === mine && k !== q.answer ? ' wrong' : '')}>
                      <span className="hn-opt-l">{LETTERS[k]}</span><span dangerouslySetInnerHTML={{ __html: o }} />
                    </li>
                  ))}
                </ul>
                {q.exp && <p className="hn-expl"><b>Why:</b> <span dangerouslySetInnerHTML={{ __html: q.exp }} /></p>}
              </article>
            )
          })}
        </div>
        <button className="hn-btn" onClick={() => { setQs(shuffle(bank).slice(0, 15)); setAnswers({}); setSkipped(new Set()); setIdx(0); setLeft(PER_Q); setPhase('quiz') }}>Try again</button>
      </div>
    )
  }

  const q = qs[idx]
  if (!q) return <p className="muted-empty">No PYQ questions tagged to this topic yet.</p>

  return (
    <div className="hn-stack">
      <div className="hn-tz-head">
        <button className="hn-back" onClick={onBack}>← Back to practice options</button>
        <span className={'hn-timer' + (left < 0 ? ' low' : '')}>{left < 0 ? '0:00' : `0:${String(left).padStart(2, '0')}`}</span>
      </div>
      {bank.length < 15 && <p className="hn-hint">Only {bank.length} are tagged to this topic in our PYQ set, so that's the full test.</p>}

      <div className="hn-nav">
        {qs.map((_, i) => (
          <button key={i} className={'hn-navdot' + (i === idx ? ' cur' : '') + (answers[i] != null ? ' done' : '') + (skipped.has(i) && answers[i] == null ? ' skip' : '')}
            onClick={() => { setIdx(i); setLeft(PER_Q) }}>{i + 1}</button>
        ))}
      </div>

      <div className="hn-qmeta">
        <span>Question {idx + 1} of {qs.length}</span>
        <DiffPill level={q.difficulty} />
        <span className="hn-type">{q.source || chapter.pyqLabel || 'CUET Pro MCQs'}</span>
      </div>

      <div className="hn-card">
        <p className="hn-qtext" dangerouslySetInnerHTML={{ __html: q.q }} />
        <ul className="hn-opts">
          {q.opts.map((o, k) => (
            <li key={k}>
              <button className={'hn-opt-btn' + (answers[idx] === k ? ' on' : '')} onClick={() => setAnswers(a => ({ ...a, [idx]: k }))}>
                <span className="hn-opt-l">{LETTERS[k]}</span><span dangerouslySetInnerHTML={{ __html: o }} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="hn-tz-foot">
        <button className="hn-btn ghost" onClick={skip}>Skip question</button>
        <button className="hn-btn" onClick={next}>{idx + 1 >= qs.length ? 'Finish' : 'Next question →'}</button>
      </div>
    </div>
  )
}

function MatchGame({ topic, onBack }) {
  const all = topic.match || []
  const [round, setRound] = useState(() => pickRound(all))
  const [L, setL] = useState(null)
  const [R, setR] = useState(null)
  const [matched, setMatched] = useState(() => new Set())
  const [wrong, setWrong] = useState(null)
  const [moves, setMoves] = useState(0)

  useEffect(() => {
    if (L == null || R == null) return
    setMoves(m => m + 1)
    if (L === R) { setMatched(s => new Set(s).add(L)); setL(null); setR(null) }
    else {
      setWrong(L)
      const t = setTimeout(() => { setWrong(null); setL(null); setR(null) }, 350)
      return () => clearTimeout(t)
    }
  }, [L, R])

  const reset = () => { setRound(pickRound(all)); setMatched(new Set()); setL(null); setR(null); setMoves(0) }
  const complete = matched.size === round.pairs.length && round.pairs.length > 0

  return (
    <div className="hn-stack">
      <button className="hn-back" onClick={onBack}>← Back to practice options</button>
      <div className="hn-match-head">
        <span className="hn-meter">{matched.size} / {round.pairs.length} matched</span>
        <span className="hn-meter">Moves {moves}</span>
        <div className="hn-recall-tools"><button className="hn-mini" onClick={reset}>Restart round</button></div>
      </div>
      {complete && <p className="hn-done-msg">All pairs matched in {moves} moves.</p>}
      <div className="hn-match">
        <div className="hn-match-col">
          <h4 className="hn-h5">List I</h4>
          {round.left.map(c => (
            <button key={'l' + c.i} disabled={matched.has(c.i)}
              className={'hn-mcard' + (matched.has(c.i) ? ' matched' : '') + (L === c.i ? ' on' : '') + (wrong === c.i ? ' wrong' : '')}
              onClick={() => setL(p => p === c.i ? null : c.i)}>{c.text}</button>
          ))}
        </div>
        <div className="hn-match-col">
          <h4 className="hn-h5">List II</h4>
          {round.right.map(c => (
            <button key={'r' + c.i} disabled={matched.has(c.i)}
              className={'hn-mcard' + (matched.has(c.i) ? ' matched' : '') + (R === c.i ? ' on' : '') + (wrong === c.i ? ' wrong' : '')}
              onClick={() => setR(p => p === c.i ? null : c.i)}>{c.text}</button>
          ))}
        </div>
      </div>
    </div>
  )
}

function pickRound(all) {
  const idx = shuffle(all.map((_, i) => i)).slice(0, 4)
  return {
    pairs: idx.map(i => all[i]),
    left: shuffle(idx.map(i => ({ i, text: all[i][0] }))),
    right: shuffle(idx.map(i => ({ i, text: all[i][1] }))),
  }
}

export default function EconPractice({ topic, chapter }) {
  const [open, setOpen] = useState(null)
  const pyqN = (topic.pyq || []).length
  const matchN = (topic.match || []).length
  const cards = useMemo(() => ([
    { id: 'test', title: 'Test zone', desc: 'Exam mode: activated.', meta: `${Math.min(15, pyqN)} questions · 60 s each` },
    { id: 'match', title: 'Match the following', desc: 'Connect the dots, literally.', meta: `${Math.min(4, matchN)} pairs` },
  ]), [pyqN, matchN])

  if (open === 'test') return <TestZone topic={topic} chapter={chapter} onBack={() => setOpen(null)} />
  if (open === 'match') return <MatchGame topic={topic} onBack={() => setOpen(null)} />

  return (
    <div className="hn-practice">
      {cards.map(c => (
        <button className="hn-pcard" key={c.id} onClick={() => setOpen(c.id)}>
          <b>{c.title}</b><span>{c.desc}</span><em>{c.meta}</em>
        </button>
      ))}
    </div>
  )
}
