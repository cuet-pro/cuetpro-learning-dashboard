import { useEffect, useRef, useState } from 'react'
import {
  Flame, ArrowRight, BookOpen, ChevronDown, CalendarDays, Eye,
  Trophy, PieChart, ArrowUpRight, Zap, Quote, Medal, Award, History,
} from 'lucide-react'
import { useProfile, dreamCollegeShort } from '../lib/profile'
import { useGuestGate } from '../lib/guestGate'
import { fetchWordOfTheDay, fetchDailyQuiz, fetchRcPassage } from '../lib/content'
import HeroBanner from '../components/HeroBanner.jsx'
import { Modal } from '../components/shell/Shell.jsx'
import DashboardTiles, { ActivityTile, BadgesTile } from './Widgets.jsx'
import './dashboard.css'

/* same real data as before the redesign (unchanged) */
const SUBJECTS = [
  { n: 'English', pct: 74, status: 'On track', d: 2.1 },
  { n: 'Economics', pct: 58, status: 'Needs attention', d: -1.4 },
  { n: 'Accountancy', pct: 81, status: 'On track', d: 3.2 },
  { n: 'Business Studies', pct: 64, status: 'On track', d: 0.8 },
  { n: 'General Aptitude Test', pct: 45, status: 'Behind', d: -3.6 },
]
const LB = {
  all: {
    rank: 142, of: 3480, pctile: 95.9, pts: 1120, cohort: 'All CUET Pro',
    rows: [
      { name: 'Ishaan M.', pts: 2840 }, { name: 'Ridhima K.', pts: 2790 }, { name: 'Aryan B.', pts: 2705 },
      { name: 'Simran K.', pts: 2650 }, { name: 'Devansh R.', pts: 2600 }, { name: 'Kiara J.', pts: 2540 },
      { name: 'Arjun S.', pts: 2490 }, { name: 'Meera P.', pts: 2430 }, { name: 'Rohan V.', pts: 2380 },
      { name: 'Tanya G.', pts: 2310 }, { name: 'Yash D.', pts: 2250 }, { name: 'Sneha T.', pts: 2190 },
      { name: 'Kabir N.', pts: 2120 }, { name: 'Ishita R.', pts: 2060 }, { name: 'Advait M.', pts: 1980 },
      { name: 'Naina S.', pts: 1900 }, { name: 'Vedant K.', pts: 1830 }, { name: 'You', pts: 1120, me: true },
      { name: 'Parth L.', pts: 980 }, { name: 'Divya C.', pts: 760 },
    ],
  },
  subj: {
    rank: 38, of: 512, pctile: 91.2, pts: 420, cohort: 'Economics cohort',
    rows: [
      { name: 'Ishaan M.', pts: 890 }, { name: 'Aryan B.', pts: 860 }, { name: 'Meera P.', pts: 830 },
      { name: 'Ridhima K.', pts: 800 }, { name: 'Kiara J.', pts: 770 }, { name: 'Arjun S.', pts: 730 },
      { name: 'Simran K.', pts: 690 }, { name: 'Tanya G.', pts: 640 }, { name: 'You', pts: 420, me: true },
      { name: 'Yash D.', pts: 380 }, { name: 'Sneha T.', pts: 320 }, { name: 'Vedant K.', pts: 270 },
    ],
  },
}
const WORD_Q = { word: 'Ubiquitous', q: 'What does it mean?', options: ['Present or found everywhere', 'Extremely rare', 'Loud and noisy', 'Difficult to understand'], answer: 0, pts: 10 }
const QUIZ = [
  { q: 'Which is a monetary policy tool of RBI?', options: ['Repo Rate', 'Fiscal Deficit', 'GST Rate', 'Union Budget'], answer: 0 },
  { q: 'Capital of a business is classified as:', options: ['Liability', 'Asset', 'Revenue', 'Expense'], answer: 0 },
  { q: '"She has lived here ___ 2015."', options: ['since', 'for', 'from', 'by'], answer: 0 },
]
const RC = { title: 'Urban water scarcity', q: '3 quick questions on a short passage', pts: 15 }

