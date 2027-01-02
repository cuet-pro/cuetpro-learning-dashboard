/* ── Analysis ────────────────────────────────────────────────────────────
   Every number on this page comes from the signed-in student's own attempts
   (mock_attempts + question_attempts). No sample data, no synthetic papers.

   States: loading → error (retry) → empty ("take your first mock") → ready.
   A missing table (migrations 0006–0009 not applied) counts as "no data", not
   as a failure; only real request errors reach the error state.
*/
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Home, Target, FileQuestion, BookOpen, Info, RefreshCw, ChevronRight,
  ArrowLeft, CheckCircle2, AlertTriangle, Clock, MinusCircle, WifiOff, GraduationCap,
  Trophy, Gauge, Zap, Grid3x3, TrendingUp, Play,
} from 'lucide-react'
import { useProfile } from '../lib/profile'
import { useAuth } from '../lib/auth'
import {
  loadAnalysis, loadPaper, recordMistakeReview, summarize, topicStats,
  focusBuckets, mistakeBook, practiceHref, loadFocusQuestions, MIN_TOPIC_ATTEMPTS, CLEAR_STREAK,
} from '../lib/analysisQueries'
import { startExam } from '../lib/examSession'
import { PQ_LETTERS } from '../lib/examEngine'
import { flushAttemptQueue, queueSize } from '../lib/attemptSync'
import PyqReview from './PyqReview'
import frequency from '../data/pyqTopicFrequency.json'
import courseRequirements from '../explorer/data/course_requirements.json'
import { offerings } from '../data/duData'
import QuestionText from '../components/QuestionText'
import {
  meritFor, cutoffFor, compareToCutoff, collegeOfferings, scoreableProgrammes,
  subjectMarksFrom, CATEGORY_KEYS, MARKS_PER_SUBJECT,
} from '../lib/duReach'
import {
  istDayKey, rankTopics, readPlanSnapshot, writePlanSnapshot, isPlanStale, PLAN_SIZE,
} from '../lib/todayPlan'
import './analysis.css'

/* The tab set from the original design — Overview, SWOT, Mock papers, Boost
   plan — with Focus mock added. Mistake book and DU reach are opened from
   Overview (they are views, not tabs), exactly like the old layout. */
const TABS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'focusmock', label: 'Focus mock', icon: Zap },
  { id: 'swot', label: 'SWOT', icon: Grid3x3 },
  { id: 'papers', label: 'Mock papers', icon: FileQuestion },
  { id: 'boost', label: 'Boost plan', icon: TrendingUp },
]
const SUBVIEWS = { mistakes: 'Mistake book', du: 'DU reach' }

const pct = v => (v == null ? '—' : Math.round(v) + '%')
const num = v => (v == null ? '—' : v.toLocaleString('en-IN'))
const scoreColor = v => (v == null ? 'var(--text-muted)' : v >= 150 ? 'var(--green-500)' : v >= 90 ? 'var(--warning-500)' : 'var(--red-500)')
const accColor = v => (v == null ? 'var(--text-muted)' : v >= 75 ? 'var(--green-500)' : v >= 50 ? 'var(--warning-500)' : 'var(--red-500)')
const fmtDate = iso => (iso ? new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—')

export default function Analysis({ onNavigate }) {
  const [profile] = useProfile()
  const [session] = useAuth()
  const uid = session?.user?.id || null

  const [state, setState] = useState({ phase: 'loading', data: null, error: null })
  const [subject, setSubject] = useState('all')
  const [tab, setTab] = useState('overview')

  const load = useCallback(async () => {
    if (!uid) { setState({ phase: 'signed-out', data: null, error: null }); return }
    setState(s => ({ ...s, phase: 'loading', error: null }))
    try {
      /* an attempt submitted offline (or before the attempt tables existed) is
         still queued on this device — push it first so the page is never behind */
      if (queueSize() > 0) await flushAttemptQueue().catch(() => {})
      const res = await loadAnalysis(uid)
      if (res.error) { setState({ phase: 'error', data: null, error: res.error }); return }
      setState({ phase: 'ready', data: res, error: null })
    } catch (e) {
      setState({ phase: 'error', data: null, error: e })
    }
  }, [uid])

  useEffect(() => { load() }, [load])

  const subjects = useMemo(() => (profile.subjects?.length ? profile.subjects : []), [profile.subjects])
  const scope = subject === 'all' ? null : subject

  const summary = useMemo(() => {
    if (state.phase !== 'ready') return null
    return summarize(state.data.attempts, state.data.questions, scope)
  }, [state, scope])

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Analysis</h1>
          <p>Your own mock data — subject by subject, question by question. Nothing is estimated.</p>
        </div>
        {state.phase === 'ready' && (
          <button className="btn btn-outline-sm" onClick={load}><RefreshCw size={13} /> Refresh</button>
        )}
      </header>

      <div className="subj-pills">
        <button className={'subj-pill' + (subject === 'all' ? ' on' : '')} onClick={() => setSubject('all')}>All subjects</button>
        {subjects.map(s => (
          <button key={s} className={'subj-pill' + (subject === s ? ' on' : '')} onClick={() => setSubject(s)}>{s}</button>
        ))}
      </div>

      {state.phase === 'loading' && <LoadingState />}
      {state.phase === 'signed-out' && <SignedOutState />}
      {state.phase === 'error' && <ErrorState error={state.error} onRetry={load} />}

      {state.phase === 'ready' && summary && summary.mocks === 0 && (
        <EmptyState onNavigate={onNavigate} subject={scope} onAll={() => setSubject('all')} />
      )}

      {state.phase === 'ready' && summary && summary.mocks > 0 && (
        <>
          <div className="an-tabs">
            {TABS.map(t => (
              <button key={t.id} className={(tab === t.id || (!TABS.some(x => x.id === tab) && t.id === 'overview')) ? 'on' : ''} onClick={() => setTab(t.id)}>
                <t.icon size={14} /> {t.label}
              </button>
            ))}
          </div>

          {SUBVIEWS[tab] && (
            <button className="an-backlink" onClick={() => setTab('overview')}>
              <ArrowLeft size={13} /> Back to Overview
            </button>
          )}

          {tab === 'overview' && (
            <OverviewTab
              data={state.data} profile={profile} scope={scope} summary={summary}
              uid={uid} onNavigate={onNavigate} onOpenTab={setTab}
            />
          )}
          {tab === 'focusmock' && (
            <FocusMockTab data={state.data} scope={scope} profile={profile} onNavigate={onNavigate} />
          )}
          {tab === 'swot' && <FocusTab data={state.data} scope={scope} />}
          {tab === 'papers' && <PapersTab data={state.data} scope={scope} />}
          {tab === 'boost' && (
            <BoostTab data={state.data} scope={scope} profile={profile} onNavigate={onNavigate} />
          )}
          {tab === 'mistakes' && <MistakesTab data={state.data} uid={uid} onReload={load} />}
          {tab === 'du' && <DuReachTab attempts={state.data.attempts} profile={profile} />}
        </>
      )}
    </div>
  )
}

