import { useEffect, useState } from 'react'
import {
  Swords, List, Layers, TrendingUp,
  FileText, BarChart3, ListChecks, Files, CheckCircle2, Users, Flame, Award, Zap,
  Compass, Target, Timer, Trophy, Video, Sparkles, ArrowLeft, ChevronRight, ArrowRight, Download,
} from 'lucide-react'
import { fetchVocabEntries, fetchAllSyllabus } from '../lib/content'
import { setExplorerRoute } from '../lib/explorerRoute'
import { setStudyKitTool } from '../lib/studyKitRoute'
import { Modal, useToast } from '../components/shell/Shell.jsx'
import { useGuestGate } from '../lib/guestGate'
import { useFeatureFlags } from '../lib/featureFlags'
import { openComingSoon } from '../lib/comingSoon'
import { ComingSoonBadge } from '../components/FeatureGate'
import WordListModal from '../components/WordListModal.jsx'
import { loadBookmarks } from '../lib/vocabProgress'
import './widgets.css'

/* Subject → official CUET syllabus PDF (Google Drive). Download link format:
   https://drive.google.com/uc?export=download&id=<FILE_ID>  */
const SYLLABUS_PDFS = {
  '101': 'https://drive.google.com/uc?export=download&id=1C1jmltXJ15VifOyZyb5qAuEBErdNS6II', // English
  '301': 'https://drive.google.com/uc?export=download&id=1KVhU2DfL6oG7nZ-cbsW5OMGvnr5UcjXO', // Accountancy
  '305': 'https://drive.google.com/uc?export=download&id=1r_dR6PxeSbFDhDuzcudYL7zF2uNTiAXZ', // Business Studies
  '309': 'https://drive.google.com/uc?export=download&id=1hzqAXecH9R7BCPViDT6GHXEFiAqDfYXX', // Economics
  '313': 'https://drive.google.com/uc?export=download&id=1SUHI1AFRJJyOqbimPrd5EvIk-tkszhZ3', // Geography
  '314': 'https://drive.google.com/uc?export=download&id=1QjywXJ9traFttzwvRTNROJkxUpp_ogLY', // History
  '319': 'https://drive.google.com/uc?export=download&id=1pqpJ6uagmyVKSzMebeANnqvuyHqyq5kd', // Mathematics
  '323': 'https://drive.google.com/uc?export=download&id=1P9VVFvw2mFpSWz8ElL63_fTqyIvUCRql', // Political Science
  '324': 'https://drive.google.com/uc?export=download&id=1_KrebM7SYcjDiKVBT0f9gNvl2W40rl9n', // Psychology
  '501': 'https://drive.google.com/uc?export=download&id=1Ma2Ry8AfIVY5DQ9tPxLqK5-PnsYD3uTa', // General Test (General Aptitude Test)
}

