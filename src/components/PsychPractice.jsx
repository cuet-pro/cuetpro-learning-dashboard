import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw, Shuffle, Check, X, Timer, Layers, Link2, ArrowLeft } from 'lucide-react'

/* Practice tab for a Psychology topic — three activities ported from the
   portal: test zone (exam mode, no feedback until the end), flash cards and
   match the following. No points, no streaks. */

const LETTERS = ['A', 'B', 'C', 'D']
const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

export default function PsychPractice({ topic, onPracticeDone }) {
  const [mode, setMode] = useState(null) // null | 'test' | 'cards' | 'match'

  if (mode === 'test') {
    return <TestZone questions={topic.quiz || []} title={topic.title}
      onBack={() => setMode(null)}
      onFinish={(c, t) => onPracticeDone?.(c, t)} />
  }
  if (mode === 'cards') return <FlashCards cards={topic.flashcards || []} onBack={() => setMode(null)} />
  if (mode === 'match') return <MatchGame match={topic.match} onBack={() => setMode(null)} />

  return (
    <div className="ps-menu">
      <button className="ps-card" onClick={() => setMode('test')}>
        <span className="ps-ic"><Timer size={18} /></span>
        <b>Test zone</b>
        <span>Exam mode: activated.</span>
        <em>{(topic.quiz || []).length} questions</em>
      </button>
      <button className="ps-card" onClick={() => setMode('cards')}>
        <span className="ps-ic"><Layers size={18} /></span>
        <b>Flash cards</b>
        <span>Quick peeks, fast wins.</span>
        <em>{(topic.flashcards || []).length} cards</em>
      </button>
      <button className="ps-card" onClick={() => setMode('match')}>
        <span className="ps-ic"><Link2 size={18} /></span>
        <b>Match the following</b>
        <span>Connect the dots, literally.</span>
        <em>{(topic.match?.pairs || []).length} pairs</em>
      </button>
    </div>
  )
}

/* ── Test zone ── */

