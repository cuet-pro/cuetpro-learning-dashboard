import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  LayoutDashboard, GraduationCap, BarChart3, Compass, Settings, Coffee,
  Search, Sun, Moon, Bell, Menu, X, PanelLeftClose, PanelLeftOpen, ChevronDown,
  User, Crown, HelpCircle, LogOut, CircleCheck, CircleAlert, Info, ShieldCheck,
} from 'lucide-react'
import { useProfile } from '../../lib/profile'
import { signOut, exitGuest } from '../../lib/auth'
import { useFeatureFlags, gateOf } from '../../lib/featureFlags'
import { useIsAdmin } from '../../lib/admin'
import { openComingSoon } from '../../lib/comingSoon'
import { ComingSoonBadge, AdminFlagChip } from '../FeatureGate'
import './shell.css'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'studykit', label: 'Study Kit', icon: GraduationCap },
  { id: 'analysis', label: 'Analysis', icon: BarChart3 },
  { id: 'chill', label: 'Chill Zone', icon: Coffee },
  { id: 'explorer', label: 'DU Explorer', icon: Compass },
  { id: 'admin', label: 'Admin panel', icon: ShieldCheck },
  { id: 'profile', label: 'Profile & Settings', icon: Settings },
]
const PRIMARY_NAV = ['dashboard', 'studykit', 'analysis', 'profile', 'explorer']

/* ── theme ── */
function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('cp_theme') || 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('cp_theme', theme)
  }, [theme])
  return [theme, setTheme]
}