const sc = st => (st === 'On track' ? 'var(--success)' : st === 'Needs attention' ? 'var(--warning)' : 'var(--error)')

function daysLeft(dateStr) {
  const t = new Date(dateStr + 'T00:00:00').getTime()
  const ms = Math.max(0, t - Date.now())
  return { days: Math.floor(ms / 86400000), hours: Math.floor((ms % 86400000) / 3600000) }
}

/* ── Avatar (blink + wave, gender variants) ── */
function Avatar({ gender, blink, pose = 1 }) {
  const eyeCls = 'av-eye' + (blink ? ' blink' : '')
  const eyes = (
    <>
      <g className={eyeCls}><ellipse cx="38" cy="47" rx="5" ry="5.6" fill="#fff" /><ellipse cx="38" cy="47" rx="2.4" ry="3.4" fill="#1a2436" /></g>
      <g className={eyeCls}><ellipse cx="62" cy="47" rx="5" ry="5.6" fill="#fff" /><ellipse cx="62" cy="47" rx="2.4" ry="3.4" fill="#1a2436" /></g>
    </>
  )
  const MOUTHS = [
    'M42 59 Q50 60 58 59',                 // 0 starting / determined
    'M42 56 Q50 62 58 56',                 // 1 focused / working (smile)
    'M41 55 Q50 64 59 55',                 // 2 confident (bigger smile)
    'M41 54 Q50 68 59 54 Q50 60 41 54 Z',  // 3 celebrating (open mouth)
  ]
  const mouth = MOUTHS[pose] || MOUTHS[1]
  return (
    <svg viewBox="0 0 100 100" className="dash-avatar-svg" aria-hidden="true">
      <defs>
        <linearGradient id="avDisc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--secondary)" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="52" r="47" fill="url(#avDisc)" />
      <circle cx="50" cy="58" r="36" fill="#f2c9a0" />
      {gender === 'Female' && (<>
        <path d="M50 14 Q78 10 74 30 Q78 22 68 20 Q76 34 72 44 Q60 26 40 26 Q30 30 28 40 Q24 26 30 18 Q38 12 50 14 Z" fill="#3d2b1f" />
        <path d="M28 40 Q16 34 20 52 Q24 62 32 58 Q28 46 30 42 Z" fill="#3d2b1f" />
        <path d="M72 44 Q86 42 84 56 Q80 66 72 62 Q78 52 76 48 Z" fill="#3d2b1f" />
      </>)}
      {gender === 'Male' && (<>
        <path d="M50 16 Q76 14 72 38 Q70 34 66 30 L66 44 Q50 30 30 36 Q28 20 50 16 Z" fill="#1f2937" />
        <path d="M26 32 Q16 34 18 50 Q22 42 28 42 Z" fill="#1f2937" />
      </>)}
      {pose >= 1 && (
        <g className="av-arm">
          <path d="M84 82 Q104 68 98 42" stroke="#eab98f" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M95.5 41 h6.5 a3.4 3.4 0 0 1 3.4 3.4 v5 a3.4 3.4 0 0 1 -3.4 3.4 h-6.5 a3.4 3.4 0 0 1 -3.4 -3.4 v-5 a3.4 3.4 0 0 1 3.4 -3.4 z" fill="#e9b98c" />
          <path d="M98.5 41 v-3.4 a2 2 0 0 1 4 0 v3.4" fill="none" stroke="#e9b98c" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )}
      {pose === 3 && (
        <g className="av-arm" transform="translate(100 0) scale(-1 1)">
          <path d="M84 82 Q104 68 98 42" stroke="#eab98f" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M95.5 41 h6.5 a3.4 3.4 0 0 1 3.4 3.4 v5 a3.4 3.4 0 0 1 -3.4 3.4 h-6.5 a3.4 3.4 0 0 1 -3.4 -3.4 v-5 a3.4 3.4 0 0 1 3.4 -3.4 z" fill="#e9b98c" />
          <path d="M98.5 41 v-3.4 a2 2 0 0 1 4 0 v3.4" fill="none" stroke="#e9b98c" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )}
      {eyes}
      {pose === 3
        ? <path d={mouth} fill="#5c3422" stroke="none" />
        : <path d={mouth} fill="none" stroke="#c48a68" strokeWidth="2.4" strokeLinecap="round" />}
    </svg>
  )
}