/* ── motion helpers (respect prefers-reduced-motion) ── */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = e => setReduced(e.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

function CountUp({ value }) {
  const reduced = usePrefersReducedMotion()
  const [n, setN] = useState(() => (reduced ? value : 0))
  useEffect(() => {
    if (reduced) return
    let raf
    const start = performance.now()
    const dur = 900
    const tick = t => {
      const p = Math.min(1, (t - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, reduced])
  return n.toLocaleString('en-IN')
}

function ProgressRing({ pct, size = 52, stroke = 5 }) {
  const reduced = usePrefersReducedMotion()
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const target = c * (1 - pct / 100)
  const [off, setOff] = useState(() => (reduced ? target : c))
  useEffect(() => {
    if (reduced) return
    const raf = requestAnimationFrame(() => setOff(target))
    return () => cancelAnimationFrame(raf)
  }, [target, reduced])
  return (
    <div className="bt-ring-box" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={pct + '% mastered'}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border)" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--success)" strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: reduced ? 'none' : 'stroke-dashoffset 1s cubic-bezier(.22,.61,.36,1)' }}
        />
      </svg>
      <span className="bt-ring-pct"><CountUp value={pct} />%</span>
    </div>
  )
}

/* ── bento tile cells ── */
function BentoTile({ t, today, onGo }) {
  const I = t.icon
  return (
    <button
      className={'bento-tile tone-' + t.tone + (today ? ' today' : '')}
      onClick={onGo}
      disabled={!t.go && !t.nav}
    >
      <span className={'bt-icon tone-' + t.tone}><I size={19} /></span>
      <span className="bt-label">
        {t.label}
        {t.recommended && <span className="bt-rec"><Sparkles size={10} /> Recommended for you</span>}
      </span>
      {t.ring != null ? (
        <div className="bt-ring-wrap">
          <ProgressRing pct={t.ring} size={34} stroke={3.5} />
          <span className="bt-stat">{t.ringMeta}</span>
        </div>
      ) : t.stat ? (
        <span className="bt-stat"><CountUp value={t.stat.n} /> {t.stat.suffix}</span>
      ) : (
        <span className="bt-stat">{t.statText}</span>
      )}
      {today && <span className="bt-today-tag">Today's focus</span>}
    </button>
  )
}

function FeaturedTile({ t, today, onGo }) {
  const I = t.icon
  return (
    <div
      className={'bento-tile featured tone-' + t.tone + (today ? ' today' : '')}
      role="button"
      tabIndex={0}
      onClick={onGo}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onGo() } }}
    >
      <span className={'bt-icon featured tone-' + t.tone}><I size={22} /></span>
      <span className="bt-main">
        <span className="bt-label">{t.label}</span>
        <span className="bt-sub">{t.sub}</span>
      </span>
      <span className="bt-side">
        <span className="bt-live">{t.live}</span>
        {today && <span className="bt-today-tag">Today's focus</span>}
        <button className="bt-cta" onClick={e => { e.stopPropagation(); onGo() }}>{t.cta} <ArrowRight size={14} /></button>
      </span>
    </div>
  )
}

export function ActivityTile() {
  const [feed, setFeed] = useState([
    { id: 1, icon: CheckCircle2, tone: 'green', t: 'Mock Test #7 completed', when: '2h' },
    { id: 2, icon: Layers, tone: 'blue', t: '12 flashcards mastered', when: '4h' },
    { id: 3, icon: Users, tone: 'purple', t: 'Joined a study room', when: '6h' },
    { id: 4, icon: Flame, tone: 'amber', t: '9-day streak milestone', when: '1d' },
  ])
  useEffect(() => {
    const extra = [
      { icon: Flame, tone: 'amber', t: 'Daily challenge completed', when: 'now' },
      { icon: Trophy, tone: 'green', t: 'Rank moved up to #142', when: 'now' },
      { icon: Video, tone: 'blue', t: 'Watched “National income” lesson', when: 'now' },
    ]
    let i = 0
    const iv = setInterval(() => {
      const e = extra[i % extra.length]
      i += 1
      setFeed(f => [{ ...e, id: Date.now() }, ...f].slice(0, 6))
    }, 9000)
    return () => clearInterval(iv)
  }, [])
  const stats = [
    { icon: Target, tone: 'blue', v: '2/3', l: 'mocks' },
    { icon: TrendingUp, tone: 'green', v: '+4.2%', l: 'accuracy' },
    { icon: Timer, tone: 'purple', v: '6.5h', l: 'studied' },
    { icon: Flame, tone: 'amber', v: '7', l: 'streak' },
  ]
  return (
    <>
      <div className="stat-pills">
        {stats.map(s => {
          const I = s.icon
          return (
            <div className={'stat-pill ' + s.tone} key={s.l}>
              <span className={'sp-ico ' + s.tone}><I size={13} /></span>
              <b>{s.v}</b><span>{s.l}</span>
            </div>
          )
        })}
      </div>
      <div className="feed">
        {feed.map(f => {
          const I = f.icon
          return (
            <div className="feed-row" key={f.id}>
              <span className={'fd-ico ' + f.tone}><I size={14} /></span>
              <span className="fd-t">{f.t}</span>
              <span className="fd-when">{f.when}</span>
            </div>
          )
        })}
      </div>
    </>
  )
}