/* ── Sidebar ── */
function Sidebar({ active, onNavigate, guest, rail, setRail, open, setOpen }) {
  const [profile] = useProfile()
  const { flags } = useFeatureFlags()
  const { admin } = useIsAdmin()
  /* hidden features vanish from the nav; coming_soon stays visible but locked;
     the Admin item only exists for allowlisted admins */
  const items = NAV
    .filter(n => n.id !== 'profile')
    .filter(n => !gateOf('page.' + n.id).blocked)
    .filter(n => n.id !== 'admin' || admin)
  const profileGate = gateOf('page.profile')
  const initials = guest ? 'G' : (profile.name || 'CUET Pro').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase()
  return (
    <>
      {open && <button className="scrim" onClick={() => setOpen(false)} aria-label="Close menu" />}
      <aside className={'side' + (rail ? ' rail' : '') + (open ? ' open' : '')}>
        <div className="side-logo">
          <span className="side-logo-mark">CP</span>
          <span className="side-logo-name">CUET Pro</span>
        </div>
        <nav className="side-nav">
          {items.map(({ id, label, icon: Icon }) => {
            const gate = gateOf('page.' + id)
            const locked = gate.locked
            return (
              <button
                key={id}
                className={'side-item' + (active === id ? ' active' : '') + (locked ? ' locked' : '') + (gate.preview ? ' admin-preview' : '')}
                onClick={() => { if (locked) { openComingSoon(label); return } onNavigate(id); setOpen(false) }}
                title={locked ? label + ' — coming soon' : gate.preview ? `${label} — ${gate.status === 'hidden' ? 'hidden' : 'coming soon'} for users (admin preview)` : label}
                aria-disabled={locked}
              >
                <Icon size={19} strokeWidth={1.8} className="s-ico" />
                <span className="s-label">{label}</span>
                {locked && <ComingSoonBadge small />}
                {gate.preview && <AdminFlagChip status={gate.status} small />}
              </button>
            )
          })}
        </nav>
        <div className="side-foot">
          {!profileGate.blocked && (
          <button
            className={'side-user' + (active === 'profile' ? ' active' : '')}
            onClick={() => {
              if (profileGate.locked) { openComingSoon('Profile & Settings'); return }
              onNavigate('profile'); setOpen(false)
            }}
            title="Profile & settings"
            aria-label="Open profile and settings"
          >
            <span className="side-user-av">{initials}</span>
            <span className="side-user-txt">
              <b>{guest ? 'Guest' : profile.name}</b>
              <span>{guest ? 'Browse as guest' : (profile.stream ? 'CUET 2027 · ' + profile.stream : 'CUET 2027')}</span>
            </span>
            <Settings size={16} strokeWidth={1.9} className="side-user-gear" />
          </button>
          )}
          <button
            className="side-collapse"
            onClick={() => setRail(!rail)}
            title={rail ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label="Toggle sidebar width"
          >
            {rail ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
          </button>
        </div>
      </aside>
    </>
  )
}

/* ── Notifications (empty state only — no notification source in the app yet) ── */
function NotificationsPanel({ onClose }) {
  const items = []
  return (
    <div className="dd" onClick={e => e.stopPropagation()}>
      <div className="dd-head">Notifications</div>
      {items.length === 0 ? (
        <div className="dd-empty">You're all caught up — no new notifications.</div>
      ) : (
        items.map(i => (
          <button key={i.k} className="dd-item" onClick={onClose}><CircleAlert size={15} style={{ color: 'var(--warning)' }} />{i.label}</button>
        ))
      )}
    </div>
  )
}

function Dropdown({ onClose, children }) {
  useEffect(() => {
    const h = () => onClose()
    document.addEventListener('click', h)
    return () => document.removeEventListener('click', h)
  }, [onClose])
  return <>{children}</>
}

/* ── Topbar ── */
function Topbar({ onNavigate, setMenuOpen, theme, setTheme, guest }) {
  const [profile] = useProfile()
  const initials = guest ? 'G' : (profile.name || 'CUET Pro').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase()
  const [dd, setDd] = useState(null) // 'bell' | 'user'
  const closeDd = useCallback(() => setDd(null), [])
  const go = id => { onNavigate(id); closeDd() }
  return (
    <header className="topbar">
      <button className="tb-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={19} /></button>
      <div className="tb-search"><Search size={15} /><input placeholder="Search topics, tools, colleges…" onKeyDown={e => { if (e.key === 'Enter') e.target.blur() }} /></div>
      <div className="tb-spacer" />
      <button className="tb-icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme" title="Toggle theme">
        {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
      </button>
      <div style={{ position: 'relative' }}>
        <button className="tb-icon" onClick={e => { e.stopPropagation(); setDd(dd === 'bell' ? null : 'bell') }} aria-label="Notifications">
          <Bell size={17} />
          <i className="tb-dot" />
        </button>
        {dd === 'bell' && <Dropdown onClose={closeDd}><NotificationsPanel onClose={closeDd} /></Dropdown>}
      </div>
      <div style={{ position: 'relative' }}>
        <button className="tb-user" onClick={e => { e.stopPropagation(); setDd(dd === 'user' ? null : 'user') }}>
          <span className="tb-user-av">{initials}</span>
          <b>{guest ? 'Guest' : (profile.name || 'CUET Pro').split(' ')[0]}</b>
          <ChevronDown size={14} />
        </button>
        {dd === 'user' && (
          <Dropdown onClose={closeDd}>
            <div className="dd">
              <button className="dd-item" onClick={() => go('profile')}><User size={15} />Profile &amp; Settings</button>
              {!guest && <button className="dd-item" onClick={() => alert('Deep-link → Upgrade plan')}><Crown size={15} />Upgrade to Pro</button>}
              {!guest && <button className="dd-item" onClick={() => alert('Deep-link → Help centre')}><HelpCircle size={15} />Help &amp; support</button>}
              <div className="dd-div" />
              {guest
                ? <button className="dd-item" onClick={() => { closeDd(); exitGuest() }}><LogOut size={15} />Sign in</button>
                : <button className="dd-item danger" onClick={signOut}><LogOut size={15} />Sign out</button>}
            </div>
          </Dropdown>
        )}
      </div>
    </header>
  )
}

/* ── Bottom nav (mobile) ── */
function BottomNav({ active, onNavigate }) {
  const { flags } = useFeatureFlags()
  return (
    <nav className="bottom-nav">
      {PRIMARY_NAV.filter(id => !gateOf('page.' + id).blocked).map(id => {
        const item = NAV.find(n => n.id === id)
        const Icon = item.icon
        const locked = gateOf('page.' + id).locked
        return (
          <button key={id} className={'bn-item' + (active === id ? ' active' : '') + (locked ? ' locked' : '')}
            onClick={() => { if (locked) { openComingSoon(item.label); return } onNavigate(id) }}>
            <span className="bn-ico"><Icon size={19} /></span>
            {item.label.split(' ')[0]}
          </button>
        )
      })}
    </nav>
  )
}

/* ── Toast system ── */
const ToastCtx = createContext(() => {})
// oxlint-disable-next-line react/only-export-components
export const useToast = () => useContext(ToastCtx)
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const toast = useCallback((msg, type = 'info', sub) => {
    const id = Date.now() + Math.random()
    setToasts(t => [...t, { id, msg, type, sub }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3800)
  }, [])
  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className="toast-view">
        {toasts.map(t => (
          <div key={t.id} className={'toast ' + t.type}>
            {t.type === 'success' ? <CircleCheck size={16} style={{ color: 'var(--success)', flexShrink: 0, marginTop: 1 }} />
              : t.type === 'error' ? <CircleAlert size={16} style={{ color: 'var(--error)', flexShrink: 0, marginTop: 1 }} />
                : <Info size={16} style={{ color: 'var(--info)', flexShrink: 0, marginTop: 1 }} />}
            <div><b>{t.msg}</b>{t.sub && <span>{t.sub}</span>}</div>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

/* ── Modal ── */
export function Modal({ open, onClose, title, children, footer, wide }) {
  useEffect(() => {
    if (!open) return
    const h = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [open, onClose])
  if (!open) return null
  return createPortal(
    <div className="modal-scrim" onClick={onClose}>
      <div className={'modal' + (wide ? ' wide' : '')} onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-x" onClick={onClose} aria-label="Close"><X size={16} /></button>
        {title && <h3>{title}</h3>}
        {children}
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>,
    document.body
  )
}

/* ── App shell ── */
export default function AppShell({ page, onNavigate, guest, children }) {
  const [rail, setRail] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useTheme()

  /* Guests browse freely, but Analysis + Profile are login walls → exit to Auth. */
  const go = id => {
    if (guest && (id === 'analysis' || id === 'profile')) exitGuest()
    else onNavigate(id)
  }

  return (
    <div className={'shell' + (rail ? ' rail' : '')}>
      <Sidebar active={page} onNavigate={go} guest={guest} rail={rail} setRail={setRail} open={menuOpen} setOpen={setMenuOpen} />
      <div className="shell-main">
        <Topbar onNavigate={go} setMenuOpen={setMenuOpen} theme={theme} setTheme={setTheme} guest={guest} />
        {children}
      </div>
      <BottomNav active={page} onNavigate={go} />
    </div>
  )
}
