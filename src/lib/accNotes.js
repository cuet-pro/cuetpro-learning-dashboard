/* Accountancy content — the portal JSON split per unit (scripts/build_acc.py).
   index.json carries everything except the unit bodies; each unit loads lazily. */
import index from '../data/accNotes/index.json'

const UNITS = import.meta.glob('../data/accNotes/b*.json')

export const INX_PAL = ['#146C4E', '#1D3557', '#7C5CFF', '#E8A33D', '#C8382B', '#2F6FDB', '#1E9E6B', '#B4750A']

export function getAccIndex() {
  return index
}

export function loadAccUnit(id) {
  const hit = Object.keys(UNITS).find(k => k.endsWith(`/${id}.json`))
  return hit ? UNITS[hit]().then(m => m.default) : Promise.resolve(null)
}

export function sanitizeAccHtml(html) {
  if (!html) return ''
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, '')
    .replace(/\son\w+\s*=\s*'[^']*'/gi, '')
    .replace(/javascript:/gi, '')
}

/* **bold** mini-markup, escaped first (the portal's inxFmt) */
export function inxFmt(s) {
  const esc = String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return esc.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
}

export function inxNum(v) {
  if (!Number.isFinite(v)) return '—'
  return Number(Math.round(v * 100) / 100).toLocaleString('en-IN')
}

export function inxMoney(v, unit = '₹') {
  if (typeof v !== 'number') return String(v ?? '')
  if (unit === '₹') return (v < 0 ? '−₹' : '₹') + inxNum(Math.abs(v))
  return inxNum(v) + (unit ? (unit === '%' ? '' : ' ') + String(unit).trim() : '')
}

export function inxAc(a) {
  return /^Statement of/.test(a) ? '' : ' A/c'
}

export const roman = r => r || ''

export function readingTime(parts) {
  const words = JSON.stringify(parts || []).split(/\s+/).length
  return Math.max(3, Math.round(words / 140))
}
