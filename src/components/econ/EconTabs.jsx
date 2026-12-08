import { Target, LayoutGrid, BookOpen, Highlighter, Layers, Lightbulb, AlertTriangle, XCircle, CheckCircle2, Check, ChevronDown, ArrowRight, Clock, Pencil, Folder, Ruler, Link2, Package, RefreshCw, Shuffle, Sparkles, Star, Trophy, Zap, Frown, Hash } from 'lucide-react'

/* Same tab component as the Analysis page (.an-tabs), with the dashboard's own
   lucide icon set — 14px line icons that inherit the text colour. */
const ICONS = {
  target: Target, grid: LayoutGrid, 'book-open': BookOpen, highlighter: Highlighter,
  layers: Layers, lightbulb: Lightbulb, 'alert-triangle': AlertTriangle, 'x-circle': XCircle,
  'check-circle': CheckCircle2, check: Check, 'chevron-down': ChevronDown, 'arrow-right': ArrowRight,
  clock: Clock, edit: Pencil, folder: Folder, ruler: Ruler, link: Link2, package: Package,
  refresh: RefreshCw, shuffle: Shuffle, sparkles: Sparkles, star: Star, trophy: Trophy, zap: Zap,
  frown: Frown, hash: Hash,
}

export default function EconTabs({ tabs, value, onChange, urlKey = 'tab' }) {
  const pick = id => {
    onChange(id)
    try {
      const p = new URLSearchParams(window.location.search)
      p.set(urlKey, id)
      window.history.replaceState(null, '', window.location.pathname + '?' + p.toString() + window.location.hash)
    } catch { /* ignore */ }
  }
  return (
    <div className="an-tabs ec-tabs" role="tablist">
      {tabs.map(t => {
        const Icon = ICONS[t.icon] || null
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={value === t.id}
            className={value === t.id ? 'on' : ''}
            onClick={() => pick(t.id)}
          >
            {Icon && <Icon size={14} strokeWidth={2} />}
            {t.label}
          </button>
        )
      })}
    </div>
  )
}

export { ICONS }
