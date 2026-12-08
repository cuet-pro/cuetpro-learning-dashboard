/* Portal-style tab bar (.content-tabbar / .content-tab-btn) so the tab look
   matches the standalone Economics dashboard, icons included. */
export default function EconTabs({ tabs, value, onChange }) {
  return (
    <div className="content-tabbar" role="tablist">
      {tabs.map(t => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={value === t.id}
          className={'content-tab-btn' + (value === t.id ? ' active' : '')}
          onClick={() => onChange(t.id)}
        >
          {t.icon && <svg className="ico ico-sm" aria-hidden="true"><use href={`#ec-i-${t.icon}`} /></svg>}
          {t.label}
        </button>
      ))}
    </div>
  )
}