/* ═══════════ states ═══════════ */

function LoadingState() {
  return (
    <section className="an-card an-state" aria-busy="true">
      <span className="an-state-ico"><RefreshCw size={18} className="an-spin" /></span>
      <b>Loading your attempts…</b>
      <p>Reading your submitted mocks and every question you answered.</p>
    </section>
  )
}

function SignedOutState() {
  return (
    <section className="an-card an-state">
      <span className="an-state-ico"><WifiOff size={18} /></span>
      <b>Sign in to see your analysis</b>
      <p>Analysis reads your own saved attempts. As a guest nothing is stored against an account, so there is nothing to show.</p>
      <a className="btn btn-primary-sm" href="/?ch=dashboard">Sign in</a>
    </section>
  )
}

function ErrorState({ error, onRetry }) {
  const msg = String(error?.message || 'Could not load your attempts.')
  return (
    <section className="an-card an-state is-error">
      <span className="an-state-ico"><AlertTriangle size={18} /></span>
      <b>We couldn&apos;t load your attempts</b>
      <p>{msg}</p>
      <button className="btn btn-primary-sm" onClick={onRetry}><RefreshCw size={13} /> Try again</button>
    </section>
  )
}

function EmptyState({ onNavigate, subject, onAll }) {
  /* a subject pill with no attempts of its own must not claim "your first mock"
     when the student has already written papers in another subject */
  if (subject) {
    const article = /^[aeiou]/i.test(subject) ? 'an' : 'a'
    return (
      <section className="an-card an-empty an-empty-lg">
        <span className="an-empty-ico"><FileQuestion size={20} /></span>
        <b>No {subject} paper attempted yet</b>
        <p>
          This filter only counts papers you have submitted in {subject}. Your other subjects
          already have data — switch back to all subjects, or attempt {article} {subject} paper to
          fill this one in.
        </p>
        <div className="an-empty-acts">
          <button className="btn btn-primary-sm" onClick={() => onNavigate && onNavigate('studykit')}>
            Take {article} {subject} mock
          </button>
          <button className="btn btn-outline-sm" onClick={onAll}>See all subjects</button>
        </div>
      </section>
    )
  }
  return (
    <section className="an-card an-empty an-empty-lg">
      <span className="an-empty-ico"><FileQuestion size={20} /></span>
      <b>Take your first mock</b>
      <p>
        Analysis fills up from your own submitted papers. Score, accuracy, attempt rate,
        weak topics and the mistake book all stay empty until there is a real attempt to read.
      </p>
      <div className="an-empty-acts">
        <button className="btn btn-primary-sm" onClick={() => onNavigate && onNavigate('studykit')}>Take your first mock</button>
      </div>
    </section>
  )
}

/* ═══════════ Today's plan ═══════════ */

function TodayPlan({ stats, mistakes, uid, subjects, onNavigate }) {
  const dayKey = useMemo(() => istDayKey(), [])
  const dayLabel = useMemo(() => new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short',
  }).format(new Date()), [])

  const ranked = useMemo(
    () => rankTopics({ stats, mistakes, frequency }),
    [stats, mistakes],
  )

  const [items, setItems] = useState(() => {
    const stored = readPlanSnapshot(uid, dayKey)
    return stored && !isPlanStale(stored, stats) ? stored : null
  })

  useEffect(() => {
    if (items) return                       // frozen for the rest of the IST day
    if (!ranked.ready) { setItems([]); return }
    setItems(ranked.items)
    writePlanSnapshot(uid, dayKey, ranked.items)
  }, [items, ranked, uid, dayKey])

  const noPaperData = subjects.filter(s => !frequency?.subjects?.[s])
  const plan = items || []

  return (
    <section className="an-card plan-card">
      <div className="an-card-head">
        <div>
          <h3 className="an-card-title">Today&apos;s plan</h3>
          <p className="an-card-sub">
            {dayLabel} · ranked from your own attempts and past-paper coverage · {PLAN_SIZE} topics
          </p>
        </div>
        {plan.length > 0 && <span className="plan-badge">{plan.length} to practise</span>}
      </div>

      {plan.length === 0 && (
        <div className="plan-empty">
          <b>Not enough data for a plan yet</b>
          <p>
            A topic needs {ranked.suggestion.minAttempts} attempted questions before it can be ranked.
            {ranked.suggestion.firstMock
              ? ' Take a mock and this fills in.'
              : ' These are closest:'}
          </p>
          {!ranked.suggestion.firstMock && (
            <div className="plan-suggest">
              {ranked.suggestion.rows.map(r => (
                <div className="plan-suggest-row" key={r.subject + r.topic}>
                  <span className="plan-suggest-main"><b>{r.topic}</b><span>{r.subject}</span></span>
                  <span className="plan-suggest-count">{r.attempted}/{ranked.suggestion.minAttempts}</span>
                  <a className="btn btn-outline-sm" href={practiceHref(r.subject, r.topic)}>Practise</a>
                </div>
              ))}
            </div>
          )}
          {ranked.suggestion.firstMock && (
            <button className="btn btn-primary-sm" onClick={() => onNavigate && onNavigate('studykit')}>Take your first mock</button>
          )}
        </div>
      )}

      {plan.map((it, i) => (
        <div className="plan-row" key={it.key}>
          <span className="plan-rank">{i + 1}</span>
          <div className="plan-main">
            <b>{it.topic}</b>
            <span className="plan-reason">{it.reason}</span>
          </div>
          <a className="btn btn-outline-sm plan-cta" href={practiceHref(it.subject, it.topic)}>Practice</a>
        </div>
      ))}

      <p className="plan-note">
        {plan.length > 0 && `Locked for today (IST) — it refreshes tomorrow. `}
        Ranked only on topics with {ranked.suggestion.minAttempts}+ attempted questions.
        {noPaperData.length > 0 && ` ${noPaperData.join(', ')}: coming soon (no past-paper data yet).`}
      </p>
    </section>
  )
}

/* ═══════════ Overview ═══════════ */

