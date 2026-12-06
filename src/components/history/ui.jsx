import { sanitize } from '../../lib/historyNotes'

/* Inline content is authored with <strong>/<em>/<br> only — everything else is
   stripped, so rendering it through the allow-list sanitiser is safe. */
export function Rich({ html, as: Tag = 'span', className }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: sanitize(html) }} />
}

const IMP_LABEL = { high: 'HIGH', medium: 'MED', low: 'LOW' }

export function ImpBadge({ level }) {
  return <span className={'hn-badge hn-badge-' + (level || 'medium')}>{IMP_LABEL[level] || 'MED'}</span>
}

export function DiffPill({ level }) {
  const l = String(level || '').toLowerCase()
  const tone = l === 'easy' ? 'easy' : l === 'hard' ? 'hard' : 'medium'
  return <span className={'hn-diff hn-diff-' + tone}>{l ? l[0].toUpperCase() + l.slice(1) : 'Medium'}</span>
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="hn-tabs" role="tablist">
      {tabs.map(t => (
        <button key={t.id} role="tab" aria-selected={value === t.id}
          className={'hn-tab' + (value === t.id ? ' on' : '')}
          onClick={() => onChange(t.id)}>{t.label}</button>
      ))}
    </div>
  )
}
