/* ── Admin panel — feature access control ──
   Only reachable by an allowlisted admin email (VITE_ADMIN_EMAILS or the
   `admin_emails` table). Every change writes straight to Supabase
   `feature_flags`; the flag store refetches so the current session picks it up
   immediately. No per-user targeting, no scheduling, no analytics. */
import { useEffect, useMemo, useState } from 'react'
import { Search, ShieldCheck, RefreshCw, Check, AlertTriangle, X, Eye, EyeOff, ArrowUpRight } from 'lucide-react'
import { useIsAdmin } from '../lib/admin'
import { useFeatureFlags, setFeatureStatus, defaultRows, getAdminPreview, setAdminPreview } from '../lib/featureFlags'
import { setStudyKitTool } from '../lib/studyKitRoute'
import { setExplorerRoute } from '../lib/explorerRoute'
import { STATUS_LABEL, FLAG_STATUS } from '../config/features'
import { useToast } from '../components/shell/Shell'
import './admin.css'

/* where a feature lives, so the panel can jump straight into it */
const EXPLORER_ROUTE = {
  cutoffs: '/cutoffs', colleges: '/colleges', quota: '/quota',
  'subject-combination': '/subject-combination', 'preference-sheet': '/preference-sheet',
}

function previewTarget(key) {
  if (key.startsWith('page.')) {
    const page = key.slice(5)
    return page === 'admin' ? null : { page }
  }
  if (key.startsWith('studykit.')) return { page: 'studykit', tool: key.slice(9) }
  if (key.startsWith('explorer.')) return { page: 'explorer', tab: key.slice(9) }
  if (key.startsWith('dashboard.')) return { page: 'dashboard' }
  return null
}

function fmt(ts) {
  if (!ts) return '—'
  try {
    return new Date(ts).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
  } catch { return '—' }
}

export default function Admin({ onNavigate }) {
  const toast = useToast()
  const { admin, checked, email } = useIsAdmin()
  const { rows, reload } = useFeatureFlags()
  const [q, setQ] = useState('')
  const [busy, setBusy] = useState(null)
  const [preview, setPreview] = useState(getAdminPreview())

  /* non-admins never stay here — checked on entering the route */
  useEffect(() => {
    if (checked && !admin) onNavigate('dashboard')
  }, [checked, admin, onNavigate])

  const list = rows && rows.length ? rows : defaultRows()

  const groups = useMemo(() => {
    const ql = q.trim().toLowerCase()
    const filtered = list.filter(r =>
      !ql || r.label.toLowerCase().includes(ql) || r.key.toLowerCase().includes(ql) || (r.area || '').toLowerCase().includes(ql))
    const byArea = new Map()
    for (const r of filtered) {
      const area = r.area || 'Other'
      if (!byArea.has(area)) byArea.set(area, [])
      byArea.get(area).push(r)
    }
    return [...byArea.entries()]
  }, [list, q])

  if (!checked) return <div className="ad-loading"><span className="ad-spinner" /> Checking access…</div>
  if (!admin) {
    return (
      <div className="ad-denied">
        <AlertTriangle size={22} />
        <h3>Admin access only</h3>
        <p>{email ? `${email} is not on the admin allowlist.` : 'Sign in with an admin account.'}</p>
      </div>
    )
  }

  const change = async (row, status) => {
    if (status === row.status) return
    setBusy(row.key)
    const { error } = await setFeatureStatus(row.key, status)
    setBusy(null)
    if (error) toast?.('Could not save — ' + (error.message || 'try again'))
    else toast?.(`${row.label} → ${STATUS_LABEL[status]}`)
  }

  const counts = list.reduce((acc, r) => { acc[r.status] = (acc[r.status] || 0) + 1; return acc }, {})

  return (
    <div className="ad">
      <header className="ad-head">
        <div>
          <h2><ShieldCheck size={18} /> Feature access</h2>
          <p>{list.length} features · {counts.live || 0} live · {counts.coming_soon || 0} coming soon · {counts.hidden || 0} hidden</p>
        </div>
        <div className="ad-tools">
          <button
            className={'ad-preview-toggle' + (preview ? ' on' : '')}
            onClick={() => { const next = !preview; setPreview(next); setAdminPreview(next) }}
            title={preview ? 'You can open hidden / coming-soon features' : 'You see exactly what users see'}
          >
            {preview ? <Eye size={15} /> : <EyeOff size={15} />}
            <span>{preview ? 'Admin preview on' : 'Preview off'}</span>
          </button>
          <div className="ad-search">
            <Search size={15} />
            <input placeholder="Search features…" value={q} onChange={e => setQ(e.target.value)} />
            {q && <button onClick={() => setQ('')} aria-label="Clear"><X size={14} /></button>}
          </div>
          <button className="ad-refresh" onClick={() => reload()} title="Reload flags"><RefreshCw size={15} /></button>
        </div>
      </header>

      {groups.map(([area, items]) => (
        <section key={area} className="ad-group">
          <h3>{area}<em>{items.length}</em></h3>
          <div className="ad-rows">
            {items.map(r => (
              <div key={r.key} className={'ad-row st-' + r.status}>
                <div className="ad-info">
                  <b>{r.label}</b>
                  <span className="ad-where">{r.where_it_appears || '—'}</span>
                  <code>{r.key}</code>
                </div>
                <div className="ad-status">
                  {FLAG_STATUS.map(s => (
                    <button
                      key={s}
                      className={'ad-seg' + (r.status === s ? ' on ' + s : '')}
                      disabled={busy === r.key}
                      onClick={() => change(r, s)}
                    >
                      {r.status === s && <Check size={12} />}{STATUS_LABEL[s]}
                    </button>
                  ))}
                </div>
                {r.status !== 'live' && (() => {
                  const t = previewTarget(r.key)
                  return t ? (
                    <button
                      className="ad-open"
                      title={`Open ${r.label} — users see it as ${STATUS_LABEL[r.status]}`}
                      onClick={() => {
                        /* opening a dark feature always implies admin preview */
                        if (!preview) { setPreview(true); setAdminPreview(true) }
                        if (t.tool) setStudyKitTool(t.tool)
                        if (t.tab) setExplorerRoute(EXPLORER_ROUTE[t.tab] || '/')
                        onNavigate(t.page)
                      }}
                    >
                      <ArrowUpRight size={13} /> Preview
                    </button>
                  ) : null
                })()}
                <span className="ad-time">{fmt(r.updated_at)}</span>
              </div>
            ))}
          </div>
        </section>
      ))}

      {!groups.length && <p className="ad-empty">No features match “{q}”.</p>}
      <p className="ad-note">Changes are saved immediately and apply on the next load. Hidden features disappear from the nav and redirect to the Dashboard; “Coming soon” features stay visible but locked. You keep access to both while signed in as an admin — use <b>Preview</b> to open one, and the eye switch to check the exact user view.</p>
    </div>
  )
}
