/* ── Feature gating UI ──
   ComingSoonModal  : the "Coming soon" dialog (opened from any locked surface)
   ComingSoonBadge  : the small chip rendered next to a locked feature
   ComingSoonPanel  : full-surface lock screen for a locked route
   FeatureGate      : wrapper that hides (hidden) or locks (coming_soon) children
*/
import { Sparkles, X, Lock } from 'lucide-react'
import { useComingSoon } from '../lib/comingSoon'
import { useFeatureFlag, useFeatureGate, isFeatureLocked, setAdminPreview } from '../lib/featureFlags'
import { useIsAdmin } from '../lib/admin'
import { FEATURE_LABEL } from '../config/features'
import './comingSoon.css'

export function ComingSoonBadge({ small = false }) {
  return <span className={'csn-badge' + (small ? ' sm' : '')}>Coming soon</span>
}

export function ComingSoonModal() {
  const { label, close } = useComingSoon()
  if (!label) return null
  return (
    <div className="csn-scrim" onClick={close}>
      <div className="csn-card" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Coming soon">
        <button className="csn-x" onClick={close} aria-label="Close"><X size={18} /></button>
        <span className="csn-ico"><Sparkles size={20} /></span>
        <ComingSoonBadge />
        <h2>{label} is coming soon</h2>
        <p>We are still building this one. It will appear here the moment it is ready — nothing to do on your side.</p>
        <button className="csn-ok" onClick={close}>Got it</button>
      </div>
    </div>
  )
}

export function ComingSoonPanel({ label, note }) {
  return (
    <div className="csn-panel">
      <span className="csn-ico big"><Lock size={24} /></span>
      <ComingSoonBadge />
      <h3>{label} is coming soon</h3>
      <p>{note || 'This feature is being finished. Check back in a little while.'}</p>
    </div>
  )
}

/* Renders children only when the feature is live (admins previewing still see it). */
export function FeatureGate({ flag, children, panelNote }) {
  const gate = useFeatureGate(flag)
  if (gate.blocked) return null
  if (gate.locked) return <ComingSoonPanel label={FEATURE_LABEL[flag] || flag} note={panelNote} />
  return children
}

/* Tiny chip marking a feature the admin can see but users cannot. */
export function AdminFlagChip({ status, small = false }) {
  if (!status || status === 'live') return null
  return (
    <span className={'adm-chip ' + status + (small ? ' sm' : '')}>
      {status === 'hidden' ? 'Hidden' : 'Coming soon'}
    </span>
  )
}

/* The strip an admin sees while looking at a feature users can't reach yet. */
export function AdminPreviewBar({ label, status, where = 'this feature' }) {
  const { admin, checked } = useIsAdmin()
  if (!checked || !admin) return null
  const word = status === 'hidden' ? 'Hidden' : 'Coming soon'
  return (
    <div className={'adm-bar ' + status} role="status">
      <span className="adm-bar-dot" aria-hidden="true" />
      <b>Admin preview</b>
      <span className="adm-bar-txt">
        {label} is <b>{word}</b> for users — {where} is visible to you only.
      </span>
      <button className="adm-bar-btn" onClick={() => setAdminPreview(false)}>See as user</button>
    </div>
  )
}

export { isFeatureLocked }
