/* ── Feature access control: the canonical inventory + offline defaults ──
   Every user-facing feature has exactly one status:
     live        → visible and usable
     hidden      → not rendered anywhere; its page/route redirects to Dashboard
     coming_soon → visible but locked (badge + disabled, "Coming soon" message)

   This file is the fallback when Supabase cannot be reached — the app must
   never blank out because a flag fetch failed. Supabase `feature_flags` is the
   live source of truth and is what the /admin panel writes to.
   Keep both in sync: same keys, same labels. */

export const FLAG_STATUS = ['live', 'hidden', 'coming_soon']

export const STATUS_LABEL = {
  live: 'Live',
  hidden: 'Hidden',
  coming_soon: 'Coming soon',
}

export const FEATURE_DEFAULTS = [
  /* ── Pages (sidebar / mobile bottom nav) ── */
  { key: 'page.studykit', label: 'Study Kit', area: 'Pages', where: 'Sidebar + bottom nav', status: 'live', order: 10 },
  { key: 'page.analysis', label: 'Analysis', area: 'Pages', where: 'Sidebar + bottom nav', status: 'live', order: 20 },
  { key: 'page.chill', label: 'Chill Zone', area: 'Pages', where: 'Sidebar', status: 'live', order: 30 },
  { key: 'page.explorer', label: 'DU Admissions Explorer', area: 'Pages', where: 'Sidebar + bottom nav', status: 'live', order: 40 },
  { key: 'page.profile', label: 'Profile & Settings', area: 'Pages', where: 'Sidebar + user menu', status: 'live', order: 50 },
  { key: 'page.admin', label: 'Admin panel', area: 'Pages', where: 'Sidebar (admins only)', status: 'live', order: 90 },

  /* ── Study Kit tools (in-page cards) ── */
  { key: 'studykit.notes', label: 'Notes', area: 'Study Kit', where: 'Tool card', status: 'live', order: 110 },
  { key: 'studykit.flashcards', label: 'Flashcards', area: 'Study Kit', where: 'Tool card + dashboard tile', status: 'live', order: 120 },
  { key: 'studykit.quizzes', label: '5-Minute Quick Quizzes', area: 'Study Kit', where: 'Tool card', status: 'live', order: 130 },
  { key: 'studykit.mocks', label: 'Mock Tests', area: 'Study Kit', where: 'Tool card', status: 'live', order: 140 },
  { key: 'studykit.pyqs', label: 'Previous Year Questions', area: 'Study Kit', where: 'Tool card + dashboard tile', status: 'live', order: 150 },
  { key: 'studykit.cheats', label: 'Cheat Sheets', area: 'Study Kit', where: 'Tool card', status: 'live', order: 160 },
  { key: 'studykit.videos', label: 'Video lectures', area: 'Study Kit', where: 'Tool card', status: 'hidden', order: 170 },
  { key: 'studykit.ncert', label: 'Marked NCERT', area: 'Study Kit', where: 'Tool card', status: 'hidden', order: 180 },

  /* ── DU Admissions Explorer tabs ── */
  { key: 'explorer.cutoffs', label: 'Cutoffs & Seats', area: 'DU Explorer', where: 'Explorer tab', status: 'live', order: 210 },
  { key: 'explorer.colleges', label: 'Colleges & Rankings', area: 'DU Explorer', where: 'Explorer tab', status: 'live', order: 220 },
  { key: 'explorer.quota', label: 'Sports & ECA Quota', area: 'DU Explorer', where: 'Explorer tab', status: 'live', order: 230 },
  { key: 'explorer.subject-combination', label: 'Subject Combination (eligibility)', area: 'DU Explorer', where: 'Explorer tab', status: 'live', order: 240 },
  { key: 'explorer.preference-sheet', label: 'Preference Sheet', area: 'DU Explorer', where: 'Explorer tab', status: 'live', order: 250 },

  /* ── Dashboard widgets / CTAs ── */
  { key: 'dashboard.word-battle', label: 'Word Battle', area: 'Dashboard', where: 'Widget tile', status: 'live', order: 310 },
  { key: 'dashboard.word-list', label: 'Word list', area: 'Dashboard', where: 'Widget tile', status: 'live', order: 320 },
  { key: 'dashboard.syllabus', label: 'Syllabus', area: 'Dashboard', where: 'Widget tile', status: 'live', order: 330 },
  { key: 'dashboard.all-india-mock', label: 'All India Mock (registration)', area: 'Dashboard', where: 'Hero banner CTA', status: 'coming_soon', order: 340 },
]

export const DEFAULT_STATUS = Object.fromEntries(FEATURE_DEFAULTS.map(f => [f.key, f.status]))

/* label lookup for badges/screens */
export const FEATURE_LABEL = Object.fromEntries(FEATURE_DEFAULTS.map(f => [f.key, f.label]))
