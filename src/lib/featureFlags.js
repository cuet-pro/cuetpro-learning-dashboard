/* ── Feature flag store ──
   One fetch per session from Supabase `feature_flags`, cached in memory and in
   localStorage so a reload (or an offline start) keeps the last known state and
   the app never blanks out. `src/config/features.js` is the fallback when the
   table is unreachable or a key is missing.

   Consumers: the sidebar, the route guard in App.jsx, Study Kit tool cards,
   Explorer tabs and dashboard tiles — all through useFeatureFlag(s)(). */
import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { DEFAULT_STATUS, FEATURE_DEFAULTS } from '../config/features'

const LS_KEY = 'cp_feature_flags_v1'

function readCache() {
  try {
    const raw = JSON.parse(localStorage.getItem(LS_KEY) || 'null')
    return raw && typeof raw === 'object' && raw.flags ? raw : null
  } catch { return null }
}

function writeCache(payload) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(payload)) } catch { /* ignore */ }
}

const cached = readCache()

let flags = { ...DEFAULT_STATUS, ...(cached?.flags || {}) }
let rows = cached?.rows || null
let ready = false
let started = null
const subs = new Set()

function notify() { subs.forEach(fn => { try { fn() } catch { /* ignore */ } }) }

function applyRows(data) {
  rows = data
  flags = { ...DEFAULT_STATUS }
  for (const r of data) flags[r.key] = r.status
  writeCache({ flags, rows, at: Date.now() })
  ready = true
  notify()
}

export async function loadFeatureFlags(force = false) {
  if (started && !force) return started
  started = (async () => {
    try {
      const { data, error } = await supabase
        .from('feature_flags')
        .select('key, label, area, where_it_appears, status, order_num, updated_at')
        .order('order_num', { ascending: true })
      if (!error && data && data.length) { applyRows(data); return }
    } catch { /* offline / blocked — fall through to the cached defaults */ }
    ready = true
    notify()
  })()
  return started
}

export function ensureFlagsLoaded() { if (!started) loadFeatureFlags() }

export function getFeatureFlags() { return flags }
export function getFeatureRows() { return rows }
export function areFlagsReady() { return ready }

export function statusOf(key) {
  return flags[key] || DEFAULT_STATUS[key] || 'live'
}
export function isFeatureVisible(key) { return statusOf(key) !== 'hidden' }
export function isFeatureLocked(key) { return statusOf(key) === 'coming_soon' }

/* ── admin preview ──
   A hidden / coming-soon feature stays visible to allowlisted admins so they
   can keep working on it while it is dark for users. The store keeps the real
   status and a separate "what this viewer may do" gate, so every surface can
   render the feature, still label it correctly, and a switch can hand back the
   exact user view. */

const PREVIEW_KEY = 'cp_admin_preview'
let adminIdentity = false
let previewOn = (() => {
  try { const v = localStorage.getItem(PREVIEW_KEY); return v === null ? true : v === '1' } catch { return true }
})()

export function setAdminIdentity(v) {
  const next = !!v
  if (next !== adminIdentity) { adminIdentity = next; notify() }
}
export function isAdminIdentity() { return adminIdentity }
export function getAdminPreview() { return previewOn }
export function adminPreviewOn() { return adminIdentity && previewOn }
export function setAdminPreview(on) {
  previewOn = !!on
  try { localStorage.setItem(PREVIEW_KEY, previewOn ? '1' : '0') } catch { /* ignore */ }
  notify()
}

/* what the current viewer may do with one feature */
export function gateOf(key) {
  const status = statusOf(key)
  const preview = adminPreviewOn() && status !== 'live'
  return { status, preview, blocked: status === 'hidden' && !preview, locked: status === 'coming_soon' && !preview }
}

export function useFeatureGate(key) {
  const [, force] = useState(0)
  useEffect(() => {
    const fn = () => force(v => v + 1)
    subs.add(fn)
    ensureFlagsLoaded()
    return () => subs.delete(fn)
  }, [])
  return gateOf(key)
}

export function subscribeFlags(fn) {
  subs.add(fn)
  return () => subs.delete(fn)
}

/* admin write — optimistic locally, then persisted; callers show the toast */
export async function setFeatureStatus(key, status) {
  const prev = flags[key]
  flags = { ...flags, [key]: status }
  rows = rows
    ? rows.map(r => (r.key === key ? { ...r, status, updated_at: new Date().toISOString() } : r))
    : rows
  writeCache({ flags, rows, at: Date.now() })
  notify()

  const { error } = await supabase.from('feature_flags').update({ status }).eq('key', key)
  if (error) {
    flags = { ...flags, [key]: prev }
    writeCache({ flags, rows, at: Date.now() })
    notify()
    return { error }
  }
  await loadFeatureFlags(true)
  return { error: null }
}

/* ── hooks ── */

export function useFeatureFlags() {
  const [, force] = useState(0)
  useEffect(() => {
    const fn = () => force(v => v + 1)
    subs.add(fn)
    ensureFlagsLoaded()
    return () => subs.delete(fn)
  }, [])
  return { flags, rows, ready, statusOf, reload: () => loadFeatureFlags(true) }
}

export function useFeatureFlag(key) {
  const [, force] = useState(0)
  useEffect(() => {
    const fn = () => force(v => v + 1)
    subs.add(fn)
    ensureFlagsLoaded()
    return () => subs.delete(fn)
  }, [])
  return statusOf(key)
}

/* default rows for the admin panel before the table loads (or when empty) */
export function defaultRows() {
  return FEATURE_DEFAULTS.map(f => ({
    key: f.key, label: f.label, area: f.area, where_it_appears: f.where,
    status: f.status, order_num: f.order, updated_at: null,
  }))
}