export function BadgesTile() {
  const badges = [
    { icon: Flame, label: '7-day streak', earned: true, tone: 'amber' },
    { icon: Award, label: 'Mock marathoner', earned: true, tone: 'green' },
    { icon: Zap, label: 'Weak → strong', earned: true, tone: 'purple' },
    { icon: Trophy, label: 'Top 5%', earned: true, tone: 'amber' },
    { icon: Flame, label: '30-day streak', earned: false },
    { icon: Target, label: 'Perfect mock', earned: false },
    { icon: Sparkles, label: 'Scholar', earned: false },
    { icon: Compass, label: 'Explorer', earned: false },
  ]
  const earned = badges.filter(b => b.earned).length
  return (
    <>
      <div className="badge-meta">
        <span className="bm-pill earned"><Award size={12} /> {earned} earned</span>
        <span className="bm-pill locked"><Target size={12} /> {badges.length - earned} to unlock</span>
        <div className="bm-bar"><i style={{ width: (earned / badges.length * 100) + '%' }} /></div>
      </div>
      <div className="badge-grid">
        {badges.map(b => {
          const I = b.icon
          return (
            <button
              className={'badge-cell' + (b.earned ? ' earned ' + b.tone : ' locked')}
              key={b.label}
              onClick={() => alert(b.earned ? `Earned: ${b.label}` : `Locked — ${b.label}: keep going to unlock`)}
            >
              <span className="bd-ring"><I size={20} /></span>
              <span className="bd-label">{b.label}</span>
            </button>
          )
        })}
      </div>
    </>
  )
}

