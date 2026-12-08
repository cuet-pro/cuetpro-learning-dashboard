import { useEffect, useState } from 'react'
import { FileText, ExternalLink, Download } from 'lucide-react'

/* PDF viewer with a hard timeout and a real error state.
   - probe the file once (HEAD, 4s budget) so a missing file never shows an
     endless "Loading PDF…"
   - desktop: inline viewer + Open / Download buttons
   - mobile: buttons + a short note (inline viewers are unusable there) */
export default function PdfFrame({ src, title, label }) {
  const [state, setState] = useState('checking')
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches)

  useEffect(() => {
    const onResize = () => setMobile(window.matchMedia('(max-width: 767px)').matches)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (!src) { setState('missing'); return }
    let alive = true
    const ctrl = new AbortController()
    const timer = setTimeout(() => { if (alive) { ctrl.abort(); setState('error') } }, 4000)
    setState('checking')
    fetch(src.split('#')[0], { method: 'HEAD', signal: ctrl.signal })
      .then(r => { if (!alive) return; clearTimeout(timer); setState(r.ok ? 'ok' : 'missing') })
      .catch(() => { if (alive) { clearTimeout(timer); setState('error') } })
    return () => { alive = false; clearTimeout(timer); ctrl.abort() }
  }, [src])

  const open = src ? src.split('#')[0] : ''

  if (!src || state === 'missing') {
    return (
      <div className="ec-pdf ec-pdf-empty">
        <FileText size={18} strokeWidth={2} />
        <p>{label || 'This PDF'} has not been uploaded to the dashboard yet — the notes and cheat sheet for this chapter work without it.</p>
      </div>
    )
  }

  if (state === 'error') {
    return (
      <div className="ec-pdf ec-pdf-empty">
        <FileText size={18} strokeWidth={2} />
        <p>Could not load the PDF.</p>
        <div className="ec-pdf-actions">
          <a className="hn-btn" href={open} target="_blank" rel="noreferrer">Open in new tab <ExternalLink size={14} strokeWidth={2} /></a>
        </div>
      </div>
    )
  }

  if (state === 'checking') return <p className="muted-empty">Loading PDF…</p>

  return (
    <div className="ec-pdf">
      <div className="ec-pdf-actions">
        <a className="hn-btn" href={open} target="_blank" rel="noreferrer">Open PDF <ExternalLink size={14} strokeWidth={2} /></a>
        <a className="hn-btn ghost" href={open} download>Download <Download size={14} strokeWidth={2} /></a>
      </div>
      {mobile
        ? <p className="hn-note">The PDF opens in your device's viewer — use “Open PDF” above.</p>
        : <iframe className="ps-pdf" src={src} title={title || 'PDF'} loading="lazy" />}
    </div>
  )
}