function useLiveCountdown(examDate) {
  const calc = () => daysLeft(examDate)
  const [cd, setCd] = useState(calc)
  useEffect(() => { setCd(calc()); const iv = setInterval(() => setCd(calc()), 60000); return () => clearInterval(iv) }, [examDate])
  return cd
}

const SYLLABUS_PCT = 64   // overall syllabus completion % — drives the ring + avatar tier

/* RC passage question — click an option to reveal correct/incorrect. */
function RcQuestion({ q, n }) {
  const [pick, setPick] = useState(null)
  return (
    <div className="rc-q">
      <div className="rc-q-t"><b>Q{n}.</b> {q.question}</div>
      <div className="rc-opts">
        {(q.options || []).map(o => {
          let cls = 'rc-opt'
          const isCorrect = o.key === q.answer
          if (pick !== null) { if (isCorrect) cls += ' correct'; else if (o.key === pick) cls += ' wrong' }
          return (
            <button key={o.key} className={cls} onClick={() => { if (pick === null) setPick(o.key) }}>
              {o.key}. {o.text}
              {pick !== null && isCorrect && <span className="rc-opt-tick">✓ Correct</span>}
            </button>
          )
        })}
      </div>
      {pick !== null && <div className="rc-ans">{pick === q.answer ? '✓ Correct!' : '✗ Correct answer: ' + q.answer}</div>}
    </div>
  )
}

