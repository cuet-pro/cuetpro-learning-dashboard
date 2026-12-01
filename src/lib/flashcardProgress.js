/* ── Flashcard progress (known / needs revision) ──
   Local-first so guests and offline use work instantly, mirrored to
   `flashcard_progress` when a Supabase session exists. Same pattern as
   lib/vocabProgress.js: localStorage is the fast path, the table is the
   durable one. Shape: { [cardId]: { status, review_count, last_reviewed_at } } */
import { supabase } from './supabase'

const KEY = 'cp_fc_progress'

export function loadProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
    return raw && typeof raw === 'object' ? raw : {}
  } catch { return {} }
}

function persist(map) {
  try { localStorage.setItem(KEY, JSON.stringify(map)) } catch { /* ignore */ }
  return map
}

/* mark a card known / revision (or clear it with status = null) */
export function setCardStatus(map, cardId, status) {
  const next = { ...map }
  if (!status) {
    delete next[cardId]
  } else {
    const prev = next[cardId]
    next[cardId] = {
      status,
      review_count: (prev?.review_count || 0) + 1,
      last_reviewed_at: new Date().toISOString(),
    }
  }
  return persist(next)
}

export function resetProgress() {
  return persist({})
}

/* push one card to the backend (best effort — never blocks the UI) */
export async function syncCard(cardId, entry) {
  if (!supabase) return
  try {
    const { data } = await supabase.auth.getSession()
    const userId = data?.session?.user?.id
    if (!userId) return
    if (!entry) {
      await supabase.from('flashcard_progress').delete().eq('user_id', userId).eq('card_id', cardId)
      return
    }
    await supabase.from('flashcard_progress').upsert({
      user_id: userId,
      card_id: cardId,
      status: entry.status,
      review_count: entry.review_count,
      last_reviewed_at: entry.last_reviewed_at,
    }, { onConflict: 'user_id,card_id' })
  } catch { /* non-blocking */ }
}

/* merge server rows into the local map; server wins on the newer timestamp */
export async function mergeRemoteProgress(local) {
  if (!supabase) return local
  try {
    const { data: sess } = await supabase.auth.getSession()
    const userId = sess?.session?.user?.id
    if (!userId) return local

    const rows = []
    for (let from = 0; ; from += 1000) {
      const { data, error } = await supabase
        .from('flashcard_progress')
        .select('card_id, status, review_count, last_reviewed_at')
        .eq('user_id', userId)
        .range(from, from + 999)
      if (error) return local
      rows.push(...(data || []))
      if (!data || data.length < 1000) break
    }
    if (!rows.length) return local

    const merged = { ...local }
    for (const r of rows) {
      const mine = merged[r.card_id]
      if (!mine || new Date(r.last_reviewed_at) >= new Date(mine.last_reviewed_at || 0)) {
        merged[r.card_id] = {
          status: r.status,
          review_count: r.review_count || 1,
          last_reviewed_at: r.last_reviewed_at,
        }
      }
    }
    /* local-only entries (made as a guest) get pushed up once */
    for (const [id, entry] of Object.entries(local)) {
      if (!rows.some(r => r.card_id === id)) syncCard(id, entry)
    }
    return persist(merged)
  } catch { return local }
}
