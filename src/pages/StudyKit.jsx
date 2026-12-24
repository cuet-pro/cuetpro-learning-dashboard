import { useEffect, useMemo, useRef, useState } from 'react'
import { NotebookText, Layers, Timer, FileQuestion, Archive, ArrowLeft, ArrowRight, PlayCircle, Video, Sigma, Zap, ChevronRight, ChevronDown, Search, GraduationCap, Highlighter, FlaskConical, Settings, Shuffle, Sun, Moon, Lightbulb, AlertTriangle, RotateCcw, Clock, XCircle, Trophy, CheckCircle2 } from 'lucide-react'
import { useProfile, STREAMS } from '../lib/profile'
import { notesDeepLink, readNotesProgress, writeNotesProgress, lastReadSubject } from '../lib/notesProgress'
import { takeStudyKitTool } from '../lib/studyKitRoute'
import { useGuestGate } from '../lib/guestGate'
import { useToast } from '../components/shell/Shell'
import { useFeatureFlags, gateOf } from '../lib/featureFlags'
import { openComingSoon } from '../lib/comingSoon'
import { ComingSoonBadge, AdminFlagChip } from '../components/FeatureGate'
import { fetchFlashcards, fetchFlashcardTopics, fetchCheatSheets, fetchCheatSheet, fetchMocks, fetchMock, fetchQuiz, fetchDailyQuiz, fetchPyqPapers, fetchPyqPaper, fetchDailyQuizDays, fetchDailyQuizQuestions } from '../lib/content'
import { startExam } from '../lib/examSession'
import HistoryNotes from '../components/history/HistoryNotes'
import HistoryCheatSheets from '../components/history/HistoryCheatSheets'
import PolSciNotes from '../components/polsci/PolSciNotes'
import EconNotes from '../components/econ/EconNotes'
import EconCheatSheets from '../components/econ/EconCheatSheets'
import PolSciCheatSheets from '../components/polsci/PolSciCheatSheets'
import { readPolsciProgress } from '../lib/polsciNotes'
import { readHistoryProgress } from '../lib/historyNotes'
import { loadPyqAttempts, fmtClock, markingScheme, PQ_LETTERS } from '../lib/examEngine'
import { useResult, clearResult } from '../lib/resultStore'
import { addMistakes } from '../lib/mistakes'
import { initGatCheat } from '../lib/gatCheat'
import EnglishNotes from '../components/EnglishNotes'
import GatNotes from '../components/GatNotes'
import BsNotes from '../components/BsNotes'
import PsychNotes from '../components/PsychNotes'
import AccNotes from '../components/AccNotes'
import GeoNotes from '../components/GeoNotes'
import BsCheatSheets from '../components/BsCheatSheets'
import PsychCheatSheets from '../components/PsychCheatSheets'
import AccCheatSheets from '../components/AccCheatSheets'
import GeoCheatSheets from '../components/GeoCheatSheets'
import GatCheatSheets from '../components/GatCheatSheets'
import EnglishCheatSheets from '../components/EnglishCheatSheets'
import WordListModal from '../components/WordListModal'
import PyqResult from './PyqResult'
import { RichText } from '../lib/richText'
import './studykit.css'
import './quizdiy.css'
import './gat-cheat.css'

/* maps English notes' word-bank trigger (data-topic) → Word List category */
const VBANK_CAT = {
  'vocab-antonyms': 'antonyms',
  'vocab-synonyms': 'synonyms',
  'vocab-idioms': 'idioms',
  'vocab-spelling': 'spelling',
  'vocab-phrasal-verbs': 'phrasal-verbs',
  'vocab-foreign-words': 'foreign-words',
  'gr-literary-devices': 'literary-devices',
}

const NOTES_BY_STREAM = {
  Commerce: [
    { s: 'Economics', chapters: ['National Income Accounting', 'Money & Banking', 'Government Budget', 'Employment & SD'], done: 3 },
    { s: 'Accountancy', chapters: ['Partnership Accounts', 'Company Accounts', 'Financial Statement Analysis'], done: 2 },
    { s: 'Business Studies', chapters: ['Principles of Management', 'Business Finance', 'Marketing'], done: 1 },
  ],
  Humanities: [
    { s: 'History', chapters: ['Ancient India', 'Medieval India', 'Modern India'], done: 2 },
    { s: 'Political Science', chapters: ['Indian Constitution', 'Political Theory'], done: 1 },
    { s: 'Geography', chapters: ['Physical Geography', 'Human Geography'], done: 0 },
  ],
  Science: [
    { s: 'Physics', chapters: ['Mechanics', 'Electrostatics', 'Optics'], done: 2 },
    { s: 'Chemistry', chapters: ['Atomic Structure', 'Organic Chemistry', 'Thermodynamics'], done: 1 },
    { s: 'Biology', chapters: ['Cell Biology', 'Genetics', 'Ecology'], done: 1 },
  ],
}

const LEARNING_TOOLS = [
  { id: 'notes', tone: 'green', icon: NotebookText, title: 'Notes', desc: 'Concise NCERT-based notes, chapter by chapter.', cta: 'Pick up where you left off', progress: { done: 12, total: 18, label: 'chapters' } },
  { id: 'flashcards', tone: 'blue', icon: Layers, title: 'Flashcards', desc: 'Swipeable quick-revision cards, mark as learned.', cta: 'Flip 20 cards in 5 minutes', gate: { feature: 'Flashcards', action: 'flip your cards' }, progress: { done: 56, total: 80, label: 'cards mastered' } },
  { id: 'videos', tone: 'amber', icon: Video, title: 'Video lectures', desc: 'Short concept videos — 5-10 min each.', cta: 'Watch one 7-minute concept', progress: { done: 7, total: 12, label: 'watched' } },
  { id: 'cheats', tone: 'violet', icon: Sigma, title: 'Cheat Sheets', desc: 'Every formula and key definition, one page per subject.', cta: 'Revise all formulas in 10 minutes', progress: { done: 4, total: 6, label: 'viewed' } },
]
const TESTING_TOOLS = [
  { id: 'quizzes', tone: 'blue', icon: Timer, title: '5-Minute Quick Quizzes', desc: 'Short, low-pressure self-checks — repeat anytime.', cta: 'Take today’s quick quiz', gate: { feature: 'Quick Quizzes', action: 'take a quick quiz' }, meta: { streak: '3-day streak', last: 'Last score 82%' } },
  { id: 'mocks', tone: 'amber', icon: FileQuestion, title: 'Mock Tests', desc: 'Full-length, CUET-pattern, timed & auto-scored.', cta: 'Resume Mock 7 · 3 sections left', gate: { feature: 'Mock Tests', action: 'attempt the mock test' }, meta: { inProgress: 'Mock Test 7 · 60%', sub: 'Section 3 of 5 left' } },
  { id: 'pyqs', tone: 'red', icon: Archive, title: 'Previous Year Questions', desc: 'Shift-wise & topic-wise PYQ bank, filterable.', cta: 'Browse 2022–2026, shift-wise', progress: { done: 60, total: 100, label: 'attempted' } },
]
const ALL_TOOLS = [...LEARNING_TOOLS, ...TESTING_TOOLS]

