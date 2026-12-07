import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { loadHistoryChapter, loadHistoryIndex, readRecall, setRecall, markSheetOpened } from '../../lib/historyNotes'
import { Rich } from './ui'
import './historynotes.css'

/* Rapid recall: one card per cheatSheet.revise entry, blanks in {braces}. */
function RecallCard({ item, idx, mark, onMark, revealSignal, hideSignal }) {
  const [open, setOpen] = useState(() => new Set())
  const tag = item[0]
  const sentence = item[1]

  const parts = useMemo(() => {
    const out = []
    const rx = /\{([^}]+)\}/g
    let last = 0, m
    while ((m = rx.exec(sentence))) {
      if (m.index > last) out.push({ t: 'text', v: sentence.slice(last, m.index) })
      out.push({ t: 'blank', v: m[1], i: out.length })
      last = m.index + m[0].length
    }
    if (last < sentence.length) out.push({ t: 'text', v: sentence.slice(last) })
    return out
  }, [sentence])

  const blanks = parts.filter(p => p.t === 'blank')

  useEffect(() => { if (revealSignal) setOpen(new Set(blanks.map(p => p.i))) }, [revealSignal])
  useEffect(() => { if (hideSignal) setOpen(new Set()) }, [hideSignal])

  return (
    <article className={'hn-recall' + (mark ? ' marked-' + mark : '')}>
      <div className="hn-recall-top">
        <span className="hn-recall-tag">{tag}</span>
        <div className="hn-recall-actions">
          <button className={'hn-mini' + (mark === 'got' ? ' on ok' : '')}
            onClick={() => onMark(mark === 'got' ? null : 'got')}>I knew it</button>
          <button className={'hn-mini' + (mark === 'again' ? ' on warn' : '')}
            onClick={() => onMark(mark === 'again' ? null : 'again')}>Revise again</button>
        </div>
      </div>
      <p className="hn-recall-line">
        {parts.map((p, i) => p.t === 'text'
          ? <span key={i}>{p.v}</span>
          : (
            <button key={i} className={'hn-blank' + (open.has(i) ? ' open' : '')} aria-pressed={open.has(i)}
              onClick={() => setOpen(s => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n })}>
              {open.has(i) ? p.v : '·····'}
            </button>
          ))}
      </p>
      <span className="hn-recall-idx">{idx + 1}</span>
    </article>
  )
}

