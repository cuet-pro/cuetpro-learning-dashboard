/* ── Admin identity ──
   An admin is a signed-in user whose email is either in VITE_ADMIN_EMAILS
   (comma separated, set in Vercel) or in the `admin_emails` table. The table is
   the fallback so access works without touching a build env var, and it is also
   what the RLS policies on `feature_flags` check for writes — the panel is not
   protected by client-side hiding alone. */
import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { getSession, useAuth } from './auth'

export function envAdminEmails() {
  const raw = import.meta.env.VITE_ADMIN_EMAILS || ''
  return raw.split(',').map(s => s.trim().toLowerCase()).filter(Boolean)
}

export async function isAdminEmail(email) {
  if (!email) return false
  const mail = email.toLowerCase()
  if (envAdminEmails().includes(mail)) return true
  try {
    const { data } = await supabase.from('admin_emails').select('email').eq('email', mail).maybeSingle()
    return !!data
  } catch { return false }
}

/* session email (null while browsing as a guest) */
export function currentEmail() {
  return getSession()?.user?.email || null
}

export function useIsAdmin() {
  const [session] = useAuth()
  const email = session?.user?.email || null
  const [state, setState] = useState({ email, admin: false, checked: false })

  useEffect(() => {
    let alive = true
    if (!email) { setState({ email: null, admin: false, checked: true }); return () => { alive = false } }
    setState(s => ({ ...s, email, checked: false }))
    isAdminEmail(email).then(admin => { if (alive) setState({ email, admin, checked: true }) })
    return () => { alive = false }
  }, [email])

  return state
}