export default function StudyKit({ onNavigate }) {
  const [profile] = useProfile()
  const { flags } = useFeatureFlags()
  const gate = useGuestGate()
  const toast = useToast()
  const stream = profile.stream
  const [subject, setSubject] = useState(() => {
    const p = new URLSearchParams(window.location.search)
    const fromUrl = p.get('subject')
    if (fromUrl && (STREAMS[profile.stream] || []).includes(fromUrl)) return fromUrl
    const dl = notesDeepLink()
    if (dl && (STREAMS[profile.stream] || []).includes(dl.subject)) return dl.subject
    return (STREAMS[profile.stream] || [])[0] || 'all'
  })
  const [selected, setSelected] = useState(() => {
    const tool = takeStudyKitTool()
    if (tool) return tool
    const t = new URLSearchParams(window.location.search).get('tool')
    if (t && ALL_TOOLS.some(x => x.id === t)) return t
    return notesDeepLink() ? 'notes' : null
  })
  const [query, setQuery] = useState('')
  const [weakOnly, setWeakOnly] = useState(false)
  const [examMode, setExamMode] = useState(false)
  const [lastActivity, setLastActivity] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cp_last') || 'null') } catch { return null }
  })

  /* keep the open tool + subject in the URL so refresh and Back restore them */
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search)
      if (selected) p.set('tool', selected); else p.delete('tool')
      if (subject && subject !== 'all') p.set('subject', subject); else p.delete('subject')
      window.history.replaceState(null, '', window.location.pathname + '?' + p.toString() + window.location.hash)
    } catch { /* ignore */ }
  }, [selected, subject])

  const record = item => {
    const v = { ...item, ts: Date.now() }
    setLastActivity(v)
    localStorage.setItem('cp_last', JSON.stringify(v))
  }

  const streamSubjects = STREAMS[stream] || []
  const showContinue = lastActivity && (!lastActivity.subject || streamSubjects.includes(lastActivity.subject))

  const notesProgress = subject === 'all'
    ? LEARNING_TOOLS.find(t => t.id === 'notes').progress
    : subject === 'History'
      ? (() => {
          const done = (readHistoryProgress().done || []).length
          return { done, total: 72, label: 'topics' }
        })()
      : subject === 'Political Science'
        ? (() => {
            const done = (readPolsciProgress().done || []).length
            return { done, total: 86, label: 'topics' }
          })()
      : (() => {
          const s = (NOTES_BY_STREAM[stream] || []).find(n => n.s === subject)
          return s ? { done: s.done, total: s.chapters.length, label: 'chapters' } : { done: 0, total: 0, label: 'chapters' }
        })()

  /* searchable tool list — shows results across both categories */
  const q = query.trim().toLowerCase()
  const flagFor = t => gateOf('studykit.' + t.id)
  const learningShown = (q ? LEARNING_TOOLS.filter(t => (t.title + ' ' + t.desc).toLowerCase().includes(q)) : LEARNING_TOOLS)
    .filter(t => !flagFor(t).blocked)
  const testingShown = (q ? TESTING_TOOLS.filter(t => (t.title + ' ' + t.desc).toLowerCase().includes(q)) : TESTING_TOOLS)
    .filter(t => !flagFor(t).blocked)
  const cheatsProgress = subject === 'History'
    ? { done: (readHistoryProgress().sheets || []).length, total: 12, label: 'sheets' }
    : subject === 'Political Science'
      ? { done: (readPolsciProgress().sheets || []).length, total: 15, label: 'sheets' } : null
  const flashProgress = subject === 'History' ? { done: 0, total: 360, label: 'cards' }
    : subject === 'Political Science' ? { done: 0, total: 430, label: 'cards' } : null
  const progFor = t => (t.id === 'notes' ? notesProgress
    : (t.id === 'cheats' && cheatsProgress) ? cheatsProgress
    : (t.id === 'flashcards' && flashProgress) ? flashProgress
    : t.progress) || { done: 0, total: 0, label: '' }
  const tool = ALL_TOOLS.find(t => t.id === selected)

  /* open a tool; for Notes with no subject chosen, jump to the last-read subject */
  const openTool = t => {
    if (flagFor(t).locked) { openComingSoon(t.title); return }
    if (flagFor(t).blocked) return
    const run = () => {
      if (t.id === 'notes' && subject === 'all') {
        const s = lastReadSubject()
        if (s && (STREAMS[stream] || []).includes(s)) setSubject(s)
      }
      setSelected(t.id)
    }
    if (t.gate) gate(t.gate.feature, t.gate.action, run)
    else run()
  }

  /* ── Fresh submission → analytics page (replaces the whole Study Kit) ── */
  const result = useResult()
  const handledRef = useRef(null)
  useEffect(() => {
    if (!result || !result.paper || handledRef.current === result.id) return
    handledRef.current = result.id
    const wrongQs = (result.paper.questions || []).filter(q => {
      const a = result.answers?.[q.num]
      return a != null && PQ_LETTERS.indexOf(a) !== q.answer_index
    })
    if (wrongQs.length) {
      const added = addMistakes(wrongQs.map(q => ({
        paperId: result.paper.id, paperName: result.paper.name, num: q.num, topic: q.topic,
        section: q.section, question: q.question, options: q.options,
        answer_index: q.answer_index, explanation: q.explanation, difficulty: q.difficulty,
        selected: result.answers[q.num],
      })))
      if (added > 0) toast(`${added} mistake${added === 1 ? '' : 's'} added to Smart Revision`)
    }
  }, [result, toast])

  if (result) {
    return (
      <PyqResult
        paper={result.paper}
        attempt={{ answers: result.answers, timeTaken: result.timeTaken, summary: result.summary, submittedAt: result.submittedAt }}
        scheme={markingScheme(result.paper)}
        onBack={() => { clearResult(); setSelected('pyqs') }}
        onRetry={() => { const p = result.paper; clearResult(); startExam({ paper: p }) }}
        onRetryWrong={() => {
          const qs = (result.paper.questions || []).filter(q => {
            const a = result.answers?.[q.num]
            return a == null || PQ_LETTERS.indexOf(a) !== q.answer_index
          })
          if (!qs.length) { toast('Nothing to retry — all correct!'); return }
          clearResult()
          startExam({ paper: { ...result.paper, name: result.paper.name + ' · Retry (wrong & skipped)', questions: qs } })
        }}
        onNavigate={onNavigate}
      />
    )
  }

  return (
    <div className="page">
      {!selected && (<>
      <header className="page-head">
        <div>
          <h1>Study Kit</h1>
          <p>Learning tools to build understanding, testing tools to prove it.</p>
        </div>
        {/* Stream — top-right, small; settings routes to Profile (single source of truth) */}
        <div className="sk-topright">
          <span className="sk-tr-stream"><GraduationCap size={13} /> {stream}</span>
          <button className="sk-tr-edit" title="Change stream in Profile" aria-label="Change stream" onClick={() => onNavigate('profile')}>
            <Settings size={14} />
          </button>
        </div>
      </header>

      {/* Subject pills — single scrolling line */}
      <div className="sk-pillsline">
        {STREAMS[stream].map(s => (
          <button key={s} className={'subj-pill' + (subject === s ? ' on' : '')} onClick={() => setSubject(s)}>{s}</button>
        ))}
      </div>

      {/* Continue strip */}
      {showContinue && (
        <section className="sk-continue">
          <div className="sk-continue-ico"><PlayCircle size={18} /></div>
          <div className="sk-continue-info">
            <b>{lastActivity.title}</b>
            <span>{lastActivity.detail}</span>
            <div className="cont-bar"><i style={{ width: lastActivity.pct + '%' }} /></div>
          </div>
          <button className="btn btn-primary-sm" onClick={() => gate('Continue Learning', 'resume your last activity', () => { if (lastActivity && (lastActivity.subject === 'Economics' || lastActivity.subject === 'Geography')) { setSubject(lastActivity.subject); setSelected('notes') } else toast('Resume — coming soon') })}>Resume</button>
        </section>
      )}

      {/* Focus mock banner */}
      <section className="sk-focusmock">
        <div className="sk-focusmock-ico"><Zap size={20} /></div>
        <div className="sk-focusmock-info">
          <h3>Focus mock</h3>
          <p>A short mock built only from what you need to work on right now — about 20 minutes.</p>
        </div>
        <button className="btn btn-primary-sm" onClick={() => gate('Focus Mock', 'generate a focus mock', () => toast('Focus mock — coming soon'))}>Generate focus mock</button>
      </section>
      </>)}

      {/* Tools — Learning & Testing card grids (opens detail panel on tap) */}
      {selected ? (
        <section className="sk-detail">
          <div className="sk-detail-head">
            <button className="sk-back" onClick={() => setSelected(null)}>
              <ArrowLeft size={15} /> All tools
            </button>
            <span className={'sk-detail-ico tone-' + (tool?.tone || 'green')}>{tool && <tool.icon size={18} />}</span>
            <div className="sk-detail-t">
              <h3>{tool?.title}</h3>
              <p>{tool?.desc}</p>
            </div>
          </div>
          <div className="sk-detail-body">
            {selected === 'notes' && <NotesView stream={stream} subject={subject} record={record} />}
            {selected === 'flashcards' && <FlashView record={record} subject={subject} />}
            {selected === 'quizzes' && <QuizView subject={subject} key={subject} onBack={() => setSelected(null)} />}
            {selected === 'pyqs' && <PyqView subject={subject} stream={stream} weakOnly={weakOnly} setWeakOnly={setWeakOnly} onNavigate={onNavigate} />}
            {selected === 'mocks' && <MockView examMode={examMode} setExamMode={setExamMode} subject={subject} />}
            {selected === 'cheats' && <CheatSheetView record={record} subject={subject} key={subject} />}
            {selected === 'videos' && (
              <div className="sk-placeholder">
                <PlayCircle size={30} />
                <p>Working content for this tool ships in the next iteration — design is ready, content pipeline is in progress.</p>
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          <div className="sk-toolsearch">
            <Search size={14} />
            <input placeholder="Search tools…" value={query} onChange={e => setQuery(e.target.value)} />
          </div>

          {learningShown.length > 0 && (
            <section className="sk-tools">
              <h3 className="sk-tools-title">
                <GraduationCap size={15} /> Learning tools <em>{learningShown.length}</em>
              </h3>
              <div className="sk-cards">
                {learningShown.map((t, idx) => {
                  const p = progFor(t)
                  return (
                    <button
                      key={t.id}
                      className={'sk-tcard tone-' + t.tone}
                      style={{ animationDelay: (idx * 45) + 'ms' }}
                      onClick={() => { openTool(t) }}
                    >
                      <span className="sk-tcard-ico"><t.icon size={18} /></span>
                      <span className="sk-tcard-t">
                        <b>{t.title}</b>
                        {flagFor(t).locked && <ComingSoonBadge small />}
                      {flagFor(t).preview && <AdminFlagChip status={flagFor(t).status} small />}
                        <em>{p.total > 0 ? p.done + '/' + p.total + ' ' + p.label : t.desc}</em>
                      </span>
                      <span className="sk-tcard-cta">{t.cta} <ArrowRight size={12} /></span>
                      <span className="sk-tcard-cta">{t.cta} <ArrowRight size={12} /></span>
                      {p.total > 0 && (
                        <span className="sk-tcard-prog">
                          <i><s style={{ width: (p.done / p.total * 100) + '%' }} /></i>
                          <b className="sk-tcard-pct">{Math.round(p.done / p.total * 100)}%</b>
                        </span>
                      )}
                      <ChevronRight size={15} className="sk-tcard-arr" />
                    </button>
                  )
                })}
              </div>
            </section>
          )}

          {testingShown.length > 0 && (
            <section className="sk-tools">
              <h3 className="sk-tools-title">
                <FlaskConical size={15} /> Testing tools <em>{testingShown.length}</em>
              </h3>
              <div className="sk-cards">
                {testingShown.map((t, idx) => (
                  <button
                    key={t.id}
                    className={'sk-tcard tone-' + t.tone}
                    style={{ animationDelay: (idx * 45) + 'ms' }}
                    onClick={() => { openTool(t) }}
                  >
                    <span className="sk-tcard-ico"><t.icon size={18} /></span>
                    <span className="sk-tcard-t">
                      <b>{t.title}</b>
                      {flagFor(t).locked && <ComingSoonBadge small />}
                      {flagFor(t).preview && <AdminFlagChip status={flagFor(t).status} small />}
                      <em>{t.meta ? (t.meta.streak || t.meta.inProgress) : t.desc}</em>
                    </span>
                    <span className="sk-tcard-cta">{t.cta} <ArrowRight size={12} /></span>
                    {t.progress && (
                      <span className="sk-tcard-prog">
                        <i><s style={{ width: t.progress.done + '%' }} /></i>
                        <b className="sk-tcard-pct">{t.progress.done}%</b>
                      </span>
                    )}
                    <ChevronRight size={15} className="sk-tcard-arr" />
                  </button>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}

/* Notes dashboard (Economics / Geography) with fullscreen expand */
/* Notes breakdown — nested accordion: book → chapter → topic.
   Open book/chapter/topic is reflected in the URL (?subject=&book=&ch=&topic=),
   restored from per-subject reading progress (lib/notesProgress) and honours
   the browser back button via popstate. */
// numeric URL params (book index · chapter num · topic num) → entities
function resolveNoteRef(units, book, ch, topic) {
  const u = book ? units[Number(book) - 1] : null
  const c = u && ch ? u.chapters.find(x => x.ready && x.num === Number(ch)) : null
  const t = c && topic ? c.topics.find(x => x.num === Number(topic)) : null
  return { unit: u, chapter: c, topic: t }
}
function noteBookIndex(units, key) {
  return units.findIndex(u => u.key === key) + 1
}
function NotesBreakdown({ units, base, label, record }) {
  const [open, setOpen] = useState(null)   // topic viewer {chapter, topic}
  const [jump, setJump] = useState('')      // controlled jump-select value
  const chapterEls = useRef({})
  const scrollRef = useRef(false)

  // chapter id → { unit, chapter }
  const chapterOf = cid => {
    for (const u of units) { const c = u.chapters.find(x => x.id === cid); if (c) return { unit: u, chapter: c } }
    return null
  }

  // accordion state: { book, chapter, topic, scroll } — resolved once:
  // URL params → per-subject reading progress → default (single book open, else all collapsed)
  const [acc, setAcc] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const url = resolveNoteRef(units, params.get('book'), params.get('ch'), params.get('topic'))
    if (url.unit && url.chapter) return { book: url.unit.key, chapter: url.chapter.id, topic: url.topic ? url.topic.id : null, scroll: true }
    const prog = readNotesProgress(label)
    if (prog) {
      const pu = units.find(u => u.key === prog.book)
      const pc = pu && pu.chapters.find(c => c.id === prog.chapter)
      if (pu && pc) return { book: pu.key, chapter: pc.id, topic: prog.topic || null, scroll: true }
    }
    if (units.length === 1) return { book: units[0].key, chapter: null, topic: null, scroll: false }
    return { book: null, chapter: null, topic: null, scroll: false }
  })
  const openBook = acc.book
  const openChapter = acc.chapter
  const highlight = acc.topic

  // URL → state (browser back / forward)
  useEffect(() => {
    const onPop = () => {
      const p = new URLSearchParams(window.location.search)
      const r = resolveNoteRef(units, p.get('book'), p.get('ch'), p.get('topic'))
      if (r.unit && r.chapter) setAcc({ book: r.unit.key, chapter: r.chapter.id, topic: r.topic ? r.topic.id : null, scroll: false })
      else if (r.unit) setAcc({ book: r.unit.key, chapter: null, topic: null, scroll: false })
      else setAcc({ book: units.length === 1 ? units[0].key : null, chapter: null, topic: null, scroll: false })
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [units])

  // state → URL (reflect open book/chapter/topic; push history so back works)
  const synced = useRef(false)
  useEffect(() => {
    const p = new URLSearchParams()
    const u = openBook ? units.find(x => x.key === openBook) : null
    const c = u && openChapter ? u.chapters.find(x => x.id === openChapter) : null
    const t = c && highlight ? c.topics.find(x => x.id === highlight) : null
    if (u) { p.set('subject', label); p.set('book', String(noteBookIndex(units, u.key))) }
    if (c) p.set('ch', String(c.num))
    if (t) p.set('topic', String(t.num))
    const qs = p.toString()
    const search = qs ? '?' + qs : ''
    if (search === window.location.search) return   // already in sync (e.g. after popstate) — don't add a history entry
    const url = search || window.location.pathname
    if (synced.current) history.pushState(null, '', url)
    else { history.replaceState(null, '', url); synced.current = true }
  }, [openBook, openChapter, highlight, units, label])

  // mark a restored chapter for scroll-into-view (runs once on mount)
  useEffect(() => {
    if (acc.chapter && acc.scroll) scrollRef.current = true
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // consume scroll intent when the open chapter / highlighted topic changes
  useEffect(() => {
    if (scrollRef.current && openChapter) {
      scrollRef.current = false
      const el = chapterEls.current[openChapter]
      if (el) {
        const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
      }
    }
  }, [openChapter, highlight])

  const toggleBook = key => {
    setJump('')
    setAcc(a => a.book === key
      ? { book: null, chapter: null, topic: null, scroll: false }
      : { book: key, chapter: null, topic: null, scroll: false })
  }
  const toggleChapter = id => {
    setJump('')
    const opening = acc.chapter !== id
    const found = chapterOf(id)
    setAcc(a => a.chapter === id
      ? { ...a, chapter: null, topic: null }
      : { ...a, chapter: id, topic: null })
    if (opening && found) writeNotesProgress(label, { book: found.unit.key, chapter: id, topic: null })
  }
  const openTopic = (chapterId, topicId) => {
    const found = chapterOf(chapterId)
    if (found) writeNotesProgress(label, { book: found.unit.key, chapter: chapterId, topic: topicId })
    setAcc(a => ({ ...a, chapter: chapterId, topic: topicId }))
    setOpen({ chapter: chapterId, topic: topicId })
  }

  const srcFor = (chapterId, topicId) => {
    const unit = units.find(u => u.chapters.some(c => c.id === chapterId))
    const parts = []
    if (unit && unit.key && /^b\d+$/.test(unit.key)) parts.push('book=' + unit.key)
    parts.push('chapter=' + chapterId)
    parts.push(topicId ? 'topic=' + topicId : 'view=chapter')
    parts.push('embed=1')
    return base + '?' + parts.join('&')
  }

  if (open) {
    const all = units.flatMap(u => u.chapters)
    const ch = all.find(c => c.id === open.chapter)
    const tp = ch && open.topic ? ch.topics.find(t => t.id === open.topic) : null
    const seq = []
    units.forEach(u => u.chapters.filter(c => c.ready).forEach(c => c.topics.forEach(t => seq.push({ chapter: c.id, topic: t.id, num: c.num + '.' + t.num, title: t.title }))))
    const curIdx = open.topic ? seq.findIndex(x => x.chapter === open.chapter && x.topic === open.topic) : -1
    const prev = curIdx > 0 ? seq[curIdx - 1] : null
    const next = curIdx >= 0 && curIdx < seq.length - 1 ? seq[curIdx + 1] : null
    return (
      <div className="econ-note-open">
        <div className="econ-crumb">
          <button className="econ-back" onClick={() => setOpen(null)}>
            <ArrowLeft size={14} /> All chapters
          </button>
          <span className="econ-crumb-t">
            {ch && ch.title} {tp && <><i>/</i> <b>{tp.title}</b></>}
          </span>
          {!open.topic && <span className="econ-soon-chip">chapter overview</span>}
        </div>
        <NoteDashboard
          src={srcFor(open.chapter, open.topic)}
          title={(tp ? tp.title : (ch ? ch.title : label)) + ' — CUET Pro'}
          subject={label}
          record={record}
        />
        {open.topic && (prev || next) && (
          <div className="econ-pager">
            {prev && (
              <button className="econ-pager-btn prev" onClick={() => setOpen({ chapter: prev.chapter, topic: prev.topic })}>
                <ArrowLeft size={15} />
                <span className="econ-pager-body"><em>Previous</em><b>{prev.num} · {prev.title}</b></span>
              </button>
            )}
            {next && (
              <button className="econ-pager-btn next" onClick={() => setOpen({ chapter: next.chapter, topic: next.topic })}>
                <span className="econ-pager-body"><em>Next</em><b>{next.num} · {next.title}</b></span>
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="econ-bd">
      <div className="econ-bd-head">
        <div className="econ-bd-title">
          <b>{label} notes</b>
        </div>
        <label className="econ-jump">
          <select value={jump} onChange={e => {
            const v = e.target.value
            setJump(v)
            if (!v) return
            const [cid, tid] = v.split('|')
            const found = chapterOf(cid)
            if (!found) return
            scrollRef.current = true
            setAcc({ book: found.unit.key, chapter: cid, topic: tid, scroll: false })
          }}>
            <option value="">Jump to a topic…</option>
            {units.map(u => u.chapters.filter(c => c.ready).map(c => (
              <optgroup key={c.id} label={(units.length > 1 ? (u.emoji ? u.emoji + ' ' : '') + u.name + ' · ' : '') + 'Ch ' + c.num + ' — ' + c.title}>
                {c.topics.map(t => (
                  <option key={c.id + t.id} value={c.id + '|' + t.id}>{c.num}.{t.num} · {t.title}</option>
                ))}
              </optgroup>
            )))}
          </select>
        </label>
      </div>

      {units.map((u, ui) => {
        const isBookOpen = openBook === u.key
        const ready = u.chapters.filter(c => c.ready)
        const soon = u.chapters.filter(c => !c.ready)
        return (
          <section className="econ-unit" key={u.key} style={{ animationDelay: (ui * 70) + 'ms' }}>
            <button type="button" className="econ-unit-head" aria-expanded={isBookOpen} onClick={() => toggleBook(u.key)}>
              <b>{(u.emoji ? u.emoji + ' ' : '') + u.name}</b>
              <span>{ready.length} of {u.chapters.length} chapters written</span>
              <ChevronDown size={18} className={'econ-unit-chev' + (isBookOpen ? ' open' : '')} />
            </button>

            {isBookOpen && (
              <div className="econ-unit-body">
                {ready.map(c => {
                  const isOpen = openChapter === c.id
                  return (
                    <div className={'econ-chapter' + (isOpen ? ' open' : '')} key={c.id} ref={el => { chapterEls.current[c.id] = el }}>
                      <button type="button" className="econ-chapter-head" aria-expanded={isOpen} onClick={() => toggleChapter(c.id)}>
                        <span className="econ-chapter-num">Ch {c.num}</span>
                        <div className="econ-chapter-t">
                          <b>{c.title}</b>
                          {isOpen && <p>{c.desc}</p>}
                        </div>
                        <span className="econ-chapter-meta">{c.topics.length} topics</span>
                        <ChevronDown size={16} className={'econ-chapter-chev' + (isOpen ? ' open' : '')} />
                      </button>
                      {isOpen && (
                        <div className="econ-topics">
                          {c.topics.map(t => (
                            <button className={'econ-topic' + (highlight === t.id ? ' hl' : '')} key={t.id} onClick={() => openTopic(c.id, t.id)}>
                              <span className="econ-topic-num">{c.num}.{t.num}</span>
                              <span className="econ-topic-t">{t.title}</span>
                              {t.frequency > 0 && (
                                <span className="econ-freq" title="How often CUET has asked this">
                                  asked {t.frequency}×<i>{Object.keys(t.years || {}).join(' · ')}</i>
                                </span>
                              )}
                              {!(t.frequency > 0) && t.tier && (
                                <span className={'econ-tier t-' + t.tier} title="Exam weightage">
                                  {t.tier === 'high' ? 'High' : t.tier === 'medium' ? 'Medium' : 'Low'}
                                </span>
                              )}
                              <ChevronRight size={14} className="econ-topic-arrow" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}

                {soon.length > 0 && (
                  <div className="econ-soon">
                    {soon.map(c => (
                      <button
                        className="econ-soon-row"
                        key={c.id}
                        title={c.desc}
                        onClick={() => setOpen({ chapter: c.id, topic: null })}
                      >
                        <span className="econ-soon-num">Ch {c.num}</span>
                        <span className="econ-soon-t">{c.title}</span>
                        <span className="econ-soon-chip">notes coming soon</span>
                        <ChevronRight size={14} className="econ-topic-arrow" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}

function NoteDashboard({ src, title, subject, record }) {
  const ref = useRef(null)
  const roRef = useRef(null)
  const rafRef = useRef(null)
  const [ready, setReady] = useState(false)

  function syncHeight() {
    const f = ref.current
    if (!f || !f.contentDocument) return
    const doc = f.contentDocument
    const de = doc.documentElement, b = doc.body
    const h = Math.max(de ? de.scrollHeight : 0, b ? b.scrollHeight : 0, de ? de.offsetHeight : 0)
    if (h > 0) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => { if (ref.current) ref.current.style.height = h + 'px' })
    }
    setReady(true)
  }

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); if (roRef.current) { roRef.current.disconnect(); roRef.current = null } }, [])

  function handleLoad() {
    record({ title: subject + ' notes', subject, detail: 'notes', pct: 40 })
    const f = ref.current
    if (!f || !f.contentDocument) return
    try {
      if (window.ResizeObserver) {
        if (roRef.current) roRef.current.disconnect()
        const ro = new ResizeObserver(() => syncHeight())
        roRef.current = ro
        if (f.contentDocument.body) ro.observe(f.contentDocument.body)
        if (f.contentDocument.documentElement) ro.observe(f.contentDocument.documentElement)
      }
    } catch {}
    let tries = 0
    const poll = () => { syncHeight(); if (tries++ < 40) setTimeout(poll, 250) }
    poll()
  }

  return (
    <div className="sk-note-inline">
      {!ready && (
        <div className="sk-note-loading">
          <span className="sk-note-loading-spin" />
          <span>Loading notes…</span>
        </div>
      )}
      <iframe
        ref={ref}
        src={src}
        title={title}
        className="sk-note-inline-frame"
        onLoad={handleLoad}
        scrolling="no"
        style={ready ? undefined : { position: 'absolute', visibility: 'hidden', width: '100%' }}
      />
    </div>
  )
}

function NotesView({ stream, subject, record }) {
  const [vbank, setVbank] = useState(null)
  if (subject === 'English') {
    return (
      <>
        <EnglishNotes onOpenWordBank={cat => setVbank(cat)} />
        {vbank && <WordListModal onClose={() => setVbank(null)} initialCategory={VBANK_CAT[vbank] || vbank} />}
      </>
    )
  }
  if (subject === 'General Aptitude Test') {
    return <GatNotes />
  }
  if (subject === 'Business Studies') {
    return <BsNotes />
  }
  if (subject === 'Psychology') {
    return <PsychNotes />
  }
  if (subject === 'Accountancy') {
    return <AccNotes />
  }
  if (subject === 'History') {
    return <HistoryNotes record={record} />
  }
  if (subject === 'Political Science') {
    return <PolSciNotes record={record} />
  }
  if (subject === 'Economics') {
    return <EconNotes record={record} />
  }
  if (subject === 'Geography') {
    return <GeoNotes />
  }

  const subs = NOTES_BY_STREAM[stream] || NOTES_BY_STREAM.Commerce
  const list = subject === 'all' ? subs : subs.filter(n => n.s === subject)
  if (list.length === 0) return <p className="muted-empty">Notes for {subject} are being prepared — check back soon.</p>
  return (
    <div className="sk-subgrid">
      {list.map(n => (
        <div className="sk-subcard" key={n.s}>
          <div className="sk-subhead">
            <b>{n.s}</b>
            <span className="sk-prog">{n.done}/{n.chapters.length} done</span>
          </div>
          <div className="sk-bar"><i style={{ width: (n.done / n.chapters.length * 100) + '%' }} /></div>
          {n.chapters.map(c => (
            <button className="sk-chapter" key={c} onClick={() => { record({ title: n.s + ' notes', subject: n.s, detail: c, pct: 60 }); alert('Deep-link → ' + n.s + ' notes: ' + c) }}>
              <span className="sk-dot" style={{ background: n.chapters.indexOf(c) < n.done ? 'var(--green-500)' : 'var(--gray-200)' }} />
              {c}
              <ChevronRight size={13} className="sk-ch-chev" />
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

/* Front prompt — vocab decks ("Antonym of ABATE") show the target word big and accent. */
/* ── General Aptitude Test flashcards: the 3 GAT categories ──
   Categories are the sections each topic already carries in the data
   (topics.section comes from `sections.name`); nothing is reassigned here,
   the list just groups the existing 34 topics into 3 buckets. */
const EMPTY_SET = new Set()
const GAT_CATS = [
  {
    key: 'gk', label: 'General Knowledge', emoji: '🌏',
    sections: ['Static General Knowledge', 'Current Affairs', 'Sports, Awards & Books',
      'Physics Basics', 'Chemistry Basics', 'Biology & Environment'],
  },
  {
    key: 'quant', label: 'Quantitative Aptitude', emoji: '📐',
    sections: ['Number System, Simplification & Approximation', 'Percentage, Profit-Loss & Interest',
      'Ratio, Average, Speed & Work', 'Algebra & Sequences', 'Geometry & Mensuration',
      'Statistics & Data Interpretation'],
  },
  {
    key: 'log', label: 'Logical Reasoning', emoji: '🧩',
    sections: ['Series & Verbal Classification', 'Coding & Relations', 'Puzzles & Logical Deduction'],
  },
]

/* Front prompt — vocab decks ("Antonym of ABATE") show the target word big and accent.
   Prompts that carry a trailing instruction ("Use the correct preposition.") render
   that line as a light italic subheading so it reads as a hint, not the question. */
const SUBHEAD_RX = /^(use|convert|guess|choose|identify|rewrite|fill|change|complete|select|find|state|name|pick|give|form|match|arrange)\b/i

function FrontContent({ front }) {
  const m = String(front || '').trim().match(/^(antonym|synonym)\s+of\s+(.+)$/i)
  if (m) {
    return (
      <div className="q">
        <span className="q-label">{m[1][0].toUpperCase() + m[1].slice(1).toLowerCase()} of</span>
        <b className="q-word">{m[2].trim()}</b>
      </div>
    )
  }
  const lines = String(front || '').split('\n').map(s => s.trim()).filter(Boolean)
  let sub = ''
  if (lines.length > 1 && SUBHEAD_RX.test(lines[lines.length - 1])) sub = lines.pop()
  return (
    <div className="q">
      <RichText text={lines.join('\n')} />
      {sub && <span className="q-sub">{sub}</span>}
    </div>
  )
}

function FlashView({ record, subject }) {
  const gate = useGuestGate()
  const toast = useToast()
  const isGat = subject === 'General Aptitude Test'
  const [topics, setTopics] = useState([])
  const [topic, setTopic] = useState(null)
  const [cards, setCards] = useState([])
  const [order, setOrder] = useState([])
  const [idx, setIdx] = useState(0)
  const [flip, setFlip] = useState(false)
  /* learned is tracked per topic so the topic list can show real progress:
     { [topicKey]: Set(cardId) } — session only, same as before. */
  const [learnedMap, setLearnedMap] = useState({})
  const learned = (topic && learnedMap[topic]) || EMPTY_SET
  const setLearned = fn => setLearnedMap(m => {
    const cur = m[topic] || EMPTY_SET
    const next = typeof fn === 'function' ? fn(cur) : fn
    return { ...m, [topic]: next }
  })
  /* GAT opens on the topic chooser; English keeps auto-opening its first deck */
  const [view, setView] = useState('list')
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')

  useEffect(() => {
    let alive = true
    fetchFlashcardTopics(subject).then(({ data }) => {
      if (!alive || !data || !data.length) return
      setTopics(data)
      if (subject !== 'General Aptitude Test') setTopic(data[0].topic)
    })
    return () => { alive = false }
  }, [subject])

  useEffect(() => {
    if (!topic) return
    let alive = true
    const deckSubject = subject === 'History' ? 'history'
      : subject === 'Political Science' ? 'political-science'
      : subject === 'Economics' ? 'economics'
      : subject === 'Business Studies' ? 'business-studies'
      : subject === 'Psychology' ? 'psychology'
      : subject === 'Accountancy' ? 'accountancy'
      : subject === 'Geography' ? 'geography'
      : null
    fetchFlashcards(topic, 200, deckSubject).then(({ data }) => {
      if (alive && data && data.length) {
        setCards(data)
        setOrder(data.map((_, i) => i))
        setIdx(0); setFlip(false)
      }
    })
    return () => { alive = false }
  }, [topic])

  const total = order.length
  const pos = order[idx]
  const c = cards[pos]
  const deckName = (topics.find(t => t.topic === topic) || {}).name || topic
  const learnedCount = learned.size
  const pct = total ? Math.round(learnedCount / total * 100) : 0
  const done = total > 0 && learnedCount === total

  const go = d => { if (!total) return; setFlip(false); setIdx(i => (i + d + total) % total) }
  const doFlip = () => gate('Flashcards', 'reveal the answer', () => setFlip(f => !f))
  const rate = know => gate('Flashcards', know ? 'mark a card learned' : 'mark a card to review', () => {
    if (!c) return
    setLearned(prev => { const s = new Set(prev); know ? s.add(c.id) : s.delete(c.id); return s })
    if (know) { record({ title: 'Flashcards', detail: deckName + ' · card ' + (pos + 1), pct: 30 }); toast('Marked learned — saved to progress') }
    setFlip(false)
    setIdx(i => (i + 1) % total)
  })
  const shuffle = () => {
    const o = [...order]
    for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]] }
    setOrder(o); setIdx(0); setFlip(false)
  }
  const reset = () => { setLearned(new Set()); setIdx(0); setFlip(false); setOrder(cards.map((_, i) => i)) }

  /* keyboard: ← → navigate, Space/Enter flip */
  useEffect(() => {
    if (!total) return
    const h = e => {
      if (e.target.closest('input, select, textarea, button')) return
      if (e.key === 'ArrowRight') { setFlip(false); setIdx(i => (i + 1) % total) }
      else if (e.key === 'ArrowLeft') { setFlip(false); setIdx(i => (i - 1 + total) % total) }
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlip(f => !f) }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [total])

  if (!topics.length) return <p className="muted-empty">Loading flashcards…</p>

  /* ── GAT topic chooser: 3 categories → topic rows ── */
  const ql = q.trim().toLowerCase()
  const catOf = t => (GAT_CATS.find(c => c.sections.includes(t.section)) || { key: 'other', label: 'Other', emoji: '•' })
  const catTopics = topics.filter(t => {
    if (cat !== 'all' && catOf(t).key !== cat) return false
    if (ql && !t.name.toLowerCase().includes(ql)) return false
    return true
  })
  const groups = cat === 'all'
    ? [...GAT_CATS, { key: 'other', label: 'Other', emoji: '•', sections: [] }]
        .map(c => ({ ...c, items: catTopics.filter(t => catOf(t).key === c.key) }))
        .filter(g => g.items.length)
    : [{ ...(GAT_CATS.find(c => c.key === cat) || { key: 'other', label: 'Other', emoji: '•' }), items: catTopics }]

  const learnedFor = key => (learnedMap[key]?.size || 0)
  const curIndex = catTopics.findIndex(t => t.topic === topic)
  const openTopic = key => { setTopic(key); setView('deck'); setFlip(false) }
  const stepTopic = d => {
    if (!catTopics.length) return
    const i = curIndex < 0 ? 0 : curIndex
    const next = catTopics[(i + d + catTopics.length) % catTopics.length]
    if (next) openTopic(next.topic)
  }
  const activeCat = catOf(topics.find(t => t.topic === topic) || {})

  /* GAT opens on the chooser, not on a deck */
  if (isGat && view === 'list') {
    return (
      <div className="fc-wrap">
        <div className="fc-cats">
          <button className={'fc-cat all' + (cat === 'all' ? ' on' : '')} onClick={() => setCat('all')}>
            All <span className="n">{topics.length}</span>
          </button>
          {GAT_CATS.map(c => (
            <button key={c.key} className={'fc-cat ' + c.key + (cat === c.key ? ' on' : '')} onClick={() => setCat(c.key)}>
              <span className="e">{c.emoji}</span>{c.label}
              <span className="n">{topics.filter(t => catOf(t).key === c.key).length}</span>
            </button>
          ))}
        </div>

        <div className="fc-search">
          <Search size={15} />
          <input placeholder="Search topics…" value={q} onChange={e => setQ(e.target.value)} />
          {q && <button className="fc-search-x" onClick={() => setQ('')} aria-label="Clear search"><XCircle size={14} /></button>}
        </div>

        <div className="fc-tlist">
          {groups.map(g => (
            <section key={g.key} className={'fc-tgroup g-' + g.key}>
              <h4><span className="e">{g.emoji}</span>{g.label}<em>{g.items.length} topics</em></h4>
              <div className="fc-trows">
                {g.items.map(t => {
                  const done = learnedFor(t.topic)
                  const tpct = t.n ? Math.round(done / t.n * 100) : 0
                  return (
                    <button key={t.topic} className="fc-trow" onClick={() => openTopic(t.topic)}>
                      <span className="fc-trow-name">{t.name}</span>
                      <span className="fc-trow-count">{t.n || 0}</span>
                      <span className="fc-trow-meta">{done} / {t.n || 0}</span>
                      <i className="fc-trow-bar"><b style={{ width: tpct + '%' }} /></i>
                      <ChevronRight size={15} className="fc-trow-arr" />
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
          {!catTopics.length && <p className="muted-empty">No topics match “{q}”.</p>}
        </div>
      </div>
    )
  }

  return (
    <div className="fc-wrap">
      {/* English keeps the deck rail; GAT navigates from the topic list */}
      {!isGat && (
        <div className="fc-deckrail">
          {topics.map(t => (
            <button key={t.topic} className={'fc-deck' + (t.topic === topic ? ' on' : '')} onClick={() => setTopic(t.topic)}>
              {t.name}<span className="n">{t.n || 0}</span>
            </button>
          ))}
        </div>
      )}

      {isGat && (
        <div className="fc-decknav">
          <button className="fc-backlink" onClick={() => setView('list')}><ArrowLeft size={14} /> All topics</button>
          <div className="fc-topicstep">
            <button className="fc-nav" onClick={() => stepTopic(-1)} disabled={catTopics.length <= 1} aria-label="Previous topic"><ArrowLeft size={14} /></button>
            <span>{deckName}</span>
            <button className="fc-nav" onClick={() => stepTopic(1)} disabled={catTopics.length <= 1} aria-label="Next topic"><ArrowRight size={14} /></button>
          </div>
        </div>
      )}

      {/* Progress header */}
      <div className="fc-head">
        <span className="fc-count-badge"><b>{Math.min(idx + 1, total)}</b> / {total} cards</span>
        <span className="fc-learned"><CheckCircle2 size={14} /> {learnedCount} learned</span>
        <span className="fc-pct">{pct}%</span>
        <button className="fc-nav fc-shuffle" onClick={shuffle} title="Shuffle deck"><Shuffle size={15} /> Shuffle</button>
      </div>
      <div className="fc-progress"><i style={{ width: pct + '%' }} /></div>

      {done ? (
        <div className="fc-done">
          <div className="tick"><Trophy size={30} /></div>
          <h4>Deck complete!</h4>
          <p>You have marked all {total} cards as learned in {deckName}.</p>
          <button className="btn btn-primary-sm" onClick={reset}><RotateCcw size={14} /> Review again</button>
        </div>
      ) : c ? (
        <>
          <div className={'fc-card' + (flip ? ' flip' : '')} onClick={doFlip}>
            <div className="fc-inner">
              <div className="fc-face fc-front">
                <div className="fc-tagrow">
                  {isGat && <span className="tag sec">{activeCat.emoji} {activeCat.label}</span>}
                  <span className="tag">{deckName}</span>
                </div>
                <FrontContent front={c.front} />
                <span className="hint"><Layers size={14} /> Tap to reveal</span>
              </div>
              <div className="fc-face fc-back">
                <span className="tag">Answer</span>
                {c.back && c.back.trim()
                  ? <div className="a"><RichText text={c.back} /></div>
                  : <div className="a muted">This card is a rule to read and review — no separate answer.</div>}
                <span className="hint">Tap to flip back</span>
              </div>
            </div>
          </div>

          <div className="fc-controls">
            <button className="fc-nav" onClick={() => go(-1)} disabled={total <= 1}><ArrowLeft size={15} /> Prev</button>
            <button className="fc-rate again" onClick={() => rate(false)}><RotateCcw size={15} /> Still learning</button>
            <button className="fc-rate got" onClick={() => rate(true)}><CheckCircle2 size={15} /> Got it</button>
            <button className="fc-nav" onClick={() => go(1)} disabled={total <= 1}>Next <ArrowRight size={15} /></button>
          </div>
        </>
      ) : (
        <p className="muted-empty">No cards in this deck yet.</p>
      )}
    </div>
  )
}

/* ── Cheat Sheets — 28 quick-revision sheets, 3 pages each ─────────────── */

/* Category tabs are derived live from the fetched sheets (per subject). */

function CheatCard({ cell }) {
  const lines = (cell || '').split('\n').map(l => l.trim()).filter(Boolean)
  if (lines.length === 0) return null
  const title = lines[0]
  const body = lines.slice(1)
  return (
    <div className="cs-card">
      <b className="cs-card-t">{title}</b>
      {body.map((l, i) => <span className="cs-card-l" key={i}>{l}</span>)}
    </div>
  )
}

function TrapTable({ rows }) {
  return (
    <table className="cs-trap">
      <thead>
        <tr><th className="w">WRONG</th><th className="r">RIGHT</th><th>WHY</th></tr>
      </thead>
      <tbody>
        {rows.slice(1).map((r, i) => (
          <tr key={i}>
            <td className="w">{r[0]}</td>
            <td className="r">{r[1]}</td>
            <td>{r[2]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function CheatTable({ rows }) {
  const isTrap = rows.length > 1 && rows[0].length === 3 && rows[0][0] === 'WRONG' && rows[0][1] === 'RIGHT'
  if (isTrap) return <TrapTable rows={rows} />
  const cells = rows.flat()
  return (
    <div className="cs-cards">
      {cells.map((cell, i) => <CheatCard cell={cell} key={i} />)}
    </div>
  )
}

const BOX_META = {
  'memory-hack': { icon: Lightbulb, cls: 'mem', label: 'Memory hack' },
  'exam-trap': { icon: AlertTriangle, cls: 'trap', label: 'Exam traps' },
  'recap': { icon: RotateCcw, cls: 'recap', label: '60-second recap' },
}

function CheatBox({ b }) {
  const meta = BOX_META[b.kind] || BOX_META['recap']
  const Icon = meta.icon
  const lines = (b.text || '').split('\n').map(l => l.trim()).filter(Boolean)
  return (
    <div className={'cs-box ' + meta.cls}>
      <div className="cs-box-head"><Icon size={14} /> <b>{b.title}</b></div>
      <div className="cs-box-body">{lines.map((l, i) => <p key={i}>{l}</p>)}</div>
    </div>
  )
}

function CheatBlock({ b }) {
  switch (b.t) {
    case 'heading': return <h5 className="cs-head">{b.text}</h5>
    case 'text': return <p className="cs-text">{b.text}</p>
    case 'answers': return <p className="cs-answers"><b>Answers</b>{b.text.replace(/^answers:\s*/i, '')}</p>
    case 'box': return <CheatBox b={b} />
    case 'table': return <CheatTable rows={b.rows} />
    default: return null
  }
}

function GatCheatSheet({ sheet }) {
  const ref = useRef(null)
  useEffect(() => { if (ref.current) initGatCheat(ref.current) }, [sheet.num])
  return (
    <div className="gat-cx" ref={ref} dangerouslySetInnerHTML={{ __html: sheet.html }} />
  )
}

function CheatSheetDoc({ sheet, onBack }) {
  const isGat = !!sheet.html
  return (
    <div className="cs-doc">
      <button className="sk-back" onClick={onBack}><ArrowLeft size={15} /> All cheat sheets</button>
      {!isGat && (
        <header className="cs-doc-head">
          <span className="cs-doc-cat">{sheet.category}</span>
          <h3>{sheet.num}. {sheet.title}</h3>
          {sheet.tagline && <p className="cs-doc-tag">{sheet.tagline}</p>}
          {sheet.intro && <p className="cs-doc-intro">{sheet.intro}</p>}
        </header>
      )}
      {isGat ? (
        <GatCheatSheet sheet={sheet} />
      ) : (
        sheet.pages.map(p => (
          <section className="cs-page" key={p.n}>
            <div className="cs-page-head">
              <span className="cs-page-n">{p.n}</span>
              <div>
                <b>{p.title}</b>
                {p.subtitle && <em>{p.subtitle}</em>}
              </div>
            </div>
            <div className="cs-blocks">
              {p.blocks.map((b, i) => <CheatBlock b={b} key={i} />)}
            </div>
          </section>
        ))
      )}
    </div>
  )
}

function CheatSheetView({ record, subject }) {
  if (subject === 'General Aptitude Test') return <GatCheatSheets />
  if (subject === 'English') return <EnglishCheatSheets />
  if (subject === 'History') return <HistoryCheatSheets />
  if (subject === 'Political Science') return <PolSciCheatSheets />
  if (subject === 'Economics') return <EconCheatSheets />
  if (subject === 'Business Studies') return <BsCheatSheets />
  if (subject === 'Psychology') return <PsychCheatSheets />
  if (subject === 'Accountancy') return <AccCheatSheets />
  if (subject === 'Geography') return <GeoCheatSheets />
  const [sheets, setSheets] = useState([])
  const [cat, setCat] = useState(null)
  const [open, setOpen] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let alive = true
    fetchCheatSheets(subject === 'all' ? null : subject).then(({ data }) => {
      if (alive && data) {
        setSheets(data)
        const cats = [...new Set(data.map(s => s.category))]
        setCat(cats[0] || null)
      }
    })
    return () => { alive = false }
  }, [subject])

  const openSheet = num => {
    setBusy(true)
    fetchCheatSheet(num).then(({ data }) => {
      setOpen(data || null)
      setBusy(false)
      if (data) record({ title: 'Cheat Sheets', detail: data.title, pct: 50 })
    })
  }

  if (open) return <CheatSheetDoc sheet={open} onBack={() => setOpen(null)} />

  const cats = [...new Set(sheets.map(s => s.category))]
  const shown = cat ? sheets.filter(s => s.category === cat) : sheets
  return (
    <div className="cs">
      <div className="cs-cats">
        {cats.map(c => (
          <button key={c} className={'cs-cat' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="cs-grid">
        {shown.map(s => (
          <button key={s.num} className="cs-sheet" onClick={() => openSheet(s.num)}>
            {s.category !== 'General Aptitude Test' && <span className="cs-sheet-num">{s.num}</span>}
            <span className="cs-sheet-t">
              <b>{s.title}</b>
              {s.tagline && <em>{s.tagline}</em>}
            </span>
            <ChevronRight size={14} className="cs-sheet-arr" />
          </button>
        ))}
      </div>
      {shown.length === 0 && <p className="muted-empty">{busy ? 'Loading cheat sheets…' : 'No cheat sheets for this subject yet.'}</p>}
    </div>
  )
}

/* ── 5-Minute Quick Quizzes — live from Supabase ─────────────────────── */

const QUIZ_TOPICS = [
  { key: 'mixed', name: 'Mixed' },
  { key: 'synonyms', name: 'Synonyms' },
  { key: 'antonyms', name: 'Antonyms' },
  { key: 'voice', name: 'Active & Passive Voice' },
  { key: 'tenses', name: 'Tenses' },
  { key: 'direct-indirect-speech', name: 'Direct & Indirect Speech' },
]
const QUIZ_TOPICS_GAT = [
  { key: 'mixed', name: 'Mixed' },
  { key: 'gk', name: 'General Knowledge' },
  { key: 'numerical', name: 'Numerical Ability' },
  { key: 'reasoning', name: 'Reasoning' },
  { key: 'current-affairs', name: 'Current Affairs' },
  { key: 'science', name: 'General Science' },
  { key: 'environment', name: 'Environment' },
]
const QUIZ_LEN = 8

/* what the question asks — the stem is just the word, so name the task */
const QZ_TASK = {
  'synonyms': 'Choose the SYNONYM',
  'antonyms': 'Choose the ANTONYM',
  'voice': 'Choose the correct VOICE conversion',
  'tenses': 'Choose the correct TENSE',
  'direct-indirect-speech': 'Choose the correct option',
}

/* ── 5-Minute Quick Quizzes — DIY craft skin, same data + flow ───────── */

const QUIZ_SECONDS = 300
const QUIZ_BEST_KEY = 'cp_quiz_best'

function readQuizBest() {
  try {
    const v = JSON.parse(localStorage.getItem(QUIZ_BEST_KEY) || 'null')
    return v && typeof v.correct === 'number' && v.total ? v : null
  } catch { return null }
}
function writeQuizBest(v) {
  try { localStorage.setItem(QUIZ_BEST_KEY, JSON.stringify(v)) } catch { /* storage blocked */ }
}

function quizTitle(acc) {
  if (acc >= 100) return 'Perfect score! 🏆'
  if (acc >= 80) return 'Star Performer! 🌟'
  if (acc >= 60) return 'Solid run! 💪'
  if (acc >= 40) return 'Getting there! ✏️'
  return 'Keep going! 🔁'
}

/* one review row per question — the single source of truth for the score,
   the report card and the review list (so a changed pick is never double-counted) */
function buildQuizReview(questions, answers) {
  return questions.map((qq, i) => {
    const rec = answers.find(a => a.i === i)
    const cIdx = qq.answer_index != null ? qq.answer_index : (qq.options || []).indexOf(qq.answer)
    const choice = rec ? rec.choice : null
    const skipped = choice === null || choice === undefined
    return { i, q: qq, cIdx, choice, skipped, ok: !skipped && choice === cIdx }
  })
}
function longestRun(rows) {
  let best = 0, cur = 0
  for (const r of rows) { if (r.ok) { cur += 1; if (cur > best) best = cur } else cur = 0 }
  return best
}

function QuizView({ subject, onBack }) {
  const gate = useGuestGate()
  const toast = useToast()
  /* Subjects with a daily 5-question set — one paper per calendar day, +5/−1, 5 minutes */
  const dailyKey = subject === 'History' ? 'history'
    : subject === 'Political Science' ? 'political-science'
    : subject === 'Economics' ? 'economics'
    : subject === 'Business Studies' ? 'business-studies'
    : subject === 'Psychology' ? 'psychology'
    : subject === 'Accountancy' ? 'accountancy'
    : subject === 'Geography' ? 'geography'
    : null
  const isHist = !!dailyKey
  const [days, setDays] = useState([])
  const topics = isHist ? days : (subject === 'General Aptitude Test' ? QUIZ_TOPICS_GAT : QUIZ_TOPICS)
  const quizLen = isHist ? 5 : QUIZ_LEN
  const [topic, setTopic] = useState(isHist ? 'day-01' : 'mixed')

  useEffect(() => {
    if (!isHist) return
    let alive = true
    fetchDailyQuizDays(dailyKey).then(({ data }) => {
      if (!alive || !data || !data.length) return
      setDays(data)
      /* one set per calendar day on a 60-day cycle, no picker */
      const anchor = Date.UTC(2026, 0, 1)
      const n = (Math.floor((Date.now() - anchor) / 86400000) % data.length) + 1
      const key = 'day-' + String(n).padStart(2, '0')
      setTopic(data.some(d => d.key === key) ? key : data[0].key)
    })
    return () => { alive = false }
  }, [isHist, dailyKey])
  const [phase, setPhase] = useState('setup')
  const [questions, setQuestions] = useState([])
  const [idx, setIdx] = useState(0)
  const [pick, setPick] = useState(null)
  const [answers, setAnswers] = useState([])
  const [left, setLeft] = useState(QUIZ_SECONDS)
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)
  const [best, setBest] = useState(readQuizBest)

  /* countdown — when it runs out the paper closes itself */
  useEffect(() => {
    if (phase !== 'quiz') return
    if (left <= 0) { setPhase('done'); return }
    const t = setTimeout(() => setLeft(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [phase, left])

  /* remember the best paper of the session */
  useEffect(() => {
    if (phase !== 'done' || !questions.length) return
    const rows = buildQuizReview(questions, answers)
    const correct = rows.filter(r => r.ok).length
    const run = longestRun(rows)
    const prev = readQuizBest()
    const pct = Math.round((correct / questions.length) * 100)
    const prevPct = prev ? Math.round((prev.correct / prev.total) * 100) : -1
    if (pct > prevPct) {
      const v = { correct, total: questions.length, streak: run }
      writeQuizBest(v); setBest(v)
    } else if (prev && run > (prev.streak || 0)) {
      const v = { ...prev, streak: run }
      writeQuizBest(v); setBest(v)
    }
  }, [phase, answers, questions])

  const start = () => {
    gate('Quick Quizzes', 'take a quick quiz', () => {
      setLoading(true)
      const subj = subject === 'General Aptitude Test' ? 'General Aptitude Test' : 'English'
      const p = isHist ? fetchDailyQuizQuestions(dailyKey, topic)
        : (topic === 'mixed' ? fetchDailyQuiz(QUIZ_LEN, subj) : fetchQuiz(topic, 200))
      p.then(({ data }) => {
        setLoading(false)
        if (!data || !data.length) { toast('No questions in this topic yet'); return }
        const shuffled = isHist ? data : [...data].sort(() => Math.random() - 0.5).slice(0, QUIZ_LEN)
        setQuestions(shuffled); setIdx(0); setPick(null)
        setAnswers([]); setLeft(QUIZ_SECONDS)
        setFilter('all'); setOpen(null); setPhase('quiz')
      })
    })
  }

  const q = phase === 'quiz' ? questions[idx] : null
  const topicName = topics.find(t => t.key === topic)?.name || 'Mixed'

  /* selecting only records the choice — nothing is revealed until the report
     card, and the pick can still be changed until Next is pressed */
  const choose = i => {
    setPick(i)
    setAnswers(a => [...a.filter(x => x.i !== idx), { i: idx, choice: i }].sort((x, y) => x.i - y.i))
  }

  const next = () => {
    if (idx + 1 < questions.length) { setIdx(idx + 1); setPick(null) }
    else setPhase('done')
  }

  const skip = () => {
    if (pick !== null) return
    setAnswers(a => [...a.filter(x => x.i !== idx), { i: idx, choice: null }].sort((x, y) => x.i - y.i))
    next()
  }

  if (phase === 'setup') {
    return (
      <div className="diy-wrap">
        <div className="diy-quiz">
          <div className="diy-card diy-start">
            <span className="diy-tape" aria-hidden="true" />
            <span className="diy-doodle a" aria-hidden="true">★</span>
            <span className="diy-doodle b" aria-hidden="true">✎</span>
            <h2 className="diy-h">Quick Quiz Time!</h2>
            <p className="diy-sub">{isHist ? 'Today’s set, beat the clock, collect stars.' : 'Pick a subject, beat the clock, collect stars.'}</p>
            {!isHist && (
              <div className="diy-pills">
                {topics.map(t => (
                  <button key={t.key} className={'diy-pill' + (topic === t.key ? ' on' : '')} onClick={() => setTopic(t.key)}>{t.name}</button>
                ))}
              </div>
            )}
            <div className="diy-meta">
              <span className="diy-meta-pill">❓ {quizLen} questions</span>
              <span className="diy-meta-pill">⏱ 5 minutes</span>
              <span className="diy-meta-pill">✦ +5 / −1</span>
            </div>
            <button className="diy-btn wide" onClick={start} disabled={loading}>
              <PlayCircle size={18} /> {loading ? 'Loading…' : 'Start Quiz'}
            </button>
            <div className="diy-best">
              🏅 Best score: {best ? `${best.correct} / ${best.total}` : '—'}
              {best && best.streak > 0 ? ` · 🔥 Best streak ${best.streak}` : ''}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (phase === 'done') {
    const total = questions.length
    const review = buildQuizReview(questions, answers)
    const score = review.filter(r => r.ok).length
    const bestStreak = longestRun(review)
    const acc = total ? Math.round((score / total) * 100) : 0
    const wrong = review.filter(r => !r.ok && !r.skipped).length
    const right = review.filter(r => r.ok).length
    const skipped = review.filter(r => r.skipped).length
    const xp = Math.max(0, right * 5 - wrong)
    const shown = review.filter(r => filter === 'all' ? true : filter === 'wrong' ? (!r.ok && !r.skipped) : r.ok)

    return (
      <div className="diy-wrap">
        <div className="diy-quiz">
          <div className="diy-card diy-result">
            <span className="diy-tape sun" aria-hidden="true" />
            <h2 className="diy-h">Quiz Complete!</h2>
            <p className="diy-sub">You did it — here’s your report card.</p>
            <div className="diy-score"><b>{score}</b><span>/ {total}</span></div>
            <p className="diy-title-tag">{quizTitle(acc)}</p>
            <div className="diy-stats">
              <div className="diy-stat"><b>{score} / {total}</b><span>Correct</span></div>
              <div className="diy-stat"><b>{acc}%</b><span>Accuracy</span></div>
              <div className="diy-stat"><b>🔥 {bestStreak}</b><span>Best streak</span></div>
              <div className="diy-stat"><b>+{xp} XP</b><span>Earned</span></div>
            </div>
            <div className="diy-actions">
              <button className="diy-btn" onClick={start}><RotateCcw size={17} /> Play Again</button>
              <button className="diy-btn ghost" onClick={() => (onBack ? onBack() : setPhase('setup'))}><ArrowLeft size={17} /> Back to Study Kit</button>
            </div>
            <p className="diy-sub" style={{ marginTop: 14, marginBottom: 0 }}>↓ Review your answers below</p>
          </div>

          <div className="diy-card">
            <span className="diy-tape" aria-hidden="true" />
            <div className="diy-review-head">
              <h3 className="diy-h">Review Your Answers ✎</h3>
              <p className="diy-sub">Every wrong one comes with the right answer — no stress, no judgement.</p>
            </div>
            <div className="diy-filters">
              <button className={'diy-filter' + (filter === 'all' ? ' on' : '')} onClick={() => setFilter('all')}>All ({review.length})</button>
              <button className={'diy-filter' + (filter === 'wrong' ? ' on' : '')} onClick={() => setFilter('wrong')}>Wrong ({wrong})</button>
              <button className={'diy-filter' + (filter === 'correct' ? ' on' : '')} onClick={() => setFilter('correct')}>Correct ({right})</button>
            </div>
            <div className="diy-rlist">
              {shown.map(r => {
                const isOpen = open === r.i
                const label = `Q${r.i + 1} · ${QZ_TASK[r.q.topic] || topicName}`
                return (
                  <div key={r.i} className={'diy-ritem ' + (r.skipped ? '' : r.ok ? 'ok' : 'no')}>
                    <button className="diy-rhead" onClick={() => setOpen(isOpen ? null : r.i)} aria-expanded={isOpen}>
                      <span>{label}</span>
                      <span className={'diy-rstat ' + (r.skipped ? '' : r.ok ? 'ok' : 'no')}>{r.skipped ? 'Skipped' : r.ok ? '✓ Correct' : '✗ Wrong'}</span>
                      <ChevronDown size={14} className={'diy-chev' + (isOpen ? ' up' : '')} />
                    </button>
                    <p className="diy-rq">{r.q.question}</p>
                    {!r.ok && (
                      <div className="diy-rrow">
                        <span className="lbl">{r.skipped ? '—' : '✗ Your answer:'}</span>
                        <span className="diy-rpill no">{r.skipped ? 'Not attempted' : r.q.options[r.choice]}</span>
                      </div>
                    )}
                    <div className="diy-rrow">
                      <span className="lbl">✓ Correct answer:</span>
                      <span className="diy-rpill ok">{r.q.options[r.cIdx]}</span>
                    </div>
                    {r.ok && <div className="diy-rrow"><span className="lbl">✓ Your answer:</span><span className="diy-rpill ok">{r.q.options[r.choice]}</span></div>}
                    {isOpen && r.q.explanation && <p className="diy-rexp">{r.q.explanation}</p>}
                    {isOpen && !r.q.explanation && <p className="diy-rexp">No explanation saved for this question.</p>}
                  </div>
                )
              })}
              {shown.length === 0 && <p className="diy-rempty">{filter === 'wrong' ? 'No wrong answers — clean sheet! 🎉' : 'Nothing here yet.'}</p>}
            </div>
            {skipped > 0 && <p className="diy-rexp" style={{ marginTop: 12 }}>{skipped} question{skipped === 1 ? '' : 's'} went unattempted — they’re listed under All.</p>}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="diy-wrap">
      <div className="diy-quiz">
        <div className="diy-topbar">
          <span className="diy-sticker coral">Q {idx + 1}/{questions.length}</span>
          <div className="diy-topright">
            <span className={'diy-sticker timer' + (left <= 60 ? ' low' : '')}>⏱ {fmtClock(left)}</span>
          </div>
        </div>

        <div className="diy-dots" aria-hidden="true">
          {questions.map((_, i) => (
            <span key={i} className={'diy-dot' + (i < idx ? ' done' : i === idx ? ' cur' : '')} />
          ))}
        </div>

        <div className="diy-note">
          <span className="diy-tape" aria-hidden="true" />
          <span className="diy-note-tag">Question {idx + 1}: {QZ_TASK[q.topic] || topicName}</span>
          <p className="diy-q">{q.question}</p>
          <p className="diy-qhint">Pick one — the right answers open up when you finish.</p>
          <div className="diy-opts">
            {q.options.map((o, i) => {
              const cls = 'diy-opt' + (pick === i ? ' sel' : '')
              return (
                <button key={i} className={cls} onClick={() => choose(i)} aria-pressed={pick === i}>
                  <span className="diy-opt-l">{'ABCD'[i]}</span>
                  <span className="diy-opt-t">{o}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="diy-foot">
          <button className="diy-link" onClick={skip} disabled={pick !== null}>Skip this one →</button>
          <button className="diy-btn" onClick={next} disabled={pick === null}>
            {idx + 1 < questions.length ? 'Next' : 'See results'} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── PYQ: live papers from Supabase, grouped by year ── */

function PyqRow({ p, onAttempt }) {
  const ShiftIcon = p.shift === 1 ? Sun : Moon
  /* Papers sourced as "Slot 3" / "Set C" have no shift of their own — printing
     "Slot 3 · Shift 3" reads as two different labels for one paper. */
  const showShift = !/slot|set/i.test(p.date || '')
  return (
    <div className="pyq-row">
      <span className={'pyq-row-shift ' + (p.shift === 1 ? 'day' : 'eve')}><ShiftIcon size={15} /></span>
      <span className="pyq-row-date">{p.date}{showShift ? ` · Shift ${p.shift}` : ''}</span>
      <span className="pyq-row-qs">{p.total_questions} Qs · {p.duration_min} min · {p.total_marks} marks</span>
      <span className="pyq-row-action">
        <button className="btn btn-outline-sm" onClick={onAttempt}>Attempt</button>
      </span>
    </div>
  )
}

function PyqView({ subject, onNavigate }) {
  const gate = useGuestGate()
  const toast = useToast()
  const [papers, setPapers] = useState([])
  const [attempts] = useState(loadPyqAttempts)
  const [year, setYear] = useState('all')
  const [openYears, setOpenYears] = useState(() => new Set())
  const [review, setReview] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let alive = true
    fetchPyqPapers().then(({ data }) => {
      if (alive && data) {
        setPapers(data)
        const yrs = [...new Set(data.map(p => p.year))].sort((a, b) => b - a)
        if (yrs.length) setOpenYears(new Set([yrs[0]]))
      }
    })
    return () => { alive = false }
  }, [])

  const visible = subject === 'all' ? papers : papers.filter(p => p.subject === subject)

  const openPaper = p => {
    gate('PYQ Papers', 'attempt this paper', () => {
      setLoading(true)
      fetchPyqPaper(p.id).then(({ data }) => { setLoading(false); if (data) startExam({ paper: { ...data, flat: true } }) })
    })
  }

  const reviewAttempt = a => {
    gate('PYQ Papers', 'review this paper', () => {
      setLoading(true)
      fetchPyqPaper(a.paperId).then(({ data }) => {
        setLoading(false)
        if (!data) { toast('Could not load this paper'); return }
        setReview({
          paper: data,
          attempt: { answers: a.answers, timeTaken: a.timeTaken || {}, summary: a.summary, submittedAt: a.submittedAt },
        })
      })
    })
  }

  if (review) {
    return <PyqResult paper={review.paper} attempt={review.attempt} scheme={markingScheme(review.paper)}
      onBack={() => setReview(null)}
      onRetry={() => { setReview(null); startExam({ paper: review.paper }) }}
      onRetryWrong={() => {
        const qs = (review.paper.questions || []).filter(q => {
          const a = review.attempt.answers[q.num]
          return a == null || PQ_LETTERS.indexOf(a) !== q.answer_index
        })
        if (!qs.length) { toast('Nothing to retry — all correct!'); return }
        setReview(null)
        startExam({ paper: { ...review.paper, name: review.paper.name + ' · Retry (wrong & skipped)', questions: qs } })
      }}
      onNavigate={onNavigate} />
  }


  const years = [...new Set(visible.map(p => p.year))].sort((a, b) => b - a)
  const yearsToShow = year === 'all' ? years : [year]
  const toggleYear = y => setOpenYears(s => { const n = new Set(s); if (n.has(y)) n.delete(y); else n.add(y); return n })

  return (
    <div className="sk-pyq-flow">
      {attempts.length > 0 && (
        <div className="pq-attempts">
          <span className="pq-attempts-lbl">My attempts</span>
          {attempts.slice(0, 5).map(a => (
            <button key={a.id} className="pq-attempt" onClick={() => reviewAttempt(a)}>
              <span className="pq-attempt-name">{a.paperName}</span>
              <span className="pq-attempt-score">{a.summary.marks}/{a.summary.totalMarks} · {Math.round(a.summary.c / (a.summary.c + a.summary.w || 1) * 100)}%</span>
              <span className="pq-attempt-date">{new Date(a.submittedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
              <span className="pq-attempt-rev">Review</span>
            </button>
          ))}
        </div>
      )}

      <div className="pyq-years">
        <span className="pyq-years-lbl">Year</span>
        <button className={'pyq-yearpill' + (year === 'all' ? ' on' : '')} onClick={() => setYear('all')}>All</button>
        {years.map(y => (
          <button key={y} className={'pyq-yearpill' + (year === y ? ' on' : '')} onClick={() => setYear(y)}>{y}</button>
        ))}
      </div>

      <div className="pyq-summary">
        <span className="pyq-summary-num">{visible.length}</span>
        <span className="pyq-summary-lbl">papers · {subject === 'all' ? 'All subjects' : subject} · {years.join(' · ')}</span>
      </div>

      {yearsToShow.map(y => {
        const ps = visible.filter(p => p.year === y)
        const open = year !== 'all' ? true : openYears.has(y)
        return (
          <div className={'pyq-yearblock' + (open ? ' open' : '')} key={y}>
            <button type="button" className="pyq-yearhead" aria-expanded={open} onClick={() => { if (year === 'all') toggleYear(y) }}>
              <span className="pyq-year">{y}</span>
              <span className="pyq-year-badge">{ps.length} papers</span>
              <ChevronDown size={16} className="pyq-year-chev" />
            </button>
            {open && (
              <div className="pyq-rows">
                {ps.map(p => <PyqRow key={p.id} p={p} onAttempt={() => openPaper(p)} />)}
              </div>
            )}
          </div>
        )
      })}
      {!visible.length && <p className="muted-empty">{loading ? 'Loading papers…' : 'No PYQ papers yet for this subject.'}</p>}
    </div>
  )
}

/* ── Mock Tests — live papers from Supabase, full-screen CBT (same as PYQ) ── */

function shortSection(name) {
  const map = {
    'General Knowledge, Current Affairs, Science & Environment': 'GK & Science',
    'Numerical Ability': 'Numerical',
    'Logical Reasoning (text)': 'Reasoning',
    'Visual / Figure-based Reasoning': 'Visual',
    'Reading Comprehension (RC)': 'RC',
    'Reading Comprehension': 'RC',
    'Vocabulary & Linguistic Nuance': 'Vocabulary',
    'Vocabulary': 'Vocabulary',
    'Grammar, Structure & Logic': 'Grammar',
    'Grammar': 'Grammar',
  }
  return map[name] || name
}

function mockToPaper(mock) {
  const questions = (mock.questions || []).map(q => {
    const p = q.passage
    const passage = typeof p === 'object' && p ? ((p.title ? p.title + '\n' : '') + (p.text || '')).trim() : (p || '')
    return {
      num: q.num,
      section: q.section || (q.figure ? 'Visual / Figure-based Reasoning' : 'General Aptitude Test'),
      question: q.question,
      options: q.options || [],
      answer_index: typeof q.answer_index === 'number' ? q.answer_index : PQ_LETTERS.indexOf(q.answer),
      passage: passage || undefined,
      figure: q.figure,
      /* carried through only when the row actually has them — no invented
         topic/difficulty/explanation for older mocks that never stored them */
      ...(q.topic ? { topic: q.topic } : {}),
      ...(q.difficulty ? { difficulty: q.difficulty } : {}),
      ...(q.explanation ? { explanation: q.explanation } : {}),
    }
  })
  return {
    id: 'mock-' + mock.num,
    name: mock.name,
    year: 'Mock',
    date: null,
    shift: null,
    duration_min: mock.duration_min || 60,
    correct_marks: 5,
    negative_marks: -1,
    flat: true,
    ...(mock.subject ? { subject: mock.subject } : {}),
    questions,
  }
}

function MockView({ examMode, setExamMode, subject }) {
  const gate = useGuestGate()
  const toast = useToast()
  const [list, setList] = useState([])
  const [busy, setBusy] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let alive = true
    setLoaded(false)
    fetchMocks(subject === 'all' ? null : subject).then(({ data }) => {
      if (!alive) return
      setList(data || [])
      setLoaded(true)
    })
    return () => { alive = false }
  }, [subject])

  /* group by paper type so the list reads as sections, not a wall of rows */
  const groups = useMemo(() => {
    const by = new Map()
    for (const m of list) {
      const key = m.subject || 'English'
      if (!by.has(key)) by.set(key, [])
      by.get(key).push(m)
    }
    return [...by.entries()]
  }, [list])

  const mins = list.map(m => m.duration_min).filter(Boolean)
  const durText = mins.length === 0 ? '' : Math.min(...mins) === Math.max(...mins)
    ? `${mins[0]} min each`
    : `${Math.min(...mins)}–${Math.max(...mins)} min`

  const startMock = num => {
    gate('Mock Tests', 'attempt the mock test', () => {
      setBusy(true)
      fetchMock(num).then(({ data }) => {
        setBusy(false)
        if (!data) { toast('Could not load this mock'); return }
        startExam({ paper: mockToPaper(data) })
      })
    })
  }

  return (
    <div>
      <div className="mk-top">
        <div className="mk-top-t">
          <b>CUET mock tests</b>
          <span>{list.length} full papers · +5 correct · −1 wrong{durText ? ` · ${durText}` : ''}</span>
        </div>
        <div className="sk-exam-mode">
          <span>Exam mode</span>
          <button className={'sk-toggle' + (examMode ? ' on' : '')} onClick={() => setExamMode(m => !m)} aria-label="Toggle exam mode"><i /></button>
          <span className="sk-exam-hint">{examMode ? 'No pausing' : 'Timer strict'}</span>
        </div>
      </div>

      <div className="mk-list">
        {groups.map(([subj, items]) => (
          <section className="mk-group" key={subj}>
            <header className="mk-group-head">
              <b>{subj}</b>
              <span>{items.length} paper{items.length === 1 ? '' : 's'} · {items[0].total_questions} questions · {items[0].duration_min} min</span>
            </header>
            <ul className="mk-rows">
              {items.map((m, i) => (
                <li key={m.num}>
                  <button className="mk-row" onClick={() => startMock(m.num)} disabled={busy}>
                    <span className="mk-row-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="mk-row-main">
                      <span className="mk-row-name">{m.name}</span>
                      <span className="mk-row-chips">
                        {(m.sections || []).slice().sort((a, b) => b.count - a.count).slice(0, 4)
                          .map(s => <em key={s.name}>{shortSection(s.name)} <i>{s.count}</i></em>)}
                        {(m.sections || []).length > 4 && <em className="mk-chip-more">+{m.sections.length - 4} chapters</em>}
                      </span>
                    </span>
                    <span className="mk-row-meta">
                      <span><FileQuestion size={13} /> {m.total_questions} Q</span>
                      <span><Clock size={13} /> {m.duration_min} min</span>
                    </span>
                    <span className="mk-row-go">{busy ? 'Loading…' : 'Start'} <ArrowRight size={14} /></span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {list.length === 0 && <p className="muted-empty">{loaded ? 'No mock tests available yet.' : 'Loading mock tests…'}</p>}
      </div>
    </div>
  )
}
