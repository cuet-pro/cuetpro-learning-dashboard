/* ── Chill Zone ───────────────────────────────────────────────────────────
   The low-pressure layer of CUET Pro: a focus room, a vocab sprint, a
   60-second breathing reset, a daily riddle and badges.

   Every number here is real:
     focus minutes / streak / week bars  ← chill_sessions (0011, RLS own rows)
     "students focusing now"             ← chill_live_count() (integer only)
     badges                              ← your own mocks, accuracy, sessions
     vocab sprint words                  ← vocab_entries
   Nothing is randomised, nothing is hardcoded as "earned".
*/
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Timer, Play, Pause, Square, Flame, Trophy, Target, Zap, BookOpen, Share2,
  Check, Lightbulb, Wind, Sparkles, Users, Lock, GraduationCap, Star, RefreshCw,
} from 'lucide-react'
import { useAuth } from '../lib/auth'
import { useProfile } from '../lib/profile'
import { supabase } from '../lib/supabase'
import './chillzone.css'

const IST = 'Asia/Kolkata'
const PRESETS = [25, 50, 90]
const dayKey = d => new Intl.DateTimeFormat('en-CA', {
  timeZone: IST, year: 'numeric', month: '2-digit', day: '2-digit',
}).format(d)
const shortDay = d => new Intl.DateTimeFormat('en-IN', { timeZone: IST, weekday: 'short' }).format(d)
const fmtMin = m => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`)

/* ── points ledger — same cp_points key as the rest of the app ─────────── */
function usePoints() {
  const [pts, setPts] = useState(() => Number(localStorage.getItem('cp_points') || 0))
  const [toast, setToast] = useState(null)
  const add = useCallback((n, label) => {
    setPts(p => {
      const v = p + n
      localStorage.setItem('cp_points', String(v))
      return v
    })
    setToast(`+${n} pts · ${label}`)
    setTimeout(() => setToast(null), 2400)
  }, [])
  return [pts, add, toast]
}

export default function ChillZone() {
  const [pts, add, toast] = usePoints()
  const [session] = useAuth()
  const [profile] = useProfile()
  const uid = session?.user?.id || null

  const [sessions, setSessions] = useState([])
  const [live, setLive] = useState(null)
  const [mocks, setMocks] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadSessions = useCallback(async () => {
    if (!uid) { setSessions([]); return }
    const { data, error } = await supabase
      .from('chill_sessions')
      .select('id, minutes, planned_minutes, completed, subject, started_at, ended_at')
      .eq('user_id', uid)
      .order('ended_at', { ascending: false })
      .limit(400)
    if (!error && Array.isArray(data)) setSessions(data)
  }, [uid])

  const loadMocks = useCallback(async () => {
    if (!uid) { setMocks(null); return }
    const { data, error } = await supabase
      .from('mock_attempts')
      .select('summary, submitted_at')
      .eq('user_id', uid)
      .eq('attempt_type', 'full')
      .limit(300)
    if (error || !Array.isArray(data)) return
    const scored = data.filter(a => Number.isFinite(Number(a.summary?.marks)))
    const accs = data.map(a => Number(a.summary?.acc)).filter(Number.isFinite)
    setMocks({
      count: data.length,
      best: scored.length ? Math.max(...scored.map(a => Number(a.summary.marks))) : null,
      accuracy: accs.length ? Math.round(accs.reduce((x, y) => x + y, 0) / accs.length) : null,
    })
  }, [uid])

  useEffect(() => {
    let alive = true
    ;(async () => {
      setLoading(true)
      await Promise.all([loadSessions(), loadMocks()])
      const { data } = await supabase.rpc('chill_live_count')
      if (alive) {
        if (typeof data === 'number') setLive(data)
        setLoading(false)
      }
    })()
    return () => { alive = false }
  }, [loadSessions, loadMocks])

  /* refresh the live number every 45s — it is a real count, so it can be 0 */
  useEffect(() => {
    const t = setInterval(async () => {
      const { data } = await supabase.rpc('chill_live_count')
      if (typeof data === 'number') setLive(data)
    }, 45000)
    return () => clearInterval(t)
  }, [])

  const todayKey = dayKey(new Date())
  const week = useMemo(() => {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000)
      const k = dayKey(d)
      const mins = sessions.filter(s => dayKey(new Date(s.ended_at)) === k)
        .reduce((a, s) => a + Number(s.minutes || 0), 0)
      days.push({ key: k, label: shortDay(d), mins, isToday: k === todayKey })
    }
    return days
  }, [sessions, todayKey])

  const todayMin = week[week.length - 1]?.mins || 0
  const totalMin = sessions.reduce((a, s) => a + Number(s.minutes || 0), 0)
  const streak = useMemo(() => {
    const set = new Set(sessions.map(s => dayKey(new Date(s.ended_at))))
    let n = 0
    for (let i = 0; i < 400; i++) {
      const k = dayKey(new Date(Date.now() - i * 86400000))
      if (set.has(k)) n++
      else if (i === 0) continue          // today may not have a session yet
      else break
    }
    return n
  }, [sessions])

  return (
    <div className="page cz-page">
      <header className="page-head">
        <div>
          <h1>Chill Zone</h1>
          <p>Focus with the room, stretch your vocab, breathe — then get back to the paper.</p>
        </div>
        <div className="cz-head-right">
          <div className="cz-points"><Star size={14} /> {pts} pts</div>
        </div>
      </header>

      {toast && <div className="cz-toast">{toast}</div>}

      <FocusRoom
        uid={uid} subjects={profile.subjects || []} live={live} loading={loading}
        sessions={sessions} week={week} todayMin={todayMin} streak={streak}
        onLogged={loadSessions} add={add}
      />

      <div className="cz-grid">
        <VocabSprint add={add} />
        <div className="cz-col">
          <BreatheReset add={add} />
          <DailyRiddle add={add} />
        </div>
      </div>

      <BadgeShowcase mocks={mocks} totalMin={totalMin} streak={streak} />
      <ShareCard uid={uid} />
    </div>
  )
}

/* ═══════════════════════ A. Focus room ═══════════════════════ */

function FocusRoom({ uid, subjects, live, loading, sessions, week, todayMin, streak, onLogged, add }) {
  const [mins, setMins] = useState(25)
  const [subject, setSubject] = useState(subjects[0] || '')
  const [status, setStatus] = useState('idle')       // idle | running | paused
  const [left, setLeft] = useState(mins * 60)
  const [saving, setSaving] = useState(false)
  const startedAt = useRef(null)
  const endsAt = useRef(null)

  useEffect(() => { if (status === 'idle') setLeft(mins * 60) }, [mins, status])
  useEffect(() => { if (!subject && subjects.length) setSubject(subjects[0]) }, [subjects, subject])

  const reset = useCallback(() => {
    setStatus('idle'); setLeft(mins * 60); startedAt.current = null; endsAt.current = null
  }, [mins])

  const finish = useCallback(async (completed) => {
    const planned = mins
    const elapsedSec = completed ? planned * 60 : Math.max(0, planned * 60 - left)
    if (elapsedSec < 60) { reset(); return }          // under a minute: not a session
    const doneMin = Math.max(1, Math.round(elapsedSec / 60))
    setSaving(true)
    if (uid) {
      const { error } = await supabase.from('chill_sessions').insert({
        user_id: uid,
        kind: 'focus',
        subject: subject || null,
        minutes: doneMin,
        planned_minutes: planned,
        completed,
        started_at: startedAt.current || new Date().toISOString(),
        ended_at: new Date().toISOString(),
      })
      if (!error) await onLogged()
    }
    add(doneMin, completed ? `focus session done · ${doneMin} min` : `focus session · ${doneMin} min`)
    setSaving(false)
    reset()
  }, [mins, left, uid, subject, onLogged, add, reset])

  /* tick: the deadline lives in a ref, so tab throttling cannot drift it */
  useEffect(() => {
    if (status !== 'running') return
    const t = setInterval(() => {
      const remaining = Math.max(0, Math.round((endsAt.current - Date.now()) / 1000))
      setLeft(remaining)
      if (remaining <= 0) {
        clearInterval(t)
        finish(true)
      }
    }, 250)
    return () => clearInterval(t)
  }, [status, finish])

  const start = () => {
    endsAt.current = Date.now() + left * 1000
    if (!startedAt.current) startedAt.current = new Date().toISOString()
    setStatus('running')
  }
  const pause = () => { setStatus('paused') }
  const resume = () => { endsAt.current = Date.now() + left * 1000; setStatus('running') }

  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')
  const pct = Math.min(100, ((mins * 60 - left) / (mins * 60)) * 100)
  const R = 54, C = 2 * Math.PI * R

  return (
    <section className="cz-room">
      <div className="cz-room-head">
        <div className="cz-room-ico"><Users size={20} /></div>
        <div className="cz-room-title">
          <h3>Focus room</h3>
          <p className="cz-live">
            <i />
            {loading ? 'checking who is in…' : live == null
              ? 'live count unavailable right now'
              : live === 0 ? 'no one in a session right now — you can start the first one'
                : `${live} student${live === 1 ? '' : 's'} finished a session in the last 10 minutes`}
          </p>
        </div>
        <div className="cz-room-stats">
          <div><span>Today</span><b>{fmtMin(todayMin)}</b></div>
          <div><span>Streak</span><b>{streak} {streak === 1 ? 'day' : 'days'}</b></div>
        </div>
      </div>

      <div className="cz-room-body">
        <div className="cz-ring">
          <svg viewBox="0 0 128 128" width="150" height="150" aria-hidden="true">
            <circle cx="64" cy="64" r={R} className="cz-ring-bg" />
            <circle
              cx="64" cy="64" r={R} className="cz-ring-fg"
              strokeDasharray={C} strokeDashoffset={C - (pct / 100) * C}
            />
          </svg>
          <div className="cz-ring-time">
            <b>{mm}:{ss}</b>
            <span>{status === 'idle' ? `${mins} min block` : status === 'paused' ? 'paused' : 'focusing'}</span>
          </div>
        </div>

        <div className="cz-room-controls">
          {status === 'idle' && (
            <>
              <span className="cz-session-label">Session length</span>
              <div className="cz-mins">
                {PRESETS.map(m => (
                  <button key={m} className={'cz-min' + (mins === m ? ' on' : '')} onClick={() => setMins(m)}>{m} min</button>
                ))}
              </div>
              {subjects.length > 0 && (
                <>
                  <span className="cz-session-label">What are you studying?</span>
                  <div className="cz-mins cz-subj-row">
                    {subjects.map(s => (
                      <button key={s} className={'cz-min' + (subject === s ? ' on' : '')} onClick={() => setSubject(s)}>{s}</button>
                    ))}
                  </div>
                </>
              )}
              <button className="btn cz-join" onClick={start}><Play size={15} /> Start focus</button>
            </>
          )}
          {status === 'running' && (
            <div className="cz-room-actions">
              <button className="btn cz-join" onClick={pause}><Pause size={15} /> Pause</button>
              <button className="btn cz-ghost" onClick={() => finish(false)} disabled={saving}><Square size={14} /> End early</button>
            </div>
          )}
          {status === 'paused' && (
            <div className="cz-room-actions">
              <button className="btn cz-join" onClick={resume}><Play size={15} /> Resume</button>
              <button className="btn cz-ghost" onClick={() => finish(false)} disabled={saving}><Square size={14} /> End early</button>
            </div>
          )}
          {!uid && <p className="cz-note">You are browsing as a guest — focus minutes will not be saved to an account.</p>}
        </div>
      </div>

      <div className="cz-week">
        {week.map(d => {
          const max = Math.max(...week.map(x => x.mins), 1)
          return (
            <div className={'cz-week-col' + (d.isToday ? ' today' : '')} key={d.key} title={`${d.label}: ${d.mins} min`}>
              <span className="cz-week-n">{d.mins || ''}</span>
              <i style={{ height: Math.max(4, (d.mins / max) * 56) + 'px' }} />
              <span className="cz-week-d">{d.label}</span>
            </div>
          )
        })}
      </div>
      <p className="cz-week-cap">
        <Flame size={13} /> {sessions.length === 0
          ? 'No focus sessions yet — your first block starts the streak.'
          : `${sessions.length} session${sessions.length === 1 ? '' : 's'} logged · last 7 days above`}
      </p>
    </section>
  )
}

/* ═══════════════════════ B. Vocab sprint ═══════════════════════ */

const BEST_KEY = 'cp_vocab_sprint_best'

function buildQuestions(pool, n = 30) {
  const clean = pool.filter(v => v?.term && v?.meaning && String(v.meaning).length < 140)
  if (clean.length < 5) return []
  const shuffled = [...clean].sort(() => Math.random() - 0.5)
  const out = []
  for (const item of shuffled) {
    const distractors = [...clean]
      .filter(v => v.term !== item.term && v.meaning !== item.meaning)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
    if (distractors.length < 3) continue
    const opts = [...distractors.map(d => d.meaning), item.meaning].sort(() => Math.random() - 0.5)
    out.push({ term: item.term, opts, a: opts.indexOf(item.meaning) })
    if (out.length >= n) break
  }
  return out
}

function VocabSprint({ add }) {
  const [pool, setPool] = useState(null)
  const [error, setError] = useState(null)
  const [phase, setPhase] = useState('idle')      // idle | playing | done
  const [questions, setQuestions] = useState([])
  const [qIdx, setQIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState(null)
  const [timeLeft, setTimeLeft] = useState(60)
  const [best, setBest] = useState(() => Number(localStorage.getItem(BEST_KEY) || 0))

  const load = useCallback(async () => {
    setError(null)
    const from = Math.floor(Math.random() * 1700)
    const { data, error: err } = await supabase
      .from('vocab_entries')
      .select('term, meaning')
      .range(from, from + 179)
    if (err) { setError(err.message || 'Could not load words.'); return }
    setPool(data || [])
  }, [])

  useEffect(() => { load() }, [load])

  const end = useCallback((finalScore) => {
    setPhase('done')
    setBest(b => {
      if (finalScore > b) { localStorage.setItem(BEST_KEY, String(finalScore)); return finalScore }
      return b
    })
    if (finalScore > 0) add(finalScore, `vocab sprint · ${finalScore} correct`)
  }, [add])

  useEffect(() => {
    if (phase !== 'playing') return
    const t = setTimeout(() => {
      if (timeLeft <= 1) end(score)
      else setTimeLeft(s => s - 1)
    }, 1000)
    return () => clearTimeout(t)
  }, [phase, timeLeft, score, end])

  const begin = () => {
    const qs = buildQuestions(pool || [])
    if (!qs.length) { setError('Not enough vocabulary rows loaded — try again.'); return }
    setQuestions(qs); setQIdx(0); setScore(0); setPicked(null); setTimeLeft(60); setPhase('playing')
  }

  const choose = i => {
    if (picked !== null) return
    setPicked(i)
    const correct = i === questions[qIdx].a
    const next = correct ? score + 1 : score
    if (correct) setScore(next)
    setTimeout(() => {
      setPicked(null)
      if (qIdx + 1 >= questions.length) end(next)
      else setQIdx(k => k + 1)
    }, 520)
  }

  const q = questions[qIdx]

  return (
    <section className="cz-card">
      <div className="cz-card-head">
        <BookOpen size={18} />
        <div>
          <h3>Vocab sprint</h3>
          <span>60 seconds · real CUET vocabulary · best {best} correct</span>
        </div>
      </div>

      {phase === 'idle' && (
        <>
          <p className="cz-desc">
            Pick the right meaning before the clock runs out. Words come from the CUET vocabulary bank —
            the same list your flashcards use.
          </p>
          {error && <p className="cz-note cz-err">{error}</p>}
          <button className="btn cz-join cz-wide" onClick={begin} disabled={!pool || !pool.length}>
            <Zap size={15} /> {pool && pool.length ? 'Start 60-second sprint' : 'Loading words…'}
          </button>
        </>
      )}

      {phase === 'playing' && q && (
        <>
          <div className="cz-battle-top">
            <span className="cz-battle-timer"><Timer size={13} /> {timeLeft}s</span>
            <span className="cz-battle-score">Q {qIdx + 1}/{questions.length} · {score} correct</span>
          </div>
          <p className="cz-word">{q.term}</p>
          <div className="cz-opts">
            {q.opts.map((o, i) => {
              let cls = 'cz-opt'
              if (picked !== null) { if (i === q.a) cls += ' c'; else if (i === picked) cls += ' w' }
              return (
                <button key={i} className={cls} onClick={() => choose(i)} disabled={picked !== null}>{o}</button>
              )
            })}
          </div>
        </>
      )}

      {phase === 'done' && (
        <div className="cz-result">
          <Sparkles size={26} style={{ color: score >= 8 ? 'var(--green-500)' : 'var(--warning-500)' }} />
          <b>{score} correct in 60s</b>
          <span>{score >= best ? 'Personal best!' : `Personal best: ${best}`}</span>
          <button className="btn cz-join cz-wide" onClick={begin}><RefreshCw size={14} /> Sprint again</button>
        </div>
      )}
    </section>
  )
}

/* ═══════════════════════ C. Breathing reset ═══════════════════════ */

function BreatheReset({ add }) {
  const [running, setRunning] = useState(false)
  const [step, setStep] = useState(0)          // 0 in · 1 hold · 2 out · 3 hold
  const [rounds, setRounds] = useState(0)
  const LABELS = ['Breathe in', 'Hold', 'Breathe out', 'Hold']

  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => {
      const next = (step + 1) % 4
      setStep(next)
      if (next === 0) {
        const v = rounds + 1
        if (v >= 4) { setRunning(false); setRounds(0); add(5, 'breathing reset done'); return }
        setRounds(v)
      }
    }, 4000)
    return () => clearTimeout(t)
  }, [running, step, rounds, add])

  return (
    <section className="cz-card cz-breathe">
      <div className="cz-card-head">
        <Wind size={18} />
        <div>
          <h3>60-second reset</h3>
          <span>Box breathing · 4 rounds before a mock or after a bad score</span>
        </div>
      </div>
      <div className="cz-breathe-stage">
        <div className={'cz-breathe-circle' + (running ? ' run s' + step : '')}>
          <b>{running ? LABELS[step] : 'Ready'}</b>
          <span>{running ? `${4 - rounds} round${4 - rounds === 1 ? '' : 's'} left` : '4 in · 4 hold · 4 out · 4 hold'}</span>
        </div>
      </div>
      <button
        className={'btn ' + (running ? 'cz-ghost' : 'cz-join') + ' cz-wide'}
        onClick={() => { if (running) { setRunning(false); setRounds(0); setStep(0) } else { setStep(0); setRounds(0); setRunning(true) } }}
      >
        {running ? 'Stop' : 'Start breathing'}
      </button>
    </section>
  )
}

/* ═══════════════════════ D. Daily riddle ═══════════════════════ */

const RIDDLES = [
  { q: 'I speak without a mouth and hear without ears. What am I?', opts: ['Wind', 'An echo', 'A radio', 'A dream'], a: 1 },
  { q: 'The more you take, the more you leave behind. What am I?', opts: ['Footsteps', 'Money', 'Time', 'Breath'], a: 0 },
  { q: 'What has keys but can never open a lock?', opts: ['A piano', 'A map', 'A keyboard', 'A code'], a: 0 },
  { q: 'What gets wetter the more it dries?', opts: ['A towel', 'A sponge', 'Rain', 'A plant'], a: 0 },
  { q: 'I have branches, but no fruit, trunk or leaves. What am I?', opts: ['A river', 'A bank', 'A library', 'A road'], a: 1 },
  { q: 'What can travel around the world while staying in a corner?', opts: ['A stamp', 'A shadow', 'A plane', 'A rumour'], a: 0 },
  { q: 'What has a head and a tail but no body?', opts: ['A coin', 'A snake', 'A kite', 'A train'], a: 0 },
  { q: 'The more of me you take, the more you see. What am I?', opts: ['Light', 'Water', 'Space', 'Time'], a: 0 },
]

function DailyRiddle({ add }) {
  const day = Math.floor(Date.now() / 86400000)
  const r = RIDDLES[day % RIDDLES.length]
  const [picked, setPicked] = useState(null)
  const [solved, setSolved] = useState(() => localStorage.getItem('cp_riddle_' + day) === '1')

  const choose = i => {
    if (picked !== null || solved) return
    setPicked(i)
    if (i === r.a) {
      setSolved(true)
      localStorage.setItem('cp_riddle_' + day, '1')
      add(10, 'riddle solved')
    }
  }

  return (
    <section className="cz-card cz-riddle">
      <div className="cz-card-head">
        <Lightbulb size={18} />
        <div>
          <h3>Daily riddle</h3>
          <span>No syllabus here — just a tiny brain stretch</span>
        </div>
      </div>
      <p className="cz-riddle-q">{r.q}</p>
      <div className="cz-opts">
        {r.opts.map((o, i) => {
          let cls = 'cz-opt'
          if (picked !== null || solved) { if (i === r.a) cls += ' c'; else if (i === picked) cls += ' w' }
          return (
            <button key={i} className={cls} onClick={() => choose(i)} disabled={picked !== null || solved}>{o}</button>
          )
        })}
      </div>
      {solved && <p className="cz-solved">✓ Solved today — +10 pts. Come back tomorrow for a new one.</p>}
    </section>
  )
}

/* ═══════════════════════ E. Badges — computed from real data ═══════════════════════ */

function BadgeShowcase({ mocks, totalMin, streak }) {
  const [open, setOpen] = useState(null)
  const bestSprint = Number(localStorage.getItem(BEST_KEY) || 0)

  const badges = [
    { name: 'First mock', icon: Target, have: mocks?.count || 0, need: 1, desc: 'Submit your first full mock' },
    { name: '5 mocks', icon: Trophy, have: mocks?.count || 0, need: 5, desc: 'Complete 5 full mocks' },
    { name: '10 mocks', icon: GraduationCap, have: mocks?.count || 0, need: 10, desc: 'Complete 10 full mocks' },
    { name: '75% accuracy', icon: Zap, have: mocks?.accuracy || 0, need: 75, desc: 'Average 75% accuracy across your mocks' },
    { name: '60 focus minutes', icon: Timer, have: totalMin, need: 60, desc: 'Log an hour in the focus room' },
    { name: '5 hours focused', icon: Flame, have: totalMin, need: 300, desc: 'Log 5 hours in the focus room' },
    { name: '3-day focus streak', icon: Flame, have: streak, need: 3, desc: 'Focus on 3 days in a row' },
    { name: 'Vocab sprint 8', icon: BookOpen, have: bestSprint, need: 8, desc: 'Get 8 words right in one 60-second sprint' },
  ].map(b => ({ ...b, earned: b.have >= b.need }))

  const earned = badges.filter(b => b.earned).length

  return (
    <section className="cz-card">
      <div className="cz-card-head">
        <Trophy size={18} />
        <div>
          <h3>Badges</h3>
          <span>{earned} of {badges.length} earned — every one is computed from your own activity</span>
        </div>
      </div>
      <div className="cz-badges">
        {badges.map((b, i) => (
          <button key={b.name} className={'cz-badge' + (b.earned ? '' : ' locked')} onClick={() => setOpen(open === i ? null : i)}>
            <span className="cz-badge-ico">
              <b.icon size={20} />
              {!b.earned && <i className="cz-lock"><Lock size={9} /></i>}
            </span>
            <b>{b.name}</b>
            {open === i && (
              <span className="cz-badge-desc">
                {b.desc} · {b.earned ? 'done' : `${Math.min(b.have, b.need)}/${b.need}`}
              </span>
            )}
          </button>
        ))}
      </div>
    </section>
  )
}

/* ═══════════════════════ F. Share ═══════════════════════ */

function ShareCard({ uid }) {
  const [copied, setCopied] = useState(false)
  const link = uid
    ? `https://cuetpro-learning-dashboard.vercel.app/?ref=${uid.slice(0, 8)}`
    : 'https://cuetpro-learning-dashboard.vercel.app/'
  const text = 'I am prepping for CUET on CUET Pro — free notes, PYQs and mocks. Join me:'

  const copy = () => {
    try { navigator.clipboard?.writeText(link) } catch { /* ignore */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'CUET Pro', text, url: link })
      else copy()
    } catch { /* user cancelled */ }
  }

  return (
    <section className="cz-card cz-invite">
      <div className="cz-card-head">
        <Share2 size={18} />
        <div>
          <h3>Study together</h3>
          <span>Send the room to a friend who is also grinding for CUET</span>
        </div>
      </div>
      <div className="cz-invite-row">
        <code className="cz-invite-link">{link}</code>
        <div className="cz-invite-acts">
          <button className="btn cz-join" onClick={share}><Share2 size={14} /> Share</button>
          <button className="btn cz-ghost" onClick={copy}>{copied ? <><Check size={14} /> Copied</> : 'Copy link'}</button>
        </div>
      </div>
    </section>
  )
}
