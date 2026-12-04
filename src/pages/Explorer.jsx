import { lazy, Suspense, useEffect, useState } from 'react'
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom'
import {
  Compass, Table2, Building2, Trophy, ListChecks, ClipboardList,
} from 'lucide-react'
import { useProfile, dreamCollegeShort } from '../lib/profile'
import { getExplorerRoute } from '../lib/explorerRoute'
import { useFeatureFlags, gateOf } from '../lib/featureFlags'
import { openComingSoon } from '../lib/comingSoon'
import { ComingSoonBadge, AdminFlagChip } from '../components/FeatureGate'
import './explorer.css'

const Cutoffs = lazy(() => import('../explorer/pages/Cutoffs').then(m => ({ default: m.Cutoffs })))
const CollegeExplorer = lazy(() => import('../explorer/pages/CollegeExplorer').then(m => ({ default: m.CollegeExplorer })))
const CollegeDetail = lazy(() => import('../explorer/pages/CollegeDetail').then(m => ({ default: m.CollegeDetail })))
const Quota = lazy(() => import('../explorer/pages/Quota').then(m => ({ default: m.Quota })))
const SubjectCombination = lazy(() => import('../explorer/pages/SubjectCombination').then(m => ({ default: m.SubjectCombination })))
const PreferenceSheet = lazy(() => import('../explorer/pages/PreferenceSheet').then(m => ({ default: m.PreferenceSheet })))

/* DU Admissions Explorer — a native module of the dashboard.
   The pages, data and score engine were merged in from cuet-pro/Cuet-pro-du
   (src/explorer/**) and render inside the dashboard's own frame: page header,
   stat tiles and tab strip. No iframe, no second theme, no separate deploy. */

const EXPLORER_TABS = [
  { id: 'cutoffs', label: 'Cutoffs & Seats', route: '/cutoffs', icon: Table2, Page: Cutoffs },
  { id: 'colleges', label: 'Colleges & Rankings', route: '/colleges', icon: Building2, Page: CollegeExplorer },
  { id: 'quota', label: 'Sports & ECA', route: '/quota', icon: Trophy, Page: Quota },
  { id: 'subject-combination', label: 'Subject Combination', route: '/subject-combination', icon: ListChecks, Page: SubjectCombination },
  { id: 'preference-sheet', label: 'Preference Sheet', route: '/preference-sheet', icon: ClipboardList, Page: PreferenceSheet },
]

const STATS = [
  { label: 'Programs', value: '225' },
  { label: 'Colleges', value: '69' },
  { label: 'Seats', value: '71,088' },
  { label: 'Categories', value: '6' },
]

function initialTab() {
  try {
    const t = new URLSearchParams(window.location.search).get('tab')
    if (EXPLORER_TABS.some(x => x.id === t)) return t
  } catch { /* ignore */ }
  /* Dashboard tiles (Widgets → Cutoffs / Eligibility) stash the target route in
     explorerRoute.js before navigating. Without this the tile always landed on
     the default Cutoffs tab, so "Eligibility" looked like a dead button. */
  const pending = getExplorerRoute()
  if (pending && pending !== '/') {
    const hit = EXPLORER_TABS.find(x => pending.startsWith(x.route))
    if (hit) return hit.id
  }
  return 'cutoffs'
}

export default function Explorer() {
  const [profile] = useProfile()
  const [tab, setTab] = useState(initialTab)
  const { flags } = useFeatureFlags()

  /* hidden tabs disappear; coming_soon stays but is locked */
  const visibleTabs = EXPLORER_TABS.filter(t => !gateOf('explorer.' + t.id).blocked)
  const active = EXPLORER_TABS.find(t => t.id === tab) || EXPLORER_TABS[0]

  /* if the active tab gets hidden by an admin, fall back to the first visible one */
  useEffect(() => {
    if (gateOf('explorer.' + tab).blocked && visibleTabs[0]) setTab(visibleTabs[0].id)
  }, [flags, tab, visibleTabs])

  /* reflect the active tab in the dashboard URL (?tab=) so refresh + back work */
  useEffect(() => {
    try {
      const url = new URL(window.location.href)
      if (tab === 'cutoffs') url.searchParams.delete('tab')
      else url.searchParams.set('tab', tab)
      window.history.replaceState(null, '', url)
    } catch { /* ignore */ }
  }, [tab])

  return (
    <div className="page du-page">
      <header className="page-head">
        <span className="page-head-ico"><Compass size={20} /></span>
        <div className="page-head-t">
          <h1>DU Admissions Explorer</h1>
          <p>Cutoffs, seats and colleges for DU admissions through CSAS.</p>
        </div>
      </header>

      <div className="du-headblock">
        <div className="du-headblock-t">
          <span className="du-chip">CSAS 2026 · Official seat matrix</span>
          {profile.dreamCollege && (
            <span className="du-target-chip">Your target: {dreamCollegeShort(profile.dreamCollege)}</span>
          )}
        </div>
        <div className="metric-strip">
          {STATS.map(s => (
            <div className="metric-card" key={s.label}>
              <span className="metric-label">{s.label}</span>
              <b className="metric-value">{s.value}</b>
            </div>
          ))}
        </div>
      </div>

      <div className="an-tabs du-tabs">
        {visibleTabs.map(t => {
          const locked = gateOf('explorer.' + t.id).locked
          return (
            <button key={t.id} className={tab === t.id ? 'on' : ''}
              onClick={() => { if (locked) { openComingSoon(t.label); return } setTab(t.id) }}>
              <t.icon size={14} /> {t.label}
              {locked && <ComingSoonBadge small />}
              {gateOf('explorer.' + t.id).preview && <AdminFlagChip status={gateOf('explorer.' + t.id).status} small />}
            </button>
          )
        })}
      </div>

      {/* one router per tab keeps each module's internal navigation (college
          detail, view toggles) working without touching the dashboard URL */}
      <div className="du-native">
        <Suspense fallback={<div className="du-loading" role="status">Loading Explorer…</div>}>
          <MemoryRouter key={active.id} initialEntries={[active.route]}>
            <Routes>
              {EXPLORER_TABS.map(t => (
                <Route key={t.id} path={t.route} element={<t.Page />} />
              ))}
              <Route path="/college/:id" element={<CollegeDetail />} />
              <Route path="*" element={<Navigate to={active.route} replace />} />
            </Routes>
          </MemoryRouter>
        </Suspense>
      </div>

      <p className="du-attribution">Data compiled by DU Toppers · CSAS 2026 official seat matrix</p>
    </div>
  )
}