function OverviewTab({ data, profile, scope, summary, uid, onNavigate, onOpenTab }) {
  const { attempts, questions } = data
  const stats = useMemo(() => topicStats(questions, attempts), [questions, attempts])
  const buckets = useMemo(() => focusBuckets(stats), [stats])
  const mistakes = useMemo(() => mistakeBook(questions, attempts, data.reviews), [questions, attempts, data.reviews])

  /* one row per subject the student actually studies */
  const perSubject = useMemo(() => {
    const list = scope ? [scope] : (profile.subjects || [])
    return list
      .map(name => ({ name, s: summarize(attempts, questions, name) }))
      .filter(r => r.s.mocks > 0)
  }, [attempts, questions, profile.subjects, scope])

  return (
    <>
      <TodayPlan
        stats={stats} mistakes={mistakes} uid={uid} subjects={profile.subjects || []}
        onNavigate={onNavigate}
      />

      <section className="metric-strip">
        <Metric label="Latest score"
          tone={summary.latest == null ? 'score' : summary.latest >= 150 ? 'good' : summary.latest >= 90 ? 'warn' : 'low'}
          icon={<Trophy size={14} />}
          value={summary.latest == null ? '—' : `${summary.latest}`} unit={`/${summary.totalMarks}`}
          color={scoreColor(summary.latest)}
          sub={summary.mocks === 1 ? '1 full mock' : `${summary.mocks} full mocks`} />
        <Metric label="Accuracy" tone="acc" icon={<Target size={14} />}
          value={pct(summary.accuracy)} color={accColor(summary.accuracy)}
          sub={summary.totalQuestions ? `${summary.correct} right · ${summary.wrong} wrong` : 'no question data yet'} />
        <Metric label="Attempt rate" tone="rate" icon={<Gauge size={14} />}
          value={pct(summary.attemptRate)}
          color={summary.attemptRate == null ? undefined : summary.attemptRate >= 85 ? 'var(--green-500)' : summary.attemptRate >= 60 ? 'var(--warning-500)' : 'var(--red-500)'}
          sub={summary.totalQuestions ? `${summary.attempted} of ${summary.totalQuestions} answered` : 'no question data yet'} />
        <Metric label="Avg time / question" tone="time" icon={<Clock size={14} />}
          value={summary.avgTimePerQ == null ? '—' : `${summary.avgTimePerQ}s`} sub="across answered questions" />
      </section>

      <div className="an-grid">
        <section className="an-card">
          <div className="an-card-head">
            <div>
              <h3 className="an-card-title">Score trend</h3>
              <p className="an-card-sub">Last {summary.trend.length} full {summary.trend.length === 1 ? 'mock' : 'mocks'} · retries excluded</p>
            </div>
          </div>
          {summary.trend.length > 0
            ? <TrendMini scores={summary.trend} max={summary.totalMarks} />
            : <p className="muted-empty">No full mock submitted yet.</p>}
          <div className="an-stats">
            <div className="an-stat"><span className="an-stat-k">Best</span><b className="mono">{num(summary.best)}<i>/{summary.totalMarks}</i></b></div>
            <div className="an-stat"><span className="an-stat-k">Average</span><b className="mono">{num(summary.avg)}<i>/{summary.totalMarks}</i></b></div>
            <div className="an-stat"><span className="an-stat-k">Lost to negative marking</span><b className="mono" style={{ color: summary.marksLost ? 'var(--red-500)' : undefined }}>−{num(summary.marksLost)}</b></div>
            <div className="an-stat"><span className="an-stat-k">Mocks taken</span><b className="mono">{summary.mocks}</b></div>
          </div>
          {summary.mocks < 3 && (
            <p className="an-trend-note">
              <Info size={13} /> {summary.mocks === 1
                ? 'One full mock so far — the line shows where you stand, not a trend yet.'
                : 'Two full mocks so far — the third makes the trend worth reading.'}
            </p>
          )}
        </section>

        <section className="an-card">
          <div className="an-card-head">
            <div>
              <h3 className="an-card-title">Where you lose marks</h3>
              <p className="an-card-sub">Negative marking and time, from your own answers</p>
            </div>
          </div>
          <div className="an-loss">
            <div className="an-loss-row">
              <span className="an-loss-k"><MinusCircle size={14} /> Negative marking</span>
              <b className="mono" style={{ color: summary.marksLost ? 'var(--red-500)' : 'var(--text-muted)' }}>−{num(summary.marksLost)}</b>
              <span className="an-loss-sub">{summary.wrong} wrong {summary.wrong === 1 ? 'answer' : 'answers'} × −1</span>
            </div>
            <div className="an-loss-row">
              <span className="an-loss-k"><Clock size={14} /> Time per question</span>
              <b className="mono">{summary.avgTimePerQ == null ? '—' : summary.avgTimePerQ + 's'}</b>
              <span className="an-loss-sub">{summary.attempted} answered questions</span>
            </div>
          </div>
          <button className="an-view-more" onClick={() => onOpenTab('mistakes')}>
            Open mistake book ({mistakes.length}) <ChevronRight size={14} />
          </button>
        </section>
      </div>

      <section className="an-card">
        <div className="an-card-head">
          <div>
            <h3 className="an-card-title">By subject</h3>
            <p className="an-card-sub">From your profile subjects — only subjects you have attempted</p>
          </div>
          <div className="an-head-actions">
            <button className="an-view-more" onClick={() => onOpenTab('swot')}>SWOT <ChevronRight size={14} /></button>
            <button className="an-view-more" onClick={() => onOpenTab('du')}>DU reach <ChevronRight size={14} /></button>
          </div>
        </div>
        {perSubject.length === 0
          ? <p className="muted-empty">No subject has a submitted mock yet.</p>
          : perSubject.map(r => (
            <div className="subject-row static" key={r.name}>
              <span className="status-dot" style={{ background: accColor(r.s.accuracy) }} />
              <span className="subject-name">{r.name}</span>
              <span className="subject-subj">{r.s.mocks} {r.s.mocks === 1 ? 'mock' : 'mocks'}</span>
              <span className="subject-bar"><i style={{ width: (r.s.accuracy || 0) + '%', background: accColor(r.s.accuracy) }} /></span>
              <b className="subject-acc" style={{ color: scoreColor(r.s.latest) }}>{r.s.latest == null ? '—' : r.s.latest}<i>/{r.s.totalMarks}</i></b>
              <span className="subject-status">{pct(r.s.accuracy)} acc</span>
            </div>
          ))}
        <p className="an-trend-note">
          <Info size={13} /> Weak topics appear after {MIN_TOPIC_ATTEMPTS} attempted questions in that topic — {buckets.readyCount} topic{buckets.readyCount === 1 ? '' : 's'} qualify so far.
        </p>
      </section>
    </>
  )
}