export default function Dashboard({ onNavigate }) {
  const [profile] = useProfile()
  const gate = useGuestGate()
  const college = profile.dreamCollege
  const collegeShort = dreamCollegeShort(college)
  const cd = useLiveCountdown(profile.examDate)
  const [blink, setBlink] = useState(false)
  useEffect(() => {
    const iv = setInterval(() => { setBlink(true); setTimeout(() => setBlink(false), 160) }, 3000)
    return () => clearInterval(iv)
  }, [])

  /* Word of the Day — live from Supabase (static WORD_Q is the fallback while loading) */
  useEffect(() => {
    let alive = true
    fetchWordOfTheDay().then(({ data }) => { if (alive && data) setWotd(data) })
    return () => { alive = false }
  }, [])

  /* Subject Quiz — live from Supabase (static QUIZ is the fallback while loading) */
  useEffect(() => {
    let alive = true
    fetchDailyQuiz(3).then(({ data }) => {
      if (alive && data && data.length) {
        setQuizData(data)
        setQuizIdx(0); setQuizPick(null); setQuizScore(0); setQuizDone(false)
      }
    })
    return () => { alive = false }
  }, [])

  /* RC of the Day — one random passage from Supabase */
  useEffect(() => {
    let alive = true
    fetchRcPassage().then(({ data }) => { if (alive && data) setRcPassage(data) })
    return () => { alive = false }
  }, [])

  const [chTab, setChTab] = useState('word')
  const [wordPick, setWordPick] = useState(null)
  const [wotd, setWotd] = useState(null)
  const [quizData, setQuizData] = useState(null)
  const [rcPassage, setRcPassage] = useState(null)
  const [quizIdx, setQuizIdx] = useState(0)
  const [quizPick, setQuizPick] = useState(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizDone, setQuizDone] = useState(false)
  const [showManifest, setShowManifest] = useState(false)
  const [showBadges, setShowBadges] = useState(false)
  const [showActivity, setShowActivity] = useState(false)
  const [showStanding, setShowStanding] = useState(false)
  const [showRc, setShowRc] = useState(false)
  const [openRow, setOpenRow] = useState(null)
  const [syllabusPct] = useState(SYLLABUS_PCT)
  const [bounce, setBounce] = useState(false)
  const prevPctRef = useRef(SYLLABUS_PCT)

  /* milestone bounce — fire once when the overall % crosses 50 / 75 / 90 */
  useEffect(() => {
    const prev = prevPctRef.current
    prevPctRef.current = syllabusPct
    if ([50, 75, 90].some(m => prev < m && syllabusPct >= m)) {
      setBounce(true)
      const t = setTimeout(() => setBounce(false), 420)
      return () => clearTimeout(t)
    }
  }, [syllabusPct])

  const ringTier = syllabusPct < 40 ? 0 : syllabusPct < 70 ? 1 : syllabusPct < 90 ? 2 : 3
  const ringAngle = syllabusPct * 3.6   // degrees clockwise from 12 o'clock
  /* Progress ⇄ Standing flip: one face mounted at a time, animated hinge flip.
     (No backface/visibility tricks = no way for text to mirror or the card to vanish.) */
  const [panel, setPanel] = useState(0)
  const [flipAnim, setFlipAnim] = useState(null)   // 'out' | 'in'
  const flipTo = target => {
    if (flipAnim || target === panel) return
    setFlipAnim('out')
    setTimeout(() => {
      setPanel(target)
      setFlipAnim('in')
      setTimeout(() => setFlipAnim(null), 260)
    }, 200)
  }

  const lb = LB.all
  const sortedRows = [...lb.rows].sort((a, b) => b.pts - a.pts)
  const leaderPts = sortedRows[0]?.pts || 1
  const top5 = sortedRows.filter(r => !r.me).slice(0, 5)
  const pctOfLeader = pts => Math.max(4, Math.round((pts / leaderPts) * 100))

  const wordQ = wotd
    ? { word: wotd.question, lead: wotd.topic === 'antonyms' ? 'Choose the word opposite in meaning to "' : 'Choose the word closest in meaning to "', trail: '"', options: wotd.options || [], answer: wotd.answer_index, pts: 10 }
    : { word: WORD_Q.word, lead: 'What does "', trail: '" mean?', options: WORD_Q.options, answer: WORD_Q.answer, pts: 10 }

  const quizQ = quizData
    ? quizData.map(q => ({ topic: q.topic, q: q.question, options: q.options || [], answer: q.answer_index, subject: q.subjects?.name || 'English' }))
    : QUIZ

  const quizSubject = quizQ.length ? (quizQ[quizIdx]?.subject || 'English') : 'English'

  const quizHeading = q => {
    if (!q.topic) return q.q
    if (q.topic === 'synonyms') return <span>Choose the word closest in meaning to: <b>{q.q}</b></span>
    if (q.topic === 'antonyms') return <span>Choose the word opposite in meaning to: <b>{q.q}</b></span>
    if (q.topic === 'direct-indirect-speech') return <span>Convert to indirect speech: <b>{q.q}</b></span>
    return q.q
  }

  const rcTitle = rcPassage?.title || RC.title
  const rcSnippet = rcPassage?.passage ? rcPassage.passage.slice(0, 200).trim() + '…' : ''
  const rcQCount = rcPassage?.questions?.length || 0

  const pickWord = i => gate('Word of the Day', 'answer the word challenge', () => { if (wordPick === null) setWordPick(i) })
  const pickQuiz = i => gate('Subject Quiz', 'answer the quiz', () => {
    if (quizPick !== null) return
    setQuizPick(i)
    if (i === quizQ[quizIdx].answer) setQuizScore(s => s + 1)
    setTimeout(() => {
      if (quizIdx + 1 < quizQ.length) { setQuizIdx(quizIdx + 1); setQuizPick(null) } else setQuizDone(true)
    }, 750)
  })

  return (
    <div className="page dash">
      {/* 1. Hero identity strip */}
      <section className="hero">
        <div className="hero-id">
          <div className="av-float"><div className="dash-avatar"><Avatar gender={profile.gender} blink={blink} /></div></div>
          <div className="hero-id-t">
            <h1>Welcome back, {(profile.name || 'Student').split(' ')[0]}</h1>
            <p>CUET 2027 · {profile.stream} · keep the streak alive</p>
          </div>
        </div>
        <div className="hero-meta">
          <div className="hero-chip streak"><Flame size={15} /><b>9-day streak</b></div>
          <button className="hero-chip badges" onClick={() => setShowBadges(true)} title="Your badges">
            <Award size={15} /><b>4</b>
          </button>
          <button className="hero-chip manifest" onClick={() => setShowManifest(true)} title="View manifestation board">
            <Medal size={15} /><span><em>Manifesting</em><b>{collegeShort}</b></span><Eye size={14} />
          </button>
          <div className="hero-chip count" title="Live countdown to CUET 2027">
            <CalendarDays size={15} /><span><em>CUET 2027 in</em><b>{cd.days}d {cd.hours}h</b></span>
          </div>
        </div>
      </section>

      {/* 2. Focus card (primary) */}
      {/* 2. Rotating announcement banner — replaces Today's focus */}
      <HeroBanner onNavigate={href => {
        if (href.startsWith('/study-kit') || href.startsWith('/quiz') || href.startsWith('/doubt-solver')) onNavigate('studykit')
        else if (href.startsWith('/mocks')) onNavigate('analysis')
        else if (href.startsWith('/du-explorer')) onNavigate('explorer')
        else onNavigate('studykit')
      }} />

      {/* 3. Daily challenges — tabbed */}
      <section className="cuet-card" id="challenges">
        <div className="ch-tabs">
          {[['word', 'Word of the Day'], ['quiz', 'Subject Quiz'], ['rc', 'RC of the Day']].map(([id, label]) => (
            <button key={id} className={'ch-tab' + (chTab === id ? ' on' : '')} onClick={() => setChTab(id)}>{label}</button>
          ))}
          <span className="ch-pts-total">+{chTab === 'word' ? wordQ.pts : chTab === 'quiz' ? 20 : RC.pts} pts</span>
        </div>
        {chTab === 'word' && (
          <div className="ch-panel">
            <div className="ch-q">{wordQ.lead}<b>{wordQ.word}</b>{wordQ.trail}</div>
            <div className="ch-opts">
              {wordQ.options.map((o, i) => {
                let cls = 'ch-opt'
                if (wordPick !== null) { if (i === wordQ.answer) cls += ' c'; else if (i === wordPick) cls += ' w' }
                return <button key={i} className={cls} onClick={() => pickWord(i)} disabled={wordPick !== null}>{o}</button>
              })}
            </div>
            <div className="ch-pts">{wordPick === null ? 'Pick an answer.' : wordPick === wordQ.answer ? <span className="ok">+10 pts ✓ Correct!</span> : <span className="no">Correct answer: "{wordQ.options[wordQ.answer]}"</span>}</div>
          </div>
        )}
        {chTab === 'quiz' && (
          <div className="ch-panel">
            {!quizDone ? (<>
              <div className="ch-subject"><BookOpen size={13} /> {quizSubject}</div>
              <div className="ch-q">{quizHeading(quizQ[quizIdx])}</div>
              <div className="ch-opts">
                {quizQ[quizIdx].options.map((o, i) => {
                  let cls = 'ch-opt'
                  if (quizPick !== null) { if (i === quizQ[quizIdx].answer) cls += ' c'; else if (i === quizPick) cls += ' w' }
                  return <button key={i} className={cls} onClick={() => pickQuiz(i)} disabled={quizPick !== null}>{o}</button>
                })}
              </div>
              <div className="ch-pts">{quizPick !== null ? (quizPick === quizQ[quizIdx].answer ? <span className="ok">✓ Correct!</span> : <span className="no">Wrong — correct answer is highlighted green</span>) : `Question ${quizIdx + 1}/${quizQ.length}`}</div>
            </>) : (
              <div className="quiz-done"><b>{quizScore}/{quizQ.length} correct!</b><p>{quizSubject} · Vocabulary & Grammar — next quiz tomorrow.</p><span className="ok">+{quizScore * 5} pts added</span></div>
            )}
          </div>
        )}
        {chTab === 'rc' && (
          <div className="ch-panel">
            <div className="ch-q">{rcTitle}</div>
            <p className="ch-desc">{rcSnippet || 'Loading passage…'}{rcPassage ? ` · ${rcQCount} questions` : ''}</p>
            <button className="btn btn-blue" disabled={!rcPassage} onClick={() => gate('RC of the Day', 'start the reading', () => setShowRc(true))}>Start Reading · +{RC.pts} pts</button>
          </div>
        )}
      </section>

      {/* 4. My Progress ⇄ My Standing — swipeable panel card */}
      <div className="pg-card">
        <div className="pg-stage">
          {/* ── FACE 1 · My Progress ── */}
          {panel === 0 && (
          <section
            className={'cuet-card pg-face' + (flipAnim ? ' pg-face-' + flipAnim : '')}
            onClick={e => { if (e.target.closest('button, input, .pg-seg, .prow-main, .pg-full')) return; flipTo(1) }}
            title="Tap the card to flip to My Standing"
          >
            <div className="pg-head">
              <span className="pg-ico tone-green"><PieChart size={17} /></span>
              <div className="pg-head-t"><b>My Progress</b><em>CUET {profile.stream} Batch 2027</em></div>
              <button className={'pg-seg' + (panel === 0 ? ' on' : '')} onClick={() => flipTo(0)} aria-pressed={panel === 0}><PieChart size={13} /> Progress</button>
              <button className={'pg-seg' + (panel === 1 ? ' on' : '')} onClick={() => flipTo(1)} aria-pressed={panel === 1}><Trophy size={13} /> Standing</button>
            </div>

            <div className="pg-2col pg-2col-progress">
              <div className="pg-col pg-col-ring">
                <button className="prog-ring-wrap" onClick={() => onNavigate('analysis')} title="Open Analysis">
                  <div className="ring" style={{ '--p': syllabusPct + '%' }}>
                    <div className={'ring-avatar' + (bounce ? ' bounce' : '')} style={{ transform: 'rotate(' + ringAngle + 'deg)' }}>
                      <div className="ring-avatar-in" style={{ transform: 'translateY(-88px) rotate(' + (-ringAngle) + 'deg)' }}>
                        <Avatar gender={profile.gender} pose={ringTier} blink={blink} />
                      </div>
                    </div>
                    <div className="ring-in"><b>{syllabusPct}%</b><span>Overall syllabus</span></div>
                  </div>
                </button>
                <p className="prog-exp">Expected by now: 62% · <b className="ok">ahead +2%</b></p>
              </div>

              {/* right — subject-wise progress + summary capsules */}
              <div className="pg-col">
                <div className="prog-subjects">
                {SUBJECTS.map(s2 => (
                <div key={s2.n} className={'prow' + (openRow === s2.n ? ' open' : '')}>
                <button className="prow-main" onClick={() => setOpenRow(openRow === s2.n ? null : s2.n)} aria-expanded={openRow === s2.n}>
                <span className="pname">{s2.n}</span>
                <div className="pbar"><i style={{ width: s2.pct + '%', background: sc(s2.status) }} /></div>
                <b className="ppct">{s2.pct}%</b>
                <span className={'pstat ' + s2.status.toLowerCase().replace(/ /g, '-')}>{s2.status}</span>
                <ChevronDown size={14} className="prow-chev" />
                </button>
                {openRow === s2.n && (
                <div className="prow-more">
                <span className={'prow-note' + (s2.d >= 0 ? ' up' : ' down')}>
                {s2.d >= 0 ? '▲ +' + s2.d.toFixed(1) + '% vs last mock' : '▼ ' + s2.d.toFixed(1) + '% vs last mock'} · {s2.pct >= 75 ? 'keep the momentum' : (() => { const n = Math.ceil((75 - s2.pct) / 3); return n + ' quick fix' + (n > 1 ? 'es' : '') + ' to reach 75%' })()}
                </span>
                <div className="prow-actions">
                <button className="btn btn-primary-sm" onClick={() => onNavigate('studykit')}>Practice <BookOpen size={13} /></button>
                <button className="btn btn-outline-sm" onClick={() => onNavigate('analysis')}>Open Analysis</button>
                </div>
                </div>
                )}
                </div>
                ))}
                </div>

                <div className="pg-sum">
                  {(() => {
                    const by = st => SUBJECTS.filter(s2 => s2.status === st).length
                    const items = [
                      { k: 'on track', n: by('On track'), tone: 'ok' },
                      { k: 'needs attention', n: by('Needs attention'), tone: 'warn' },
                      { k: 'behind', n: by('Behind'), tone: 'bad' },
                    ].filter(i => i.n > 0)
                    return items.map(i => (
                      <span key={i.k} className={'pg-sum-chip ' + i.tone}><b>{i.n}</b> {i.k}</span>
                    ))
                  })()}
                </div>
              </div>
            {/* full section list keeps its expandable rows */}
            
            </div>

          </section>
          )}

          {/* ── FACE 2 · My Standing ── */}
          {panel === 1 && (
          <section
            className={'cuet-card pg-face' + (flipAnim ? ' pg-face-' + flipAnim : '')}
            onClick={e => { if (e.target.closest('button, input, .pg-seg, .pg-full')) return; flipTo(0) }}
            title="Tap the card to flip back to My Progress"
          >
            <div className="pg-head">
              <span className="pg-ico tone-amber"><Trophy size={17} /></span>
              <div className="pg-head-t"><b>My Standing</b><em>Ranked by contest &amp; daily-challenge points</em></div>
              <button className={'pg-seg' + (panel === 0 ? ' on' : '')} onClick={() => flipTo(0)} aria-pressed={panel === 0}><PieChart size={13} /> Progress</button>
              <button className={'pg-seg' + (panel === 1 ? ' on' : '')} onClick={() => flipTo(1)} aria-pressed={panel === 1}><Trophy size={13} /> Standing</button>
            </div>

            <div className="pg-2col pg-2col-standing">
              <div className="pg-col">
                <div className="pg-stat">
                  <span className="pg-stat-ico tone-green"><Trophy size={15} /></span>
                  <span className="pg-stat-t"><em>Your rank</em><b>#{lb.rank} <i>of {lb.of.toLocaleString('en-IN')}</i></b></span>
                </div>
                <div className="pg-stat">
                  <span className="pg-stat-ico tone-blue"><ArrowUpRight size={15} /></span>
                  <span className="pg-stat-t"><em>Percentile</em><b>{lb.pctile}%ile <i>current standing</i></b></span>
                </div>
                <div className="pg-stat">
                  <span className="pg-stat-ico tone-amber"><Zap size={15} /></span>
                  <span className="pg-stat-t"><em>Points earned</em><b>{lb.pts.toLocaleString('en-IN')} <i>pts</i></b></span>
                </div>
                <span className="pg-top-chip">Top {Math.max(1, Math.round((lb.rank / lb.of) * 100))}% of {lb.cohort}</span>
                <div className="pg-rank-bar">
                  <span className="pg-rank-lbl">Position in cohort</span>
                  <span className="pg-rank-track"><i style={{ width: Math.max(4, Math.round((1 - lb.rank / lb.of) * 100)) + '%' }} /></span>
                  <b className="pg-rank-val">{Math.max(1, Math.round((1 - lb.rank / lb.of) * 100))}% ahead</b>
                </div>
              </div>

              {/* right — proportional top-5 + your row */}
              <div className="pg-col">
                <div className="board-title">TOP 5 · {lb.cohort.toUpperCase()}</div>
                {top5.map((r, i) => (
                  <div className="pg-brow" key={r.name}>
                    <span className="br">{i + 1}</span>
                    <span className="bname">{r.name}</span>
                    <span className="bbar"><i style={{ width: pctOfLeader(r.pts) + '%' }} /></span>
                    <b className="bpts">{r.pts.toLocaleString('en-IN')}</b>
                  </div>
                ))}
                <div className="pg-div" />
                <div className="pg-brow me">
                  <span className="br">#{lb.rank}</span>
                  <span className="bname">{profile.name} (you)</span>
                  <span className="bbar"><i style={{ width: pctOfLeader(lb.pts) + '%' }} /></span>
                  <b className="bpts">{lb.pts.toLocaleString('en-IN')}</b>
                </div>

  
              </div>
            </div>

            <button className="pg-full" onClick={() => setShowStanding(true)}>
              View full leaderboard <ArrowRight size={13} />
            </button>
          </section>
          )}
        </div>

      </div>

      {/* 5. Practice & resources box */}
      <DashboardTiles onNavigate={onNavigate} />

      {/* Your recent activity */}
      <button type="button" className="dash-activity" onClick={() => setShowActivity(true)}>
        <span className="dash-activity-ico"><History size={16} /></span>
        <span className="dash-activity-t"><b>Your recent activity</b><em>Mocks, flashcards, streaks & more</em></span>
        <ArrowRight size={16} className="dash-activity-arrow" />
      </button>

      {/* Badges — moved up from the tiles into the hero as a small control */}
      <Modal open={showBadges} onClose={() => setShowBadges(false)} title="Your badges">
        <BadgesTile />
      </Modal>
      <Modal open={showActivity} onClose={() => setShowActivity(false)} title="Your recent activity">
        <ActivityTile />
      </Modal>

      {/* Manifestation modal */}
      <Modal open={showManifest} onClose={() => setShowManifest(false)}>
        <div className="m-flow"><div className="m-side"><span className="m-lbl">FROM</span><b>You</b></div><ArrowRight size={18} /><div className="m-side right"><span className="m-lbl to">TO</span><b>{collegeShort}</b></div></div>
        <div className="m-photo"><img src="/images/target-college.jpg" alt={'Target college — ' + collegeShort} /></div>
        <div className="m-src"><b>{college}</b><span>Dream college · set in Profile</span></div>
        <div className="m-cols">
          <div><span className="m-label">DID YOU KNOW</span><p>One of DU's oldest commerce colleges — routinely posts the highest CUET cutoffs for B.Com (Hons) in the country.</p></div>
          <div><span className="m-label">IN-FLIGHT QUOTE</span><p><Quote size={12} /> "Your Class 12 board score is one input. Your consistency is the bigger one."</p></div>
          <div><span className="m-label">TARGET SCORE</span><p>B.Com (Hons) · last year, Round 1<br /><b className="m-score">{profile.targetScore}/1000</b></p>
            <button className="btn btn-outline-sm" onClick={() => { setShowManifest(false); onNavigate('explorer') }}>Explore colleges <ArrowRight size={13} /></button></div>
        </div>
      </Modal>

      {/* Full leaderboard — complete ranked list for the selected cohort */}
      <Modal open={showStanding} onClose={() => setShowStanding(false)} title="Full leaderboard">
        <p className="ov-sub">{lb.cohort} · {lb.of.toLocaleString('en-IN')} students · your rank <b>#{lb.rank}</b></p>
        <div className="lb-list">
          <div className="lb-head">
            <span>#</span><span>Student</span><span>Progress to #1</span><span>Points</span>
          </div>
          {sortedRows.map((r, i) => {
            const rank = r.me ? lb.rank : i + 1
            return (
              <div className={'lb-row' + (r.me ? ' me' : '')} key={r.name + rank}>
                <span className="lb-rank">{rank}</span>
                <span className="lb-name">{r.me ? profile.name : r.name}{r.me ? ' (you)' : ''}</span>
                <span className="lb-bar"><i style={{ width: pctOfLeader(r.pts) + '%' }} /></span>
                <b className="lb-pts">{r.pts.toLocaleString('en-IN')}</b>
              </div>
            )
          })}
        </div>
        <p className="lb-foot">Showing all {sortedRows.length} students you can see · {(lb.of - sortedRows.length).toLocaleString('en-IN')} more below you in this cohort</p>
      </Modal>
      <Modal open={showRc} onClose={() => setShowRc(false)} title={rcTitle} wide>
        {rcPassage && (
          <div className="rc-read">
            <p className="rc-passage">{rcPassage.passage}</p>
            <div className="rc-questions">
              {(rcPassage.questions || []).map((q, i) => <RcQuestion key={i} q={q} n={i + 1} />)}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
