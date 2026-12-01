/* Tiny store for the "Coming soon" modal — same pattern as guestGate so any
   component (sidebar, tool card, route) can open it without prop drilling. */
import { useEffect, useState } from 'react'

let label = null
const subs = new Set()
const notify = () => subs.forEach(fn => fn())

export function openComingSoon(featureLabel) {
  label = featureLabel || 'This feature'
  notify()
}

export function closeComingSoon() {
  label = null
  notify()
}

export function useComingSoon() {
  const [, force] = useState(0)
  useEffect(() => {
    const fn = () => force(v => v + 1)
    subs.add(fn)
    return () => subs.delete(fn)
  }, [])
  return { label, close: closeComingSoon }
}
