import { useEffect, useRef, useState } from 'react'
import EconTabs from './EconTabs'
import { loadInx, markTopicDone, patchTopic, sanitizeRich, topicState } from '../../lib/econNotes'
import InxRenderer from './InxRenderer'
import EconPractice from './EconPractice'
import PdfFrame from './PdfFrame'
import EconSprite from './EconSprite'

const TABS = [
  { id: 'notes', label: 'Notes', icon: 'book-open' },
  { id: 'ncert', label: 'Marked NCERT', icon: 'highlighter' },
  { id: 'practice', label: 'Practice', icon: 'target' },
]

export default function EconTopic({ chapter, topic, unit, allTopics, onBack, onOpenTopic, onPrev, onNext, hasPrev, hasNext }) {
  const [tab, setTab] = useState('notes')
  const [st, setSt] = useState(() => topicState(topic.id))
  const [inx, setInx] = useState(null)
  const [loading, setLoading] = useState(true)
  const classicRef = useRef(null)

  /* classic notes: numeric exercises + classify activities, wired by hand
     because the HTML is injected (same behaviour as the portal). */
  useEffect(() => {
    const root = classicRef.current
    if (!root || st.mode !== 'classic') return
    const cleanups = []

    root.querySelectorAll('.classify-activity').forEach(act => {
      const onClick = e => {
        const btn = e.target.closest('.classify-btn')
        if (!btn || !act.contains(btn)) return
        const item = btn.closest('.classify-item')
        if (!item) return
        const want = btn.dataset.value
        const right = item.dataset.answer
        item.querySelectorAll('.classify-btn').forEach(b => b.classList.remove('ok', 'bad'))
        if (right != null) btn.classList.add(String(want) === String(right) ? 'ok' : 'bad')
        const ex = item.querySelector('.classify-explain')
        if (ex) ex.hidden = false
      }
      act.addEventListener('click', onClick)
      cleanups.push(() => act.removeEventListener('click', onClick))
    })

    root.querySelectorAll('.exercise').forEach(ex => {
      if (ex.dataset.type !== 'numeric') return
      const input = ex.querySelector('input')
      const btn = ex.querySelector('button')
      const fb = ex.querySelector('.ex-fb') || document.createElement('p')
      if (!fb.className) { fb.className = 'ex-fb hn-hint'; ex.appendChild(fb) }
      const answer = Number(ex.dataset.answer)
      const tol = Number(ex.dataset.tolerance || 0.5)
      const onClick = () => {
        const v = Number((input?.value || '').trim())
        if (!(input?.value || '').trim()) { fb.textContent = 'Enter a number first.'; return }
        if (Math.abs(v - answer) <= tol) { fb.textContent = 'Correct!'; fb.dataset.ok = '1' }
        else { fb.textContent = `Not quite. Correct answer: ${ex.dataset.answer}`; fb.dataset.ok = '0' }
        const explain = ex.querySelector('.explain')
        if (explain) explain.hidden = false
      }
      btn?.addEventListener('click', onClick)
      cleanups.push(() => btn?.removeEventListener('click', onClick))
    })

    return () => cleanups.forEach(fn => fn())
  }, [st.mode, topic.id, loading])

  useEffect(() => {
    let alive = true
    setLoading(true)
    loadInx().then(d => { if (alive) { setInx(d[topic.id] || null); setLoading(false) } })
    return () => { alive = false }
  }, [topic.id])

  useEffect(() => {
    patchTopic(topic.id, { visited: true })
    window.scrollTo({ top: 0 })
  }, [topic.id])

  const mode = st.mode === 'classic' ? 'classic' : 'interactive'
  const setMode = m => { patchTopic(topic.id, { mode: m }); setSt(topicState(topic.id)) }
  const activities = inx ? countActivities(inx) : 0
  const doneCount = st.done.filter(d => d !== '__topic__').length

  return (
    <div className="hn-page ec-notes">
      <EconSprite />
      <div className="wrap ec-wrap">
        <header className="masthead">
          <button className="hn-back" onClick={onBack}>← {chapter.title}</button>
          <p className="kicker">{unit?.title || 'Economics'} · Chapter {String(chapter.num).padStart(2, '0')}</p>
          <h1 className="title">{topic.num}. {topic.title}</h1>
          <p className="subtitle">{chapter.desc}</p>
        </header>

        {(allTopics || []).length > 1 && (
          <div className="topic-select-wrap">
            <svg className="ico topic-select-ic" aria-hidden="true"><use href="#ec-i-book-open" /></svg>
            <select className="topic-select" value={topic.id} onChange={e => onOpenTopic && onOpenTopic(e.target.value)}>
              {allTopics.map(t => <option key={t.id} value={t.id}>{t.num} · {t.title}</option>)}
            </select>
            <svg className="ico topic-select-chevron" aria-hidden="true"><use href="#ec-i-chevron-down" /></svg>
          </div>
        )}

        <EconTabs tabs={TABS} value={tab} onChange={setTab} />

        {tab === 'notes' && (
          <>
            <div className="ec-modebar">
              <div className="ec-switch" role="tablist" aria-label="Notes mode">
                <button className={mode === 'interactive' ? 'on' : ''} onClick={() => setMode('interactive')}>Interactive</button>
                <button className={mode === 'classic' ? 'on' : ''} onClick={() => setMode('classic')}>Classic notes</button>
              </div>
              {mode === 'interactive' && activities > 0 && (
                <span className="hn-meter">{doneCount}/{activities} activities done</span>
              )}
            </div>

            {mode === 'interactive' ? (
              loading ? <p className="muted-empty">Loading interactive notes…</p>
                : <InxRenderer topic={topic} data={inx} />
            ) : (
              <div ref={classicRef} dangerouslySetInnerHTML={{ __html: sanitizeRich(topic.notesHtml) }} />
            )}

            <footer className="hn-topicnav">
              <button className="hn-btn ghost" disabled={!hasPrev} onClick={onPrev}>← Previous topic</button>
              <button className="hn-btn ghost" onClick={() => { markTopicDone(topic.id); setSt(topicState(topic.id)) }}>Mark as done</button>
              <button className="hn-btn" disabled={!hasNext} onClick={onNext}>Next topic →</button>
            </footer>
          </>
        )}

        {tab === 'ncert' && (
          <section>
            <h2 className="h2"><svg className="ico ico-lg" aria-hidden="true"><use href="#ec-i-book-open" /></svg> {topic.ncert?.label || chapter.ncert?.label || 'Marked NCERT'}</h2>
            <PdfFrame src={topic.ncert?.iframeSrc || topic.ncert?.href || chapter.ncert?.iframeSrc} title={topic.ncert?.label} label="The marked NCERT PDF for this topic" />
          </section>
        )}

        {tab === 'practice' && <EconPractice topic={topic} chapter={chapter} />}
      </div>
    </div>
  )
}

function countActivities(d) {
  let n = 0
  if (d.learn) n++
  if (d.formula) n++
  if (d.try) n++
  if (d.graphs) n++
  if (d.calcs) n++
  if (d.table || d.tables) n++
  if (d.charts) n++
  if (d.flow) n++
  if (d.steps) n++
  if (d.cmp) n++
  if (d.defs) n++
  if (d.sort || d.tf) n++
  if (d.cloze) n++
  if (d.mn || d.traps) n++
  return n
}