function CheatSheetBody({ chapter }) {
  const [recall, setRecallState] = useState(() => readRecall(chapter.id))
  const [filterAgain, setFilterAgain] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)
  const [hideSignal, setHideSignal] = useState(0)

  const cards = chapter.cheatSheet?.cards || []
  const revise = chapter.cheatSheet?.revise || []
  const mastered = Object.values(recall).filter(v => v === 'got').length

  const markCard = (i, mark) => {
    setRecall(chapter.id, i, mark)
    setRecallState(readRecall(chapter.id))
  }

  return (
    <div className="hn-stack hn-printable">
      <header className="hn-cheat-head">
        <span className="hn-kicker">Last-minute revision</span>
        <h3 className="hn-h2">Cheat sheet and mnemonics</h3>
        <p className="hn-sub">Everything on one scroll — key facts, memory tricks, glossary and quick revision for “{chapter.title}”. Read this the night before the exam.</p>
        <button className="hn-btn" onClick={() => window.print()}>Download PDF</button>
      </header>

      {chapter.lede && <p className="hn-lede"><Rich html={chapter.lede} /></p>}

      <section>
        <h4 className="hn-h4">Key facts, topic by topic</h4>
        <div className="hn-stack">
          {cards.map((c, i) => (
            <article className="hn-card" key={i}>
              <h5 className="hn-h5">{c.t}</h5>
              <ul className="hn-bullets">
                {(c.p || []).map((p, k) => <li key={k}><Rich html={p} /></li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h4 className="hn-h4">Memory tricks and mnemonics</h4>
        <div className="hn-grid2">
          {(chapter.tips || []).map((t, i) => (
            <article className="hn-card" key={i}>
              <h5 className="hn-h5">{t.t}</h5>
              <p className="hn-p">{t.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h4 className="hn-h4">Glossary</h4>
        <div className="hn-grid2">
          {(chapter.glossary || []).map(([term, def], i) => (
            <article className="hn-card hn-gloss" key={i}>
              <b>{term}</b>
              <p className="hn-p">{def}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h4 className="hn-h4">Important dates, events and leaders</h4>
        {(chapter.timeline || []).length ? (
          <div className="hn-table-wrap">
            <table className="hn-table">
              <thead><tr><th>Date</th><th>Event</th><th>Leader / figure</th></tr></thead>
              <tbody>
                {chapter.timeline.map((row, i) => (
                  <tr key={i}><td>{row[0]}</td><td>{row[1]}</td><td>{row[2] || '—'}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="hn-note">No timeline entries for this chapter.</p>}
      </section>

      <section>
        <h4 className="hn-h4">Quick revision: rapid recall</h4>
        <div className="hn-recall-bar">
          <span className="hn-meter">{mastered} of {revise.length} cards mastered</span>
          {mastered === revise.length && revise.length > 0 && <span className="hn-locked">Chapter locked in</span>}
          <div className="hn-recall-tools">
            <button className="hn-mini" onClick={() => setRevealSignal(v => v + 1)}>Reveal all</button>
            <button className="hn-mini" onClick={() => setHideSignal(v => v + 1)}>Hide all</button>
            <button className="hn-mini" onClick={() => setFilterAgain(v => !v)}>{filterAgain ? 'Show all cards' : 'Only “revise again”'}</button>
            <button className="hn-mini" onClick={() => { revise.forEach((_, i) => markCard(i, null)); setFilterAgain(false) }}>Start over</button>
          </div>
        </div>
        <div className="hn-stack">
          {revise.map((item, i) => (filterAgain && recall[i] !== 'again') ? null : (
            <RecallCard key={i} item={item} idx={i} mark={recall[i]} onMark={m => markCard(i, m)}
              revealSignal={revealSignal} hideSignal={hideSignal} />
          ))}
        </div>
      </section>
    </div>
  )
}

/* Cheat Sheets widget for History — same list/doc frame as every other
   subject (`.cs` grid + `.cs-doc`), content from the chapter JSON. */
export default function HistoryCheatSheets() {
  const [index, setIndex] = useState(null)
  const [cat, setCat] = useState(null)
  const [open, setOpen] = useState(null)
  const [chapter, setChapter] = useState(null)

  useEffect(() => { loadHistoryIndex().then(setIndex) }, [])

  const books = index?.books || []
  const activeCat = cat || books[0]?.id

  const openChapter = cid => {
    markSheetOpened(cid)
    setOpen(cid)
    setChapter(null)
    loadHistoryChapter(cid).then(setChapter)
  }

  if (!index) return <p className="muted-empty">Loading cheat sheets…</p>

  if (open) {
    const meta = index.chapters[open]
    return (
      <div className="cs-doc">
        <button className="sk-back" onClick={() => { setOpen(null); setChapter(null) }}>
          <ArrowLeft size={15} /> All cheat sheets
        </button>
        {chapter ? (
          <>
            <header className="cs-doc-head">
              <span className="cs-doc-cat">{books.find(b => b.id === meta.bookId)?.title}</span>
              <h3>{meta.num}. {meta.title}</h3>
              {meta.desc && <p className="cs-doc-tag">{meta.desc}</p>}
            </header>
            <CheatSheetBody chapter={chapter} />
          </>
        ) : <p className="muted-empty">Loading cheat sheet…</p>}
      </div>
    )
  }

  const list = (index.order || []).filter(cid => index.chapters[cid]?.bookId === activeCat)

  return (
    <div className="cs">
      <div className="cs-cats">
        {books.map(b => (
          <button key={b.id} className={'cs-cat' + (activeCat === b.id ? ' on' : '')}
            onClick={() => setCat(b.id)}>
            {b.title.replace('Themes in Indian History — ', '')}
          </button>
        ))}
      </div>
      <div className="cs-grid">
        {list.map(cid => {
          const ch = index.chapters[cid]
          return (
            <button key={cid} className="cs-sheet" onClick={() => openChapter(cid)}>
              <span className="cs-sheet-num">{ch.num}</span>
              <span className="cs-sheet-t">
                <b>{ch.title}</b>
                <em>{ch.topics.length} topics · cheat sheet, mnemonics and rapid recall</em>
              </span>
              <ChevronRight size={14} className="cs-sheet-arr" />
            </button>
          )
        })}
      </div>
      {list.length === 0 && <p className="muted-empty">No cheat sheets for this book yet.</p>}
    </div>
  )
}