export default function DashboardTiles({ onNavigate }) {
  const { flags } = useFeatureFlags()
  const gate = useGuestGate()
  const toast = useToast()
  const [wlOpen, setWlOpen] = useState(false)
  const [entryCount, setEntryCount] = useState(0)
  const [bmCount, setBmCount] = useState(0)
  const [sylOpen, setSylOpen] = useState(false)
  const [syl, setSyl] = useState([])
  const [curSubj, setCurSubj] = useState(null)

  /* Word list tile: total entries + live bookmark count */
  useEffect(() => {
    let alive = true
    fetchVocabEntries().then(({ data }) => { if (alive) setEntryCount((data || []).length) })
    return () => { alive = false }
  }, [])
  useEffect(() => {
    const bm = loadBookmarks()
    setBmCount(Object.keys(bm.entry || {}).length + Object.keys(bm.question || {}).length)
  }, [wlOpen])

  /* Syllabus — live from Supabase */
  useEffect(() => {
    let alive = true
    fetchAllSyllabus().then(({ data }) => {
      if (alive && data && data.length) {
        const sorted = data.map(s => ({
          ...s,
          sections: (s.sections || []).map(sec => ({
            ...sec,
            topics: [...(sec.topics || [])].sort((a, b) => (a.order_num || 0) - (b.order_num || 0)),
          })).sort((a, b) => (a.order_num || 0) - (b.order_num || 0)),
        }))
        setSyl(sorted); setCurSubj(sorted[0])
      }
    })
    return () => { alive = false }
  }, [])

  const sylSubjCount = syl.length
  const curSubjTopics = curSubj ? (curSubj.sections || []).reduce((s, x) => s + (x.topics?.length || 0), 0) : 0

  const downloadSyllabus = subj => {
    const url = SYLLABUS_PDFS[subj.code]
    if (url) {
      const a = document.createElement('a')
      a.href = url
      a.target = '_blank'
      a.rel = 'noopener'
      document.body.appendChild(a)
      a.click()
      a.remove()
    } else {
      toast('Syllabus PDF link coming soon')
    }
  }

  /* grouped bento: Play / Learn / Plan (data + labels + handlers unchanged) */
  const groups = [
    {
      key: 'play', label: 'Play',
      tiles: [
        { id: 'word-battle', label: 'Word battle', tone: 'blue', icon: Swords, featured: true, sub: '5 rounds today · 1v1 vocabulary duel', live: '3 wins today', cta: 'Find opponent', gate: { feature: 'Word Battle', action: 'find an opponent' }, go: () => onNavigate('chill') },
      ],
    },
    {
      key: 'learn', label: 'Learn',
      tiles: [
        { id: 'word-list', label: 'Word list', tone: 'blue', icon: List, stat: { n: entryCount || bmCount, suffix: bmCount > 0 ? 'words · ' + bmCount + ' ★' : 'words' }, go: () => setWlOpen(true) },
        { id: 'flashcards', label: 'Flashcards', tone: 'green', icon: Layers, ring: 46, ringMeta: '230/500 mastered', recommended: true, gate: { feature: 'Flashcards', action: 'flip your cards' }, go: () => { setStudyKitTool('flashcards'); onNavigate('studykit') } },
        { id: 'syllabus', label: 'Syllabus', tone: 'blue', icon: FileText, stat: { n: sylSubjCount || 19, suffix: 'subjects' }, go: () => setSylOpen(true) },
      ],
    },
    {
      key: 'plan', label: 'Plan',
      tiles: [
        { id: 'cutoffs', label: 'Cutoffs', tone: 'amber', icon: BarChart3, statText: '2025-26 data', go: () => { setExplorerRoute('/cutoffs'); onNavigate('explorer') } },
        { id: 'eligibility', label: 'Eligibility', tone: 'green', icon: ListChecks, statText: 'check your course', go: () => { setExplorerRoute('/subject-combination'); onNavigate('explorer') } },
        { id: 'previous-year-questions', label: 'Previous Year Questions', tone: 'blue', icon: Files, stat: { n: 26, suffix: 'papers' }, gate: { feature: 'Previous Year Questions', action: 'attempt a paper' }, go: () => { setStudyKitTool('pyqs'); onNavigate('studykit') } },
      ],
    },
  ]

  /* feature flags: hidden tiles disappear; coming_soon tiles render locked */
  const visibleGroups = groups
    .map(g => ({ ...g, tiles: g.tiles.filter(t => (flags['dashboard.' + t.id] || 'live') !== 'hidden') }))
    .filter(g => g.tiles.length)
  const flat = visibleGroups.flatMap(g => g.tiles)
  const todayId = flat[new Date().getDate() % flat.length].id

  const handle = t => {
    if ((flags['dashboard.' + t.id] || 'live') === 'coming_soon') { openComingSoon(t.label); return }
    const run = () => { if (t.go) t.go(); else if (t.nav && onNavigate) onNavigate(t.nav) }
    if (t.gate) gate(t.gate.feature, t.gate.action, run)
    else run()
  }

  return (
    <section className="tile green open">
      <div className="tile-head">
        <span className="tile-ico green"><Layers size={16} /></span>
        <b>📚 Practice &amp; resources</b>
        <span className="tile-count green">{flat.length}</span>
      </div>
      <div className="tile-body">
        {visibleGroups.map(g => (
          <div className="bento-group" key={g.key}>
            <span className="bento-group-label">{g.label}</span>
            <div className="bento-grid">
              {g.tiles.map(t => {
                const today = t.id === todayId
                return t.featured
                  ? <FeaturedTile key={t.id} t={t} today={today} onGo={() => handle(t)} />
                  : <BentoTile key={t.id} t={t} today={today} onGo={() => handle(t)} />
              })}
            </div>
          </div>
        ))}
      </div>
      <Modal open={wlOpen} onClose={() => setWlOpen(false)} wide>
        <WordListModal onClose={() => setWlOpen(false)} />
      </Modal>
      <Modal open={sylOpen} onClose={() => setSylOpen(false)} title="CUET Syllabus" wide>
        {syl.length ? (
          <div className="syl-wrap">
            <div className="syl-subs">
              {syl.map(s => (
                <button key={s.id} className={'syl-sub' + (curSubj?.id === s.id ? ' on' : '')} onClick={() => setCurSubj(s)}>{s.name}</button>
              ))}
            </div>
            {curSubj && (
              <>
                <div className="syl-head">
                  <span className="syl-badge">{curSubj.name} · CUET {curSubj.code}</span>
                  <span className="syl-meta">{curSubj.sections?.length || 0} sections · {curSubjTopics} topics</span>
                  <button className="syl-pdf" onClick={() => downloadSyllabus(curSubj)}>
                    <Download size={16} /> Download PDF
                  </button>
                </div>
                <div className="syl-secs">
                  {(curSubj.sections || []).map((sec, i) => (
                    <div className="syl-sec" key={sec.id}>
                      <div className="syl-sec-head">
                        <span className="syl-sec-num">{String(i + 1).padStart(2, '0')}</span>
                        <span className="syl-sec-name">{sec.name}</span>
                        <span className="syl-sec-count">{sec.topics?.length || 0} topics</span>
                      </div>
                      <div className="syl-topics">
                        {(sec.topics || []).map((t, j) => (
                          <span className="syl-topic" key={t.id}><i>{i + 1}.{j + 1}</i>{t.name}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <p className="muted-empty">Loading syllabus…</p>
        )}
      </Modal>
    </section>
  )
}