function TestZone({ questions, title, onBack, onFinish }) {
  const [answers, setAnswers] = useState({})
  const [cur, setCur] = useState(0)
  const [phase, setPhase] = useState('test')
  const [secs, setSecs] = useState(0)
  const startedRef = useRef(false)

  /* the timer starts when the student opens Test zone, not when the page loads */
  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true
    const id = setInterval(() => setSecs(s => s + 1), 1000)
    return () => clearInterval(id)
  }, [])

  const q = questions[cur]
  const answeredCount = Object.keys(answers).length
  const last = cur === questions.length - 1

  const finish = () => {
    let c = 0
    questions.forEach((item, i) => { if (answers[i] === item.ans) c += 1 })
    onFinish?.(c, questions.length)
    setPhase('result')
  }

  const next = () => { if (last) finish(); else setCur(i => i + 1) }

  if (phase === 'result') {
    const correct = questions.filter((item, i) => answers[i] === item.ans).length
    const attempted = Object.keys(answers).length
    const wrong = questions.filter((item, i) => answers[i] != null && answers[i] !== item.ans).length
    const skipped = questions.length - attempted
    const pct = Math.round((correct / questions.length) * 100)
    return (
      <div className="ps-test">
        <div className="ps-test-head">
          <button className="btn btn-outline-sm" onClick={onBack}><ArrowLeft size={13} /> Back to practice options</button>
          <span className="ps-timer"><Timer size={13} /> {fmt(secs)}</span>
        </div>
        <h3 className="ps-h">Test ended</h3>
        <p className="ps-score">You scored <b>{correct}/{questions.length}</b> ({pct}%)</p>
        <div className="ps-boxes">
          <div className="ps-box ok"><b>{correct}</b><span>Correct</span></div>
          <div className="ps-box bad"><b>{wrong}</b><span>Incorrect</span></div>
          <div className="ps-box"><b>{skipped}</b><span>Not attempted</span></div>
        </div>

        <h3 className="ps-h">Answer review</h3>
        {questions.map((item, i) => {
          const mine = answers[i]
          const right = item.ans
          const status = mine == null ? 'Skipped' : mine === right ? 'Correct' : 'Incorrect'
          return (
            <div className={'ps-rev ' + (status === 'Correct' ? 'ok' : status === 'Incorrect' ? 'bad' : '')} key={i}>
              <div className="ps-rev-top">
                <span className="ps-rev-n">{i + 1}</span>
                <span className="ps-rev-q" dangerouslySetInnerHTML={{ __html: item.q }} />
                <span className={'ps-rev-badge ' + status.toLowerCase()}>{status === 'Skipped' ? 'Not attempted' : status}</span>
              </div>
              <div className="ps-rev-ans">
                {mine != null && <span>Your answer: <b>{LETTERS[mine]}. {item.opts[mine]}</b></span>}
                {mine !== right && <span>Correct answer: <b>{LETTERS[right]}. {item.opts[right]}</b></span>}
              </div>
              {item.exp && <p className="ps-rev-exp">{item.exp}</p>}
            </div>
          )
        })}

        <div className="ps-foot">
          <button className="btn btn-primary-sm" onClick={() => { setAnswers({}); setCur(0); setSecs(0); setPhase('test') }}><RotateCcw size={13} /> Retake test</button>
          <button className="btn btn-outline-sm" onClick={onBack}>Back to practice options</button>
        </div>
      </div>
    )
  }

  return (
    <div className="ps-test">
      <div className="ps-test-head">
        <button className="btn btn-outline-sm" onClick={onBack}><ArrowLeft size={13} /> Back to practice options</button>
        <span className="ps-timer"><Timer size={13} /> {fmt(secs)}</span>
      </div>

      <div className="ps-grid">
        {questions.map((item, i) => {
          const state = answers[i] != null ? 'ans' : i === cur ? 'cur' : 'todo'
          return (
            <button key={i} className={'ps-cell ' + state} onClick={() => setCur(i)} aria-label={`Question ${i + 1}`}>{i + 1}</button>
          )
        })}
      </div>

      <div className="ps-qmeta">
        <span>Question {cur + 1} of {questions.length}</span>
        <span className={'ps-diff ' + (q.diff === 'Easy' ? 'easy' : 'mod')}>{q.diff}</span>
        <span className="ps-tag">{q.tag}</span>
      </div>

      <div className="ps-q" dangerouslySetInnerHTML={{ __html: q.q }} />

      <div className="ps-opts">
        {q.opts.map((o, i) => (
          <button key={i} className={'ps-opt' + (answers[cur] === i ? ' on' : '')} onClick={() => setAnswers(a => ({ ...a, [cur]: i }))}>
            <span className="ps-opt-l">{LETTERS[i]}</span>
            <span className="ps-opt-t" dangerouslySetInnerHTML={{ __html: o }} />
          </button>
        ))}
      </div>

      <div className="ps-foot">
        <button className="btn btn-outline-sm" onClick={() => { setAnswers(a => { const n = { ...a }; delete n[cur]; return n }); next() }}>
          Skip question
        </button>
        <span className="ps-count">{answeredCount}/{questions.length} answered</span>
        <button className="btn btn-primary-sm" onClick={next}>{last ? 'Finish test' : 'Next question'} <ChevronRight size={13} /></button>
      </div>
    </div>
  )
}

/* ── Flash cards ── */

