import { useEffect, useState } from 'react'

/* PDFs are served from /econ-ncert/ once uploaded. Until then the file 404s,
   so probe once and show an honest note instead of an empty viewer. */
export default function PdfFrame({ src, title, label }) {
  const [state, setState] = useState('checking')

  useEffect(() => {
    let alive = true
    if (!src) { setState('missing'); return }
    fetch(src.split('#')[0], { method: 'HEAD' })
      .then(r => { if (alive) setState(r.ok ? 'ok' : 'missing') })
      .catch(() => { if (alive) setState('missing') })
    return () => { alive = false }
  }, [src])

  if (!src || state === 'missing') {
    return (
      <p className="hn-note">
        {label || 'This PDF'} has not been uploaded to the dashboard yet — the notes and cheat sheet for this chapter work without it.
      </p>
    )
  }
  if (state === 'checking') return <p className="muted-empty">Loading PDF…</p>

  return (
    <>
      <div className="ps-pdf-actions">
        <a className="hn-btn" href={src} target="_blank" rel="noreferrer">Open in new tab ↗</a>
      </div>
      <iframe className="ps-pdf" src={src} title={title || 'PDF'} loading="lazy" />
    </>
  )
}
