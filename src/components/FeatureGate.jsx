/* ── Feature gating UI ──
   ComingSoonModal  : the "Coming soon" dialog (opened from any locked surface)
   ComingSoonBadge  : the small chip rendered next to a locked feature
   ComingSoonPanel  : full-surface lock screen for a locked route
   FeatureGate      : wrapper that hides (hidden) or locks (coming_soon) children
*/
import { Sparkles, X, Lock } from 'lucide-react'
import { useComingSoon } from '../lib/comingSoon'
import { useFeatureFlag, isFeatureLocked } from '../lib/featureFlags'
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

/* Renders children only when the feature is live. */
export function FeatureGate({ flag, children, panelNote }) {
  const status = useFeatureFlag(flag)
  if (status === 'hidden') return null
  if (status === 'coming_soon') return <ComingSoonPanel label={FEATURE_LABEL[flag] || flag} note={panelNote} />
  return children
}

export { isFeatureLocked }