const reducedMotion = () => {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch { return false }
}

/* count the number up on mount — the value itself is never rounded or invented,
   it just animates from 0 to the real figure */
function useCountUp(raw) {
  const [shown, setShown] = useState(raw)
  useEffect(() => {
    const text = String(raw)
    const m = text.match(/-?\d+(?:\.\d+)?/)
    if (!m || reducedMotion()) { setShown(raw); return }
    const target = Number(m[0])
    const decimals = m[0].includes('.') ? m[0].split('.')[1].length : 0
    const start = performance.now()
    const dur = 650
    let raf = 0
    const tick = t => {
      const p = Math.min(1, (t - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setShown(text.replace(m[0], (target * eased).toFixed(decimals)))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setShown(raw)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [raw])
  return shown
}

function Metric({ label, value, unit, sub, color, tone = 'neutral', icon }) {
  const shown = useCountUp(value)
  return (
    <div className={'metric-card tone-' + tone}>
      <span className="metric-top">
        {icon ? <span className="metric-ico">{icon}</span> : null}
        <span className="metric-label">{label}</span>
      </span>
      <b className="metric-value" style={color ? { color } : undefined}>{shown}{unit ? <i>{unit}</i> : null}</b>
      <span className="metric-sub">{sub}</span>
      <span className="metric-spark" aria-hidden="true" />
    </div>
  )
}

function TrendMini({ scores, max }) {
  const W = 560, H = 170, PADX = 40, PADT = 26, PADB = 26
  const lo = 0
  const hi = Math.max(...scores, max * 0.25) * 1.12
  const x = i => (scores.length === 1 ? W / 2 : PADX + (i / (scores.length - 1)) * (W - PADX * 2))
  const y = v => H - PADB - ((v - lo) / (hi - lo || 1)) * (H - PADT - PADB)
  const line = scores.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const area = `${line} L${x(scores.length - 1).toFixed(1)},${y(lo).toFixed(1)} L${x(0).toFixed(1)},${y(lo).toFixed(1)} Z`
  /* colour follows direction: rising = green, falling = amber, flat = primary */
  const delta = scores.length > 1 ? scores[scores.length - 1] - scores[0] : 0
  const tone = delta < 0 ? 'var(--warning-500)' : delta > 0 ? 'var(--green-500)' : 'var(--primary)'
  const gridVals = [hi, hi / 2, 0]
  const gid = 'trendFill' + scores.join('')
  return (
    <div className="trend-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} className="trend-svg" role="img" aria-label={`Scores: ${scores.join(', ')}`}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={tone} stopOpacity="0.28" />
            <stop offset="100%" stopColor={tone} stopOpacity="0" />
          </linearGradient>
        </defs>
        {gridVals.map((gv, i) => (
          <g key={i}>
            <line x1={PADX} x2={W - PADX} y1={y(gv)} y2={y(gv)}
              stroke="var(--border)" strokeDasharray={i === gridVals.length - 1 ? '0' : '3 5'} opacity={i === 0 ? 0.9 : 0.7} />
            <text x={PADX - 8} y={y(gv) + 3} textAnchor="end" fontSize="9" className="trend-axis">{Math.round(gv)}</text>
          </g>
        ))}
        <path d={area} fill={`url(#${gid})`} className="trend-area" />
        {scores.length > 1 && (
          <path d={line} fill="none" stroke={tone} strokeWidth="2.5" strokeLinecap="round"
            strokeLinejoin="round" className="trend-line" pathLength="1" />
        )}
        {scores.map((v, i) => (
          <g key={i} className="trend-pt" style={{ animationDelay: (0.35 + i * 0.12) + 's' }}>
            <circle cx={x(i)} cy={y(v)} r="7" fill={tone} opacity="0.16" />
            <circle cx={x(i)} cy={y(v)} r="4" fill={tone} stroke="var(--surface)" strokeWidth="1.5" />
            <text x={x(i)} y={y(v) - 12} textAnchor="middle" fontSize="10.5" fontWeight="800" className="trend-val">{v}</text>
            <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="9.5" className="trend-mock">M{i + 1}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

/* ═══════════ Strong / Fix now / Later ═══════════ */

function FocusTab({ data, scope }) {
  const stats = useMemo(() => topicStats(data.questions, data.attempts), [data])
  const buckets = useMemo(() => focusBuckets(stats), [stats])
  const filtered = r => !scope || r.subject === scope
  const strong = buckets.strong.filter(filtered)
  const fix = buckets.fix.filter(filtered)
  const later = buckets.later.filter(filtered)
  const pending = buckets.pending.filter(filtered)

  if (stats.filter(filtered).length === 0) {
    return (
      <section className="an-card an-state">
        <span className="an-state-ico"><Target size={18} /></span>
        <b>No topic data yet</b>
        <p>Topic accuracy comes from the questions you answered. Take a mock and this fills in.</p>
      </section>
    )
  }

  return (
    <>
      <div className="an-focus-grid">
        <FocusColumn
          tone="var(--green-500)" title="Strong" hint={`≥ 75% accuracy · ${MIN_TOPIC_ATTEMPTS}+ attempted`}
          rows={strong} empty="No topic is at 75% yet."
        />
        <FocusColumn
          tone="var(--red-500)" title="Fix now" hint={`< 50% accuracy · ${MIN_TOPIC_ATTEMPTS}+ attempted`}
          rows={fix} empty="Nothing below 50% with enough data."
        />
        <FocusColumn
          tone="var(--warning-500)" title="Later" hint={`50–74% accuracy · ${MIN_TOPIC_ATTEMPTS}+ attempted`}
          rows={later} empty="Nothing in the middle band yet."
        />
      </div>

      <section className="an-card">
        <div className="an-card-head">
          <div>
            <h3 className="an-card-title">Not enough data</h3>
            <p className="an-card-sub">A topic needs {MIN_TOPIC_ATTEMPTS} attempted questions before it can be classified</p>
          </div>
        </div>
        {pending.length === 0
          ? <p className="muted-empty">Every attempted topic has enough data.</p>
          : pending.map(r => (
            <div className="subject-row static" key={r.key}>
              <span className="status-dot" style={{ background: 'var(--border-strong)' }} />
              <span className="subject-name">{r.topic}</span>
              <span className="subject-subj">{r.subject}</span>
              <span className="subject-bar"><i style={{ width: (r.attempted / MIN_TOPIC_ATTEMPTS) * 100 + '%', background: 'var(--border-strong)' }} /></span>
              <b className="subject-acc" style={{ color: 'var(--text-muted)' }}>{r.attempted}/{MIN_TOPIC_ATTEMPTS}</b>
              <span className="subject-status">not enough data</span>
            </div>
          ))}
      </section>
    </>
  )
}

function FocusColumn({ tone, title, hint, rows, empty }) {
  return (
    <section className="an-card focus-col" style={{ borderTopColor: tone }}>
      <div className="an-card-head">
        <div>
          <h3 className="an-card-title" style={{ color: tone }}>{title} <span className="focus-count">{rows.length}</span></h3>
          <p className="an-card-sub">{hint}</p>
        </div>
      </div>
      {rows.length === 0
        ? <p className="muted-empty">{empty}</p>
        : rows.slice(0, 8).map(r => (
          <div className="focus-item" key={r.key}>
            <span className="status-dot" style={{ background: tone }} />
            <div className="focus-item-main">
              <b>{r.topic}</b>
              <span>{r.subject} · {r.correct}/{r.attempted} correct · {r.avgTime}s/q</span>
            </div>
            <b className="focus-acc" style={{ color: tone }}>{r.accuracy}%</b>
            <a className="btn btn-outline-sm" href={practiceHref(r.subject, r.topic)}>Practice</a>
          </div>
        ))}
    </section>
  )
}

/* ═══════════ Focus mock — a short paper from the weak topics ═══════════ */

const FOCUS_SIZE = 20
const FOCUS_MINUTES = 20

function FocusMockTab({ data, scope, profile, onNavigate }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [note, setNote] = useState(null)

  const stats = useMemo(() => topicStats(data.questions, data.attempts), [data])

  /* eligible = enough attempted questions to trust the number; weak = below 75% */
  const inScope = r => !scope || r.subject === scope
  const weak = useMemo(
    () => stats.filter(s => inScope(s) && s.attempted >= MIN_TOPIC_ATTEMPTS && s.accuracy < 75)
      .sort((a, b) => a.accuracy - b.accuracy || b.wrong - a.wrong),
    [stats, scope],
  )
  const pending = useMemo(
    () => stats.filter(s => inScope(s) && s.attempted < MIN_TOPIC_ATTEMPTS)
      .sort((a, b) => b.attempted - a.attempted),
    [stats, scope],
  )

  const subject = weak[0]?.subject || scope || (profile.subjects || [])[0] || ''

  const build = async () => {
    if (busy || !weak.length) return
    setBusy(true); setError(null); setNote(null)
    const topics = weak.filter(w => w.subject === subject).map(w => w.topic)
    const { questions, error: err, pool } = await loadFocusQuestions(subject, topics, FOCUS_SIZE)
    if (err) { setBusy(false); setError(err.message || 'Could not load the question bank.'); return }
    if (!questions.length) {
      setBusy(false)
      setNote(`No questions from ${subject} papers are tagged with ${topics.slice(0, 3).join(', ')}${topics.length > 3 ? '…' : ''} yet — take another ${subject} mock to add more.`)
      return
    }
    const paper = {
      id: 'focus-' + Date.now().toString(36),
      name: `Focus mock · ${subject}`,
      year: 'Focus', date: null, shift: null,
      duration_min: FOCUS_MINUTES, correct_marks: 5, negative_marks: -1, flat: true,
      subject,
      questions: questions.map((q, i) => ({
        num: i + 1,
        section: q.section || subject,
        question: q.question,
        options: q.options || [],
        answer_index: typeof q.answer_index === 'number' ? q.answer_index : PQ_LETTERS.indexOf(q.answer),
        ...(q.passage ? { passage: typeof q.passage === 'object' ? [q.passage.title, q.passage.text].filter(Boolean).join('\n') : q.passage } : {}),
        ...(q.figure ? { figure: q.figure } : {}),
        ...(q.topic ? { topic: q.topic } : {}),
        ...(q.difficulty ? { difficulty: q.difficulty } : {}),
        ...(q.explanation ? { explanation: q.explanation } : {}),
      })),
    }
    setBusy(false)
    if (pool > FOCUS_SIZE) setNote(`Picked ${FOCUS_SIZE} of ${pool} questions from your weak topics.`)
    startExam({ paper })
  }

  if (!weak.length) {
    return (
      <section className="an-card">
        <div className="an-card-head">
          <div>
            <h3 className="an-card-title">Focus mock</h3>
            <p className="an-card-sub">A short paper from the topics you are losing marks on</p>
          </div>
        </div>
        <p className="muted-empty">
          Nothing is weak enough to drill yet. A topic needs {MIN_TOPIC_ATTEMPTS} attempted questions before it counts.
        </p>
        {pending.length > 0 && (
          <div className="an-stats">
            {pending.slice(0, 4).map(r => (
              <div className="an-stat" key={r.key}>
                <span className="an-stat-k">{r.topic}</span>
                <b className="mono">{r.attempted}<i>/{MIN_TOPIC_ATTEMPTS}</i></b>
              </div>
            ))}
          </div>
        )}
        <button className="btn btn-primary-sm" onClick={() => onNavigate && onNavigate('studykit')}>
          Take a mock to unlock it
        </button>
      </section>
    )
  }

  return (
    <section className="an-card">
      <div className="an-card-head">
        <div>
          <h3 className="an-card-title">Focus mock</h3>
          <p className="an-card-sub">
            {FOCUS_SIZE} questions · {FOCUS_MINUTES} min · only from your weak topics in {subject}
          </p>
        </div>
      </div>

      <div className="focus-weak-list">
        {weak.filter(w => w.subject === subject).slice(0, 6).map(r => (
          <div className="focus-item" key={r.key}>
            <span className="status-dot" style={{ background: r.accuracy < 50 ? 'var(--red-500)' : 'var(--warning-500)' }} />
            <div className="focus-item-main">
              <b>{r.topic}</b>
              <span>{r.correct}/{r.attempted} correct · {r.wrong} wrong</span>
            </div>
            <b className="focus-acc" style={{ color: r.accuracy < 50 ? 'var(--red-500)' : 'var(--warning-500)' }}>{r.accuracy}%</b>
          </div>
        ))}
      </div>

      {error && <p className="an-trend-note" style={{ color: 'var(--red-500)' }}><AlertTriangle size={13} /> {error}</p>}
      {note && <p className="an-trend-note"><Info size={13} /> {note}</p>}

      <button className="btn btn-primary-sm" onClick={build} disabled={busy}>
        <Play size={13} /> {busy ? 'Building your focus mock…' : `Generate focus mock (${FOCUS_SIZE} questions)`}
      </button>
    </section>
  )
}

/* ═══════════ Boost plan — every eligible topic, ranked ═══════════ */

function BoostTab({ data, scope, profile, onNavigate }) {
  const stats = useMemo(() => topicStats(data.questions, data.attempts), [data])
  const mistakes = useMemo(() => mistakeBook(data.questions, data.attempts, data.reviews), [data])
  const ranked = useMemo(() => {
    const scoped = scope ? stats.filter(s => s.subject === scope) : stats
    return rankTopics({ stats: scoped, mistakes, frequency, size: 60 })
  }, [stats, mistakes, scope])

  if (!ranked.ready) {
    return (
      <section className="an-card">
        <div className="an-card-head">
          <div>
            <h3 className="an-card-title">Boost plan</h3>
            <p className="an-card-sub">Ranked from your own accuracy and past-paper coverage</p>
          </div>
        </div>
        <p className="muted-empty">
          No topic qualifies yet — each one needs {MIN_TOPIC_ATTEMPTS} attempted questions and at least one past paper in its subject.
        </p>
        <div className="an-stats">
          {ranked.suggestion.rows.map(r => (
            <div className="an-stat" key={r.subject + r.topic}>
              <span className="an-stat-k">{r.topic}</span>
              <b className="mono">{r.attempted}<i>/{MIN_TOPIC_ATTEMPTS}</i></b>
            </div>
          ))}
        </div>
        <button className="btn btn-primary-sm" onClick={() => onNavigate && onNavigate('studykit')}>
          Take a mock to fill this in
        </button>
      </section>
    )
  }

  return (
    <section className="an-card">
      <div className="an-card-head">
        <div>
          <h3 className="an-card-title">Boost plan</h3>
          <p className="an-card-sub">
            {ranked.eligibleCount} eligible {ranked.eligibleCount === 1 ? 'topic' : 'topics'} · ranked by marks at stake per paper
          </p>
        </div>
      </div>
      <div className="boost-list">
        {ranked.items.map((it, i) => (
          <div className="plan-row" key={it.key}>
            <span className="plan-rank">{i + 1}</span>
            <div className="plan-main">
              <b>{it.topic}</b>
              <span>{it.reason}</span>
            </div>
            <span className="plan-acc" style={{ color: accColor(it.accuracy) }}>{it.accuracy}%</span>
            <a className="btn btn-outline-sm plan-cta" href={practiceHref(it.subject, it.topic)}>Practice</a>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ═══════════ Mock papers → PyqReview ═══════════ */

function PapersTab({ data, scope }) {
  const [open, setOpen] = useState(null)          // attempt being reviewed
  const [paper, setPaper] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const rows = data.attempts.filter(a => !scope || a.subject === scope).slice().reverse()

  const openAttempt = async (attempt) => {
    setOpen(attempt); setLoading(true); setError(null); setPaper(null)
    const { data: p, error: err } = await loadPaper(attempt.paper_id)
    setLoading(false)
    if (err) { setError(err); return }
    if (!p) { setError({ message: 'This paper is no longer available.' }); return }
    setPaper(p)
  }

  if (open) {
    const perQTime = {}
    data.questions.filter(q => q.attempt_id === open.id).forEach(q => { perQTime[q.question_num] = q.time_taken_seconds })
    const answers = open.answers || {}
    const back = () => { setOpen(null); setPaper(null); setError(null) }

    if (loading) return <section className="an-card an-state" aria-busy="true"><span className="an-state-ico"><RefreshCw size={18} className="an-spin" /></span><b>Loading the paper…</b></section>
    if (error) return <section className="an-card an-state is-error"><span className="an-state-ico"><AlertTriangle size={18} /></span><b>Could not open this paper</b><p>{String(error.message || '')}</p><button className="btn btn-outline-sm" onClick={back}><ArrowLeft size={13} /> All papers</button></section>
    if (!paper) return null

    return (
      <PyqReview
        paper={paper}
        answers={answers}
        perQTime={perQTime}
        summary={{ ...(open.summary || {}), timeTaken: open.duration_seconds }}
        scheme={{ correct: 5, wrong: -1 }}
        onBack={back}
      />
    )
  }

  return (
    <section className="an-card">
      <div className="an-card-head">
        <div>
          <h3 className="an-card-title">Mock papers</h3>
          <p className="an-card-sub">Open any submitted paper to go question by question — filters, solutions and your own answers</p>
        </div>
      </div>
      {rows.length === 0 && <p className="muted-empty">No submitted paper in this scope yet.</p>}
      {rows.map(a => {
        const s = summarize([a], data.questions, null)
        const retry = a.attempt_type === 'retry'
        return (
          <button className="paper-row" key={a.id} onClick={() => openAttempt(a)}>
            <span className="paper-row-main">
              <b>{a.paper_name || a.paper_id}</b>
              <span>{a.subject || '—'} · {fmtDate(a.submitted_at)} · {s.attempted}/{s.totalQuestions} answered · {pct(s.accuracy)} accuracy</span>
            </span>
            <span className={'paper-chip' + (retry ? ' retry' : '')}>{retry ? 'Retry' : 'Full'}</span>
            <b className="paper-score" style={{ color: scoreColor(s.latest) }}>{s.latest == null ? '—' : s.latest}<i>/{s.totalMarks}</i></b>
            <span className="paper-go"><ChevronRight size={15} /></span>
          </button>
        )
      })}
    </section>
  )
}

/* ═══════════ Mistake book + retry ═══════════ */

function MistakesTab({ data, uid, onReload }) {
  const [rows, setRows] = useState(() => mistakeBook(data.questions, data.attempts, data.reviews))
  const [query, setQuery] = useState('')
  const [subjectFilter, setSubjectFilter] = useState('all')
  const [limit, setLimit] = useState(20)
  const [active, setActive] = useState(null)     // mistake being retried
  const [paper, setPaper] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [picked, setPicked] = useState(null)
  const [result, setResult] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => { setRows(mistakeBook(data.questions, data.attempts, data.reviews)) }, [data])

  const startRetry = async (row) => {
    setActive(row); setPicked(null); setResult(null); setError(null); setPaper(null); setLoading(true)
    const { data: p, error: err } = await loadPaper(row.paperId)
    setLoading(false)
    if (err) { setError(err); return }
    if (!p) { setError({ message: 'This paper is no longer available.' }); return }
    setPaper(p)
  }

  const close = () => { setActive(null); setPaper(null); setPicked(null); setResult(null); setError(null) }

  const question = useMemo(() => {
    if (!paper || !active) return null
    return (paper.questions || []).find(q => Number(q.num) === Number(active.num)) || null
  }, [paper, active])

  const submit = async () => {
    if (picked == null || !question) return
    const correct = Number(picked) === Number(question.answer_index)
    setSaving(true)
    try {
      const res = await recordMistakeReview(uid, active.paperId, active.num, correct)
      setResult({ correct, ...res })
      if (res.resolved) setRows(list => list.filter(r => r.key !== active.key))
    } catch (e) {
      setError(e)
    } finally {
      setSaving(false)
    }
  }

  /* client-side filter + paging: a student with 300 open mistakes gets 20 rows
     rendered, not 300 */
  const subjects = useMemo(
    () => [...new Set(rows.map(r => r.subject).filter(Boolean))].sort(),
    [rows],
  )
  const q = query.trim().toLowerCase()
  const filtered = useMemo(() => rows.filter(r => {
    if (subjectFilter !== 'all' && r.subject !== subjectFilter) return false
    if (!q) return true
    return `q${r.num} ${r.num} ${r.topic || ''} ${r.subject || ''}`.toLowerCase().includes(q)
  }), [rows, subjectFilter, q])

  return (
    <>
      <section className="an-card">
        <div className="an-card-head">
          <div>
            <h3 className="an-card-title">Mistake book</h3>
            <p className="an-card-sub">Every question you got wrong · clears after {CLEAR_STREAK} correct retries in a row</p>
          </div>
          <button className="an-view-more" onClick={onReload}><RefreshCw size={13} /> Refresh</button>
        </div>

        {rows.length === 0 && (
          <p className="muted-empty">
            {data.questions.some(q => q.is_correct === false)
              ? 'Every mistake has been cleared. Nice.'
              : 'No wrong answers recorded yet.'}
          </p>
        )}

        {rows.length > 0 && (
          <div className="mb-tools">
            <input
              className="mb-search" type="search" value={query} placeholder="Search topic, subject or Q number…"
              onChange={e => { setQuery(e.target.value); setLimit(20) }}
              aria-label="Search the mistake book"
            />
            {subjects.length > 1 && (
              <div className="mb-subj">
                {['all', ...subjects].map(s => (
                  <button key={s} className={'mb-chip' + (subjectFilter === s ? ' on' : '')}
                    onClick={() => { setSubjectFilter(s); setLimit(20) }}>
                    {s === 'all' ? 'All' : s}
                  </button>
                ))}
              </div>
            )}
            <span className="mb-count">{filtered.length} open{filtered.length !== rows.length ? ` of ${rows.length}` : ''}</span>
          </div>
        )}

        {rows.length > 0 && filtered.length === 0 && (
          <p className="muted-empty">Nothing matches “{query}”.</p>
        )}

        {filtered.slice(0, limit).map(r => (
          <div className="mistake-row" key={r.key}>
            <span className="status-dot" style={{ background: 'var(--red-500)' }} />
            <div className="mistake-info">
              <b>Q{r.num}{r.topic ? ' · ' + r.topic : ''}</b>
              <span>{r.subject || '—'} · wrong {r.wrongCount}× · streak {r.streak}/{CLEAR_STREAK}</span>
            </div>
            <button className="btn btn-outline-sm" onClick={() => startRetry(r)}>Retry</button>
          </div>
        ))}

        {filtered.length > limit && (
          <button className="btn btn-outline-sm mb-more" onClick={() => setLimit(l => l + 20)}>
            Show {Math.min(20, filtered.length - limit)} more · {filtered.length - limit} left
          </button>
        )}
      </section>

      {active && (
        <section className="an-card retry-card">
          <div className="an-card-head">
            <div>
              <h3 className="an-card-title">Retry Q{active.num}</h3>
              <p className="an-card-sub">{paper?.name || active.paperId} · streak {active.streak}/{CLEAR_STREAK}</p>
            </div>
            <button className="an-view-more" onClick={close}><ArrowLeft size={13} /> Close</button>
          </div>

          {loading && <p className="muted-empty">Loading the question…</p>}
          {error && <p className="muted-empty">Could not load this question: {String(error.message || '')}</p>}

          {question && !result && (
            <>
              {question.passage?.text && <p className="retry-passage">{question.passage.text}</p>}
              <QuestionText text={question.question} tables={question.tables} images={question.images} className="retry-q" />
              <div className="retry-opts">
                {(question.options || []).map((opt, i) => (
                  <button
                    key={i}
                    className={'retry-opt' + (picked === i ? ' on' : '')}
                    onClick={() => setPicked(i)}
                    disabled={saving}
                  >
                    <span className="retry-opt-k">{String.fromCharCode(65 + i)}</span>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
              <button className="btn btn-primary-sm" onClick={submit} disabled={picked == null || saving}>
                {saving ? 'Saving…' : 'Check answer'}
              </button>
            </>
          )}

          {result && (
            <div className={'retry-result ' + (result.correct ? 'ok' : 'bad')}>
              <b>{result.correct ? 'Correct' : 'Wrong'}</b>
              <p>
                Correct answer: <b>{String.fromCharCode(65 + Number(question?.answer_index ?? 0))}</b>
                {question?.explanation ? ' — ' + question.explanation : ''}
              </p>
              <p className="retry-streak">
                {result.resolved
                  ? 'Cleared — this question leaves the mistake book.'
                  : `Streak ${result.streak}/${CLEAR_STREAK}${result.correct ? ' — one more correct answer clears it.' : ' — the streak reset.'}`}
              </p>
              <div className="retry-acts">
                <button className="btn btn-outline-sm" onClick={close}>Back to the book</button>
                <a className="btn btn-outline-sm" href={practiceHref(active.subject, active.topic)}>Practice {active.topic || 'this topic'}</a>
              </div>
            </div>
          )}
        </section>
      )}
    </>
  )
}

/* ═══════════ DU reach — my mocks vs last year's cutoff ═══════════ */

const DU_KEY = 'cp_du_reach'

function readDuChoice() {
  try { return JSON.parse(localStorage.getItem(DU_KEY) || '{}') } catch { return {} }
}
function writeDuChoice(v) {
  try { localStorage.setItem(DU_KEY, JSON.stringify(v)) } catch { /* storage blocked */ }
}

function DuReachTab({ attempts, profile }) {
  const [choice, setChoice] = useState(readDuChoice)
  const save = patch => setChoice(prev => {
    const next = { ...prev, ...patch }
    writeDuChoice(next)
    return next
  })

  const marks = useMemo(() => subjectMarksFrom(attempts), [attempts])
  const rows = useMemo(() => collegeOfferings(offerings, profile.dreamCollege), [profile.dreamCollege])
  const programmes = useMemo(() => scoreableProgrammes(rows, courseRequirements), [rows])

  const offering = programmes.find(p => p.programId === choice.programId) || null
  const merit = useMemo(
    () => (offering ? meritFor({ programName: offering.programName, marks, courseRequirements }) : null),
    [offering, marks],
  )
  const cut = useMemo(
    () => (offering ? cutoffFor(offering, choice.category, choice.gender || profile.gender) : null),
    [offering, choice.category, choice.gender, profile.gender],
  )
  const cmp = useMemo(
    () => (merit ? compareToCutoff({ merit: merit.merit, max: merit.max, cutoff: cut?.best }) : null),
    [merit, cut],
  )

  if (!profile.dreamCollege) {
    return (
      <section className="an-card an-state">
        <span className="an-state-ico"><GraduationCap size={18} /></span>
        <b>Set a dream college first</b>
        <p>DU reach compares your mocks with the cutoff of your chosen college and programme. Add a dream college in Profile and come back.</p>
        <a className="btn btn-outline-sm" href="/?ch=profile">Open Profile</a>
      </section>
    )
  }

  if (rows.length === 0) {
    return (
      <section className="an-card an-state">
        <span className="an-state-ico"><GraduationCap size={18} /></span>
        <b>We couldn&apos;t match “{profile.dreamCollege}” to a DU college</b>
        <p>Nothing is guessed here — pick the college from the DU Explorer and set it as your dream college.</p>
        <a className="btn btn-outline-sm" href="/?ch=explorer">Open DU Explorer</a>
      </section>
    )
  }

  return (
    <section className="an-card">
      <div className="an-card-head">
        <div>
          <h3 className="an-card-title">DU reach</h3>
          <p className="an-card-sub">
            {rows[0].collegeName || rows[0].college} · your mocks vs the published CSAS 2026 cutoff
          </p>
        </div>
      </div>

      <div className="du-controls">
        <label className="du-field">
          <span>Programme</span>
          <select className="du-select" value={choice.programId || ''} onChange={e => save({ programId: e.target.value })}>
            <option value="">Choose a programme…</option>
            {programmes.map(p => <option key={p.programId} value={p.programId}>{p.programName}</option>)}
          </select>
        </label>

        <label className="du-field">
          <span>Category</span>
          <select className="du-select" value={choice.category || ''} onChange={e => save({ category: e.target.value })}>
            <option value="">Choose your category…</option>
            {CATEGORY_KEYS.map(c => <option key={c} value={c}>{c === 'ORPHAN' ? 'Orphan' : c}</option>)}
          </select>
        </label>

        {choice.category === 'ORPHAN' && (
          <label className="du-field">
            <span>Gender (orphan quota)</span>
            <select className="du-select" value={choice.gender || (profile.gender === 'male' || profile.gender === 'female' ? profile.gender : '')} onChange={e => save({ gender: e.target.value })}>
              <option value="">Choose…</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
          </label>
        )}
      </div>

      {programmes.length === 0 && (
        <p className="muted-empty">No programme at this college has both an eligibility rule and a cutoff in our data.</p>
      )}

      {!choice.programId && programmes.length > 0 && (
        <p className="muted-empty">Choose a programme to see where your mocks stand.</p>
      )}

      {offering && !choice.category && (
        <p className="muted-empty">Choose your category — cutoffs differ by category and we never assume UR.</p>
      )}

      {offering && merit && !merit.hasRule && (
        <p className="muted-empty">No eligibility rule in our data for {offering.programName}, so no merit score is shown.</p>
      )}

      {offering && merit?.hasRule && !merit.eligible && (
        <div className="du-missing">
          <b>You need a full mock in {merit.missing.join(' and ')}</b>
          <p>
            {offering.programName} requires {merit.missing.join(' and ')}. Without a full mock there,
            the merit score cannot be built — so no comparison is shown.
          </p>
          <a className="btn btn-outline-sm" href="/?ch=studykit">Take that mock</a>
        </div>
      )}

      {offering && merit?.eligible && choice.category && (
        <div className="du-result">
          <div className="du-merit">
            <span className="du-merit-label">Your merit (latest full mocks)</span>
            <b className="du-merit-value">{merit.merit}<i>/{merit.max}</i></b>
            <span className="du-merit-sub">
              {merit.countedLabels.map((label, i) => `${label} ${merit.subjectScores[merit.counted[i]]}`).join(' + ')}
            </span>
          </div>

          <div className="du-cut">
            <span className="du-merit-label">{cut?.key || '—'} cutoff · CSAS 2026</span>
            <b className="du-merit-value">{cut?.best == null ? '—' : cut.best.toFixed(2)}</b>
            <span className="du-merit-sub">
              {cut?.best == null
                ? 'no cutoff published for this category'
                : `best of rounds 1–3 (round ${cut.bestRound})${cut.round1 != null ? ` · round 1 ${cut.round1.toFixed(2)}` : ''}`}
            </span>
          </div>

          <div className={'du-gap ' + (cmp?.comparable ? (cmp.gap >= 0 ? 'up' : 'down') : '')}>
            <span className="du-merit-label">Gap</span>
            <b className="du-merit-value">
              {cmp?.comparable ? (cmp.gap >= 0 ? '+' : '') + cmp.gap.toFixed(1) : '—'}
            </b>
            <span className="du-merit-sub">
              {!cmp ? '' : cmp.comparable
                ? (cmp.gap >= 0 ? 'above the published cutoff' : 'below the published cutoff')
                : cmp.why === 'scale'
                  ? 'cutoff is on a different scale than this merit — not compared'
                  : cmp.why === 'no-cutoff' ? 'no cutoff for this category' : ''}
            </span>
          </div>
        </div>
      )}

      <p className="du-note">
        Estimate from your CUET Pro mocks against the CSAS 2026 cutoff (source: admission.uod.ac.in/2026).
        Your merit uses the latest full mock per subject and only the subjects this programme counts
        (max {MARKS_PER_SUBJECT} per subject). Cutoffs move every year — this is not an admission prediction.
      </p>
    </section>
  )
}
