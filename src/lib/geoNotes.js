/* Geography content — the portal (public/geo-notes/index.html) split per chapter
   by scripts/build_geo.py. Topic bodies stay the portal's own HTML. */
import index from '../data/geoNotes/index.json'

const UNITS = import.meta.glob('../data/geoNotes/b*.json')

export const getGeoIndex = () => index

export function loadGeoChapter(id) {
  const hit = Object.keys(UNITS).find(k => k.endsWith(`/${id}.json`))
  return hit ? UNITS[hit]().then(m => m.default) : Promise.resolve(null)
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']

export const roman = n => ROMAN[n - 1] || String(n)

/* the portal's own HTML: drop scripts/handlers, keep the markup + images */
export function sanitizeGeoHtml(html) {
  if (!html) return ''
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, '')
    .replace(/\son\w+\s*=\s*'[^']*'/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/<svg class="ico[^"]*"[\s\S]*?<\/svg>/gi, '')
}

export const tierOf = (id) => index.tiers[id] || 'medium'
export const tierLabel = t => (t === 'high' ? 'High importance' : t === 'low' ? 'Low importance' : 'Medium importance')
export const tierClass = t => (t === 'high' ? 'high' : t === 'low' ? 'low' : 'med')
