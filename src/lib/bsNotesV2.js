/* Business Studies content — the portal JSON split per unit (see
   scripts/build_bs_v2.py). index.json carries everything except the unit bodies;
   each unit JSON is loaded lazily so only the opened unit downloads. */
import index from '../data/bsNotesV2/index.json'

const UNITS = import.meta.glob('../data/bsNotesV2/b*.json')

export function getBsV2Index() {
  return index
}

export function loadBsV2Unit(id) {
  const hit = Object.keys(UNITS).find(k => k.endsWith(`/${id}.json`))
  return hit ? UNITS[hit]().then(m => m.default) : Promise.resolve(null)
}

export function sanitizeBsHtml(html) {
  if (!html) return ''
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, '')
    .replace(/\son\w+\s*=\s*'[^']*'/gi, '')
    .replace(/javascript:/gi, '')
}

/* **bold** mini-markup used by the portal's interactive notes */
export function inxFmt(s) {
  const esc = String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return esc.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
}

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']
export const roman = n => ROMAN[n] || String(n)

export const IMP_LABEL = { high: 'High importance', medium: 'Medium importance', low: 'Low importance' }
export const impTier = imp => (imp === 'high' ? 'high' : imp === 'low' ? 'low' : 'med')
