import { Fragment } from 'react'

/* Minimal inline markup for card text: **bold** → <strong>.
   Flashcards store the answer line wrapped in ** so it renders bold while the
   explanation below it stays normal text (and so any bold run in the source
   document survives into the UI). Nothing else is interpreted — no HTML. */
export function RichText({ text }) {
  const s = String(text ?? '')
  if (!s.includes('**')) return <>{s}</>
  const parts = s.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((p, i) => (
        p.length > 4 && p.startsWith('**') && p.endsWith('**')
          ? <strong key={i}>{p.slice(2, -2)}</strong>
          : <Fragment key={i}>{p}</Fragment>
      ))}
    </>
  )
}