function FlashCards({ cards, onBack }) {
  const [order, setOrder] = useState(() => cards.map((_, i) => i))
  const [idx, setIdx] = useState(0)
  const [flip, setFlip] = useState(false)
  const [got, setGot] = useState(0)
  const [shaky, setShaky] = useState(0)

  if (!cards.length) return <p className="muted-empty">No flash cards for this topic.</p>
  const card = cards[order[idx]]
  const isQ = /[?.]$/.test((card.front || '').trim())

  const move = d => { setFlip(false); setIdx(i => (i + d + order.length) % order.length) }
  const mark = () => { setGot(g => g + 1); move(1) }
  const markShaky = () => { setShaky(s => s + 1); move(1) }
  const shuffle = () => { setOrder([...order].sort(() => Math.random() - 0.5)); setIdx(0); setFlip(false) }

  return (
    <div className="ps-cards">
      <div className="ps-test-head">
        <button className="btn btn-outline-sm" onClick={onBack}><ArrowLeft size={13} /> Back to practice options</button>
        <span className="ps-count">Card {idx + 1} of {order.length}</span>
      </div>

      <button className={'ps-flip' + (flip ? ' on' : '')} onClick={() => setFlip(f => !f)} aria-label="Flip card">
        {!flip ? (
          <>
            <span className="ps-kicker">{isQ ? 'Question' : 'Term / Fact'}</span>
            <span className="ps-front">{card.front}</span>
            <span className="ps-hint">Tap to flip</span>
          </>
        ) : (
          <>
            <span className="ps-kicker">Answer</span>
            <span className="ps-back">{card.main}</span>
            {card.sub ? <span className="ps-sub">{card.sub}</span> : null}
            <span className="ps-hint">Tap to flip back</span>
          </>
        )}
      </button>

      <div className="ps-foot">
        <button className="btn btn-outline-sm" onClick={() => move(-1)}><ChevronLeft size={13} /> Prev</button>
        <button className="btn btn-outline-sm" onClick={markShaky}>Still shaky</button>
        <button className="btn btn-primary-sm" onClick={mark}>Got it</button>
        <button className="btn btn-outline-sm" onClick={shuffle}><Shuffle size={13} /> Shuffle</button>
        <button className="btn btn-outline-sm" onClick={() => move(1)}>Next <ChevronRight size={13} /></button>
      </div>
      <p className="ps-count">Got it: {got} · Still shaky: {shaky}</p>
    </div>
  )
}

/* ── Match the following ── */

function shuffleArr(a) { return [...a].sort(() => Math.random() - 0.5) }

function MatchGame({ match, onBack }) {
  const pairs = match?.pairs || []
  const [left, setLeft] = useState(() => shuffleArr(pairs.map((p, i) => ({ i, text: p[0] }))))
  const [right, setRight] = useState(() => shuffleArr(pairs.map((p, i) => ({ i, text: p[1] }))))
  const [selL, setSelL] = useState(null)
  const [selR, setSelR] = useState(null)
  const [matched, setMatched] = useState(new Set())
  const [shake, setShake] = useState(false)
  const [moves, setMoves] = useState(0)

  useEffect(() => {
    if (selL == null || selR == null) return
    setMoves(m => m + 1)
    if (selL === selR) {
      const nextSet = new Set(matched); nextSet.add(selL)
      setMatched(nextSet); setSelL(null); setSelR(null)
    } else {
      setShake(true)
      const t = setTimeout(() => { setShake(false); setSelL(null); setSelR(null) }, 420)
      return () => clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selL, selR])

  const restart = () => {
    setLeft(shuffleArr(pairs.map((p, i) => ({ i, text: p[0] }))))
    setRight(shuffleArr(pairs.map((p, i) => ({ i, text: p[1] }))))
    setMatched(new Set()); setSelL(null); setSelR(null); setMoves(0)
  }

  if (!pairs.length) return <p className="muted-empty">No matching round for this topic.</p>

  return (
    <div className="ps-match">
      <div className="ps-test-head">
        <button className="btn btn-outline-sm" onClick={onBack}><ArrowLeft size={13} /> Back to practice options</button>
        <span className="ps-count">Round: {match.name} · Moves: {moves} · Matched {matched.size}/{pairs.length}</span>
      </div>

      <div className={'ps-cols' + (shake ? ' shake' : '')}>
        <div className="ps-col">
          {left.map(x => (
            <button key={'l' + x.i} className={'ps-item' + (matched.has(x.i) ? ' done' : '') + (selL === x.i ? ' on' : '')}
              disabled={matched.has(x.i)} onClick={() => setSelL(x.i)}>{x.text}</button>
          ))}
        </div>
        <div className="ps-col">
          {right.map(x => (
            <button key={'r' + x.i} className={'ps-item' + (matched.has(x.i) ? ' done' : '') + (selR === x.i ? ' on' : '')}
              disabled={matched.has(x.i)} onClick={() => setSelR(x.i)}>{x.text}</button>
          ))}
        </div>
      </div>

      {matched.size === pairs.length && <p className="ps-done">Round complete! Nicely done.</p>}

      <div className="ps-foot">
        <button className="btn btn-outline-sm" onClick={restart}><RotateCcw size={13} /> Restart round</button>
        <button className="btn btn-outline-sm" onClick={restart}><Shuffle size={13} /> Shuffle again</button>
      </div>
    </div>
  )
}
