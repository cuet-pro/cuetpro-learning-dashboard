import { useEffect, useMemo, useRef, useState } from 'react'
import { DiffPill } from './ui'
import { saveTestResult } from '../../lib/historyNotes'

const LETTERS = 'ABCDEF'

function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/* ── Test zone ─────────────────────────────────────────────────────────── */

function TestZone({ topic, onBack }) {
  const questions = topic.quiz || []
  const total = questions.length
  const [answers, setAnswers] = useState({})
  const [skipped, setSkipped] = useState(() => new Set())
  const [idx, setIdx] = useState(0)
  const [left, setLeft] = useState(total * 120)
  const [done, setDone] = useState(false)
  const startedRef = useRef(Date.now())

  useEffect(() => {
    if (done) return
    if (left <= 0) { setDone(true); return }
    const t = setTimeout(() => setLeft(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [left, done])

  const finish = () => {
    setDone(true)
    const correct = questions.reduce((n, q, i) => n + (answers[i] === q.correct ? 1 : 0), 0)
    const attempted = Object.keys(answers).length
    saveTestResult(topic.id, {
      correct, total, attempted,
      wrong: attempted - correct,
      ts: Date.now(),
    })
  }

  const pick = k => setAnswers(a => ({ ...a, [idx]: k }))

  const next = () => {
    if (idx + 1 >= total) { finish(); return }
    setIdx(i => i + 1)
  }

  const skip = () => {
    setSkipped(s => new Set(s).add(idx))
    next()
  }

  if (done) {
    const correct = questions.reduce((n, q, i) => n + (answers[i] === q.correct ? 1 : 0), 0)
    const attempted = Object.keys(answers).length
    const pct = total ? Math.round((correct / total) * 100) : 0
    return (
      <div className="hn-stack">
        <button className="hn-back" onClick={onBack}>← Back to Practice</button>
        <div className="hn-score">
          <b>{correct}/{total}</b>
          <span>{pct}% correct</span>
          <div className="hn-score-meta">
            <em className="ok">{correct} correct</em>
            <em className="bad">{attempted - correct} incorrect</em>
            <em>{total - attempted} skipped</em>
          </div>
        </div>
        <div className="hn-review">
          {questions.map((q, i) => {
            const mine = answers[i]
            return (
              <article className={'hn-rev-card' + (mine === q.correct ? ' ok' : mine == null ? '' : ' bad')} key={i}>
                <header>
                  <span className="hn-rev-num">Q{i + 1}</span>
                  <DiffPill level={q.difficulty} />
                  <span className={'hn-rev-state ' + (mine === q.correct ? 'ok' : mine == null ? 'skip' : 'bad')}>
                    {mine === q.correct ? 'Correct' : mine == null ? 'Skipped' : 'Incorrect'}
                  </span>
                </header>
                <p className="hn-qtext">{q.q}</p>
                <ul className="hn-opts">
                  {q.options.map((o, k) => (
                    <li key={k} className={
                      'hn-opt' + (k === q.correct ? ' correct' : '') + (k === mine && k !== q.correct ? ' wrong' : '')
                    }>
                      <span className="hn-opt-l">{LETTERS[k]}</span>
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
                {q.explain && <p className="hn-expl"><b>Why:</b> {q.explain}</p>}
              </article>
            )
          })}
        </div>
        <button className="hn-btn" onClick={() => { setAnswers({}); setSkipped(new Set()); setIdx(0); setLeft(total * 120); setDone(false) }}>
          Try again
        </button>
      </div>
    )
  }

  const q = questions[idx]
  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')

  return (
    <div className="hn-stack">
      <div className="hn-tz-head">
        <button className="hn-back" onClick={onBack}>← Back to Practice</button>
        <span className={'hn-timer' + (left < 60 ? ' low' : '')}>{mm}:{ss}</span>
      </div>

      <div className="hn-nav">
        {questions.map((_, i) => (
          <button key={i}
            className={'hn-navdot' + (i === idx ? ' cur' : '') + (answers[i] != null ? ' done' : '') + (skipped.has(i) && answers[i] == null ? ' skip' : '')}
            onClick={() => setIdx(i)}>{i + 1}</button>
        ))}
      </div>

      <div className="hn-qmeta">
        <span>Question {idx + 1} of {total}</span>
        <DiffPill level={q.difficulty} />
        <span className="hn-type">{q.type || 'MCQ'}</span>
      </div>

      <div className="hn-card">
        <p className="hn-qtext">{q.q}</p>
        <ul className="hn-opts">
          {q.options.map((o, k) => (
            <li key={k}>
              <button className={'hn-opt-btn' + (answers[idx] === k ? ' on' : '')} onClick={() => pick(k)}>
                <span className="hn-opt-l">{LETTERS[k]}</span>
                <span>{o}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="hn-tz-foot">
        <button className="hn-btn ghost" onClick={skip}>Skip question</button>
        <button className="hn-btn" onClick={next}>{idx + 1 === total ? 'Submit test' : 'Next question →'}</button>
      </div>
    </div>
  )
}

/* ── Match the following ───────────────────────────────────────────────── */

function MatchGame({ topic, onBack }) {
  const pairs = topic.match || []
  const build = () => ({
    left: shuffle(pairs.map((p, i) => ({ i, text: p[0] }))),
    right: shuffle(pairs.map((p, i) => ({ i, text: p[1] }))),
  })
  const [board, setBoard] = useState(build)
  const [pickL, setPickL] = useState(null)
  const [pickR, setPickR] = useState(null)
  const [matched, setMatched] = useState(() => new Set())
  const [wrong, setWrong] = useState(null)
  const [moves, setMoves] = useState(0)

  useEffect(() => {
    if (pickL == null || pickR == null) return
    setMoves(m => m + 1)
    if (pickL === pickR) {
      setMatched(s => new Set(s).add(pickL))
      setPickL(null); setPickR(null)
    } else {
      setWrong(pickL)
      const t = setTimeout(() => { setWrong(null); setPickL(null); setPickR(null) }, 700)
      return () => clearTimeout(t)
    }
  }, [pickL, pickR])

  const reset = (reshuffle) => {
    setMatched(new Set()); setPickL(null); setPickR(null); setWrong(null); setMoves(0)
    if (reshuffle) setBoard(build())
  }

  const complete = matched.size === pairs.length && pairs.length > 0

  return (
    <div className="hn-stack">
      <button className="hn-back" onClick={onBack}>← Back to Practice</button>
      <div className="hn-match-head">
        <span className="hn-meter">Matched {matched.size}/{pairs.length}</span>
        <span className="hn-meter">Moves {moves}</span>
        <div className="hn-recall-tools">
          <button className="hn-mini" onClick={() => reset(false)}>Restart round</button>
          <button className="hn-mini" onClick={() => reset(true)}>Shuffle again</button>
        </div>
      </div>

      {complete && <p className="hn-done-msg">All pairs matched in {moves} moves.</p>}

      <div className="hn-match">
        <div className="hn-match-col">
          <h4 className="hn-h5">Term</h4>
          {board.left.map(card => {
            const isMatched = matched.has(card.i)
            return (
              <button key={'l' + card.i}
                className={'hn-mcard' + (isMatched ? ' matched' : '') + (pickL === card.i ? ' on' : '') + (wrong === card.i ? ' wrong' : '')}
                disabled={isMatched}
                onClick={() => setPickL(p => (p === card.i ? null : card.i))}>
                {card.text}
              </button>
            )
          })}
        </div>
        <div className="hn-match-col">
          <h4 className="hn-h5">Match</h4>
          {board.right.map(card => {
            const isMatched = matched.has(card.i)
            return (
              <button key={'r' + card.i}
                className={'hn-mcard' + (isMatched ? ' matched' : '') + (pickR === card.i ? ' on' : '') + (wrong === card.i ? ' wrong' : '')}
                disabled={isMatched}
                onClick={() => setPickR(p => (p === card.i ? null : card.i))}>
                {card.text}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ── Practice shell: Test zone + Match the following ───────────────────── */

export default function HistoryPractice({ topic }) {
  const [open, setOpen] = useState(null)
  const quizN = (topic.quiz || []).length
  const matchN = (topic.match || []).length

  const cards = useMemo(() => ([
    { id: 'test', title: 'Test zone', desc: 'Exam mode: activated.', meta: `${quizN} questions · timed` },
    { id: 'match', title: 'Match the following', desc: 'Connect the dots, literally.', meta: `${matchN} pairs` },
  ]), [quizN, matchN])

  if (open === 'test') return <TestZone topic={topic} onBack={() => setOpen(null)} />
  if (open === 'match') return <MatchGame topic={topic} onBack={() => setOpen(null)} />

  return (
    <div className="hn-practice">
      {cards.map(c => (
        <button className="hn-pcard" key={c.id} onClick={() => setOpen(c.id)}>
          <b>{c.title}</b>
          <span>{c.desc}</span>
          <em>{c.meta}</em>
        </button>
      ))}
    </div>
  )
}
