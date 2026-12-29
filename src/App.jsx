import { useEffect, useState } from 'react'
import { useAuth } from './lib/auth'
import GuestWall from './components/GuestWall.jsx'
import Dashboard from './pages/Dashboard.jsx'
import StudyKit from './pages/StudyKit.jsx'
import { consumeNotesDeepLink } from './lib/notesProgress.js'
import Analysis from './pages/Analysis.jsx'
import ChillZone from './pages/ChillZone.jsx'
import Explorer from './pages/Explorer.jsx'
import Profile from './pages/Profile.jsx'
import Admin from './pages/Admin.jsx'
import Auth from './pages/Auth.jsx'
import AppShell, { ToastProvider } from './components/shell/Shell.jsx'
import { ComingSoonModal, ComingSoonPanel, AdminPreviewBar } from './components/FeatureGate.jsx'
import { useFeatureGate, setAdminIdentity } from './lib/featureFlags'
import { useIsAdmin } from './lib/admin'
import { FEATURE_LABEL } from './config/features'
import { useExam, endExam } from './lib/examSession'
import { showResult } from './lib/resultStore'
import PyqExam from './pages/PyqExam.jsx'
import './tokens.css'
import './shell.css'
import { startAttemptSync } from './lib/attemptSync'

const PAGES = {
  dashboard: Dashboard,
  studykit: StudyKit,
  analysis: Analysis,
  chill: ChillZone,
  explorer: Explorer,
  profile: Profile,
  admin: Admin,
}

/* Boot into whatever page the URL names — ?ch=analysis must open Analysis, not
   Study Kit. A notes deep link (?ch=studykit&subject=&book=&topic=) still lands
   in Study Kit so a reload / shared link reopens the topic. */
function bootPage() {
  try {
    const q = new URLSearchParams(window.location.search)
    const ch = q.get('ch')
    if (ch && PAGES[ch] && ch !== 'studykit') return ch
    if (ch === 'studykit' || q.get('subject') || q.get('book') || q.get('topic') || q.get('tool')) return 'studykit'
  } catch { /* ignore */ }
  return 'dashboard'
}

export default function App() {
  const exam = useExam()
  const [session, { guest, enterGuest }] = useAuth()
  const [page, setPage] = useState(bootPage)
  const { admin } = useIsAdmin()
  /* tell the flag store who is looking, so admins keep access to dark features */
  useEffect(() => { setAdminIdentity(admin) }, [admin])
  /* flush any queued attempts + import the pre-sync localStorage history once */
  useEffect(() => { startAttemptSync() }, [])
  const pageGate = useFeatureGate('page.' + page)
  const Page = PAGES[page]
  const navigate = p => { consumeNotesDeepLink(); setPage(p) }

  /* route guard: a hidden feature is never rendered — bounce to the Dashboard.
     coming_soon still renders the page shell but with the lock panel below.
     Admins previewing get through, with a banner saying users don't see it. */
  useEffect(() => {
    if (pageGate.blocked && page !== 'dashboard') setPage('dashboard')
  }, [pageGate.blocked, page])

  /* Submit → end the full-screen exam shell and open the analytics page inside
     the normal app shell (under Study Kit). */
  const handleFinish = attempt => {
    showResult(attempt)
    endExam()
    setPage('studykit')
  }

  /* Full-screen exam: hide the shell entirely during an attempt. */
  if (exam) {
    return <PyqExam paper={exam.paper} onFinish={handleFinish} />
  }

  /* Neither session nor guest → full-screen Auth */
  if (!session && !guest) {
    return (
      <ToastProvider>
        <Auth onAuthed={() => setPage(bootPage())} onEnterGuest={enterGuest} />
      </ToastProvider>
    )
  }

  /* Authed (session) or browsing as guest → the shell */
  return (
    <ToastProvider>
      <AppShell guest={guest} page={page} onNavigate={navigate}>
        <main className="shell-main-inner" key={page}>
          {pageGate.locked
            ? <ComingSoonPanel label={FEATURE_LABEL['page.' + page] || page} />
            : (
              <>
                {pageGate.preview && (
                  <AdminPreviewBar
                    label={FEATURE_LABEL['page.' + page] || page}
                    status={pageGate.status}
                    where="this page"
                  />
                )}
                <Page guest={guest} onNavigate={navigate} />
              </>
            )}
        </main>
      </AppShell>
      <GuestWall />
      <ComingSoonModal />
    </ToastProvider>
  )
}