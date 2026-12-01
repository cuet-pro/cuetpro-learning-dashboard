/* ── General Test flashcards — classified deck (Book → Chapter → Topic) ──
   Replaces the flat 34-deck rail for the General Test subject only. English
   keeps using FlashView untouched. Classification comes from the database
   (books/sections/topics); nothing here invents categories. */
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Layers, Shuffle, CheckCircle2, RotateCcw, ArrowLeft, ArrowRight,
  SlidersHorizontal, X, BookOpen, Target, AlertTriangle, ChevronRight,
} from 'lucide-react'
import { useGuestGate } from '../lib/guestGate'
import { useToast } from './shell/Shell'
import { fetchGatDeck, splitBack } from '../lib/flashcards'
import {
  loadProgress, setCardStatus, syncCard, mergeRemoteProgress, resetProgress,
} from '../lib/flashcardProgress'
import './gatflashcards.css'

const TYPE_LABEL = { G: 'Fact', Q: 'Question', F: 'Formula', R: 'Rule' }
const DIFFS = ['all', 'Easy', 'Medium', 'Hard', 'unrated']
const DIFF_LABEL = { all: 'All levels', Easy: 'Easy', Medium: 'Medium', Hard: 'Hard', unrated: 'Unrated' }

export default function GatFlashcards({ record }) {
  const gate = useGuestGate()
  const toast = useToast()

  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [progress, setProgress] = useState(loadProgress)

  const [book, setBook] = useState('all')
  const [chapter, setChapter] = useState('all')
  const [topic, setTopic] = useState('all')
  const [diff, setDiff] = useState('all')
  const [type, setType] = useState('all')
  const [revisionOnly, setRevisionOnly] = useState(false)

  const [order, setOrder] = useState([])
  const [idx, setIdx] = useState(0)
  const [flip, setFlip] = useState(false)
  const [sheet, setSheet] = useState(false)

  /* ── load ── */
  useEffect(() => {
    let alive = true
    fetchGatDeck().then(res => {
      if (!alive) return
      if (res.error) { setError(res.error.message || 'Could not load flashcards'); return }
      setData(res.data)
    })
    return () => { alive = false }
  }, [])

  useEffect(() => {
    let alive = true
    mergeRemoteProgress(loadProgress()).then(p => { if (alive) setProgress(p) })
    return () => { alive = false }
  }, [])

  const cards = data?.cards || []
  const books = data?.books || []

  /* ── cascading options ── */
  const activeBook = book === 'all' ? null : books.find(b => b.key === book) || null
  const chapterOptions = useMemo(() => {
    if (!activeBook) return []
    return activeBook.chapters || []
  }, [activeBook])

  const activeChapter = chapter === 'all' ? null : chapterOptions.find(c => c.id === chapter) || null
  const topicOptions = activeChapter?.topics || []

  const selectBook = key => { setBook(key); setChapter('all'); setTopic('all') }
  const selectChapter = id => { setChapter(id); setTopic('all') }

  /* ── filtering (single derived deck) ── */
  const scope = useMemo(() => cards.filter(c => {
    if (book !== 'all' && c.bookKey !== book) return false
    if (chapter !== 'all' && c.chapterId !== chapter) return false
    if (topic !== 'all' && c.topicKey !== topic) return false
    return true
  }), [cards, book, chapter, topic])

  const deck = useMemo(() => scope.filter(c => {
    if (diff !== 'all' && (c.difficulty || 'unrated') !== diff) return false
    if (type !== 'all' && c.card_type !== type) return false
    if (revisionOnly && progress[c.id]?.status !== 'revision') return false
    return true
  }), [scope, diff, type, revisionOnly, progress])

  /* keep the cursor valid when the deck changes */
  useEffect(() => {
    setOrder(deck.map((_, i) => i))
    setIdx(0)
    setFlip(false)
  }, [deck.length, book, chapter, topic, diff, type, revisionOnly])

  const pos = order[idx] ?? 0
  const card = deck[pos] || null
  const total = deck.length

  /* ── stats ── */
  const stat = useMemo(() => {
    let known = 0, revision = 0
    for (const c of deck) {
      const s = progress[c.id]?.status
      if (s === 'known') known++
      else if (s === 'revision') revision++
    }
    return { known, revision, reviewed: known + revision, total: deck.length }
  }, [deck, progress])

  const overall = useMemo(() => {
    let known = 0
    for (const c of cards) if (progress[c.id]?.status === 'known') known++
    return { known, total: cards.length, pct: cards.length ? Math.round(known / cards.length * 100) : 0 }
  }, [cards, progress])

  const scopePct = stat.total ? Math.round(stat.known / stat.total * 100) : 0

  /* ── actions ── */
  const go = useCallback(d => {
    if (!total) return
    setFlip(false)
    setIdx(i => (i + d + total) % total)
  }, [total])

  const shuffle = () => {
    setOrder(o => {
      const next = [...o]
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[next[i], next[j]] = [next[j], next[i]]
      }
      return next
    })
    setIdx(0)
    setFlip(false)
  }

  const mark = status => gate('Flashcards', status === 'known' ? 'mark a card known' : 'mark a card for revision', () => {
    if (!card) return
    setProgress(prev => {
      const next = setCardStatus(prev, card.id, status)
      syncCard(card.id, next[card.id])
      return next
    })
    record?.({ title: 'Flashcards', detail: `${card.topicName} · ${status === 'known' ? 'known' : 'revision'}`, pct: 30 })
    toast?.(status === 'known' ? 'Marked known' : 'Marked for revision')
    go(1)
  })

  const clearAll = () => {
    if (!window.confirm('Reset flashcard progress for every deck? This cannot be undone.')) return
    setProgress(resetProgress())
    toast?.('Flashcard progress reset')
  }

  useEffect(() => {
    if (!total) return
    const h = e => {
      if (e.target.closest('input, select, textarea, button, [contenteditable]')) return
      if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlip(f => !f) }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [total, go])

  /* ── render ── */
  if (error) {
    return (
      <div className="gf-empty">
        <AlertTriangle size={22} />
        <p>{error}</p>
      </div>
    )
  }
  if (!data) {
    return <div className="gf-loading"><span className="gf-spinner" /> Loading flashcards…</div>
  }

  const crumb = ['General Test', activeBook?.name, activeChapter?.name, topic !== 'all' ? (topicOptions.find(t => t.key === topic)?.name) : null]
    .filter(Boolean)

  const filters = (
    <>
      <div className="gf-step">
        <span className="gf-step-label">Book</span>
        <div className="gf-chips">
          <button className={book === 'all' ? 'on' : ''} onClick={() => selectBook('all')}>
            All <em>{cards.length}</em>
          </button>
          {books.map(b => (
            <button key={b.key} className={book === b.key ? 'on' : ''} onClick={() => selectBook(b.key)}>
              {b.name} <em>{b.count}</em>
            </button>
          ))}
        </div>
      </div>

      {chapterOptions.length > 0 && (
        <div className="gf-step">
          <span className="gf-step-label">Chapter</span>
          <div className="gf-chips">
            <button className={chapter === 'all' ? 'on' : ''} onClick={() => selectChapter('all')}>
              All chapters <em>{activeBook?.count || 0}</em>
            </button>
            {chapterOptions.map(c => (
              <button key={c.id} className={chapter === c.id ? 'on' : ''} onClick={() => selectChapter(c.id)}>
                {c.name} <em>{c.count}</em>
              </button>
            ))}
          </div>
        </div>
      )}

      {topicOptions.length > 0 && (
        <div className="gf-step">
          <span className="gf-step-label">Topic</span>
          <div className="gf-chips">
            <button className={topic === 'all' ? 'on' : ''} onClick={() => setTopic('all')}>
              All topics <em>{activeChapter?.count || 0}</em>
            </button>
            {topicOptions.map(t => {
              const p = progressOf(t.key)
              return (
                <button key={t.key} className={topic === t.key ? 'on' : ''} onClick={() => setTopic(t.key)}>
                  {t.name} <em>{t.count}</em>
                  {p.total > 0 && <i className="gf-chipbar"><b style={{ width: p.pct + '%' }} /></i>}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="gf-step">
        <span className="gf-step-label">Level</span>
        <div className="gf-chips">
          {DIFFS.map(d => (
            <button key={d} className={diff === d ? 'on' : ''} onClick={() => setDiff(d)}>
              {DIFF_LABEL[d]} <em>{countByDiff(d)}</em>
            </button>
          ))}
        </div>
      </div>

      <div className="gf-step">
        <span className="gf-step-label">Card type</span>
        <div className="gf-chips">
          <button className={type === 'all' ? 'on' : ''} onClick={() => setType('all')}>
            All <em>{scope.length}</em>
          </button>
          {Object.keys(TYPE_LABEL).map(t => (
            <button key={t} className={type === t ? 'on' : ''} onClick={() => setType(t)}>
              {TYPE_LABEL[t]} <em>{scope.filter(c => c.card_type === t).length}</em>
            </button>
          ))}
          <button className={'gf-rev' + (revisionOnly ? ' on' : '')} onClick={() => setRevisionOnly(v => !v)}>
            <RotateCcw size={12} /> Revision only
          </button>
        </div>
      </div>
    </>
  )

  /* per-topic progress helper (declared after use above via hoisting-safe const) */
  function progressOf(topicKey) {
    const rows = cards.filter(c => c.topicKey === topicKey)
    const known = rows.filter(c => progress[c.id]?.status === 'known').length
    return { total: rows.length, pct: rows.length ? Math.round(known / rows.length * 100) : 0 }
  }
  function countByDiff(d) {
    if (d === 'all') return scope.length
    return scope.filter(c => (c.difficulty || 'unrated') === d).length
  }

  return (
    <div className="gf">
      {/* header */}
      <header className="gf-head">
        <div className="gf-head-top">
          <div className="gf-title">
            <Layers size={18} />
            <div>
              <h3>General Test <span>Flashcards</span></h3>
              <p>{overall.total} cards · {books.length} books · {books.reduce((a, b) => a + (b.chapters?.length || 0), 0)} chapters</p>
            </div>
          </div>
          <div className="gf-tools">
            <button className="gf-icon" onClick={shuffle} title="Shuffle deck"><Shuffle size={15} /></button>
            <button className="gf-icon" onClick={clearAll} title="Reset progress"><RotateCcw size={15} /></button>
            <button className="gf-icon gf-filter-btn" onClick={() => setSheet(true)}>
              <SlidersHorizontal size={15} /> Filter
            </button>
          </div>
        </div>

        <div className="gf-stats">
          <div className="gf-stat"><b>{stat.total}</b><span>in view</span></div>
          <div className="gf-stat"><b>{stat.reviewed}</b><span>reviewed</span></div>
          <div className="gf-stat ok"><b>{stat.known}</b><span>known</span></div>
          <div className="gf-stat warn"><b>{stat.revision}</b><span>revision</span></div>
          <div className="gf-stat"><b>{scopePct}%</b><span>of view known</span></div>
        </div>
        <div className="gf-progress"><i style={{ width: overall.pct + '%' }} /></div>
      </header>

      {/* filters — inline on desktop, sheet on mobile */}
      <div className="gf-filters">{filters}</div>

      <div className="gf-crumb">
        {crumb.map((c, i) => (
          <span key={i}>{i > 0 && <ChevronRight size={12} />}{c}</span>
        ))}
      </div>

      <div className="gf-body">
        <div className="gf-main">
          {!card ? (
            <div className="gf-empty">
              <Target size={22} />
              <p>No cards in this selection.</p>
              <button className="gf-reset-filters" onClick={() => { selectBook('all'); setDiff('all'); setType('all'); setRevisionOnly(false) }}>
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className={'gf-card' + (flip ? ' flip' : '')} onClick={() => setFlip(f => !f)}>
                <div className="gf-card-inner">
                  <div className="gf-face gf-front">
                    <div className="gf-card-meta">
                      <span className="gf-badge section">General Test</span>
                      <span className="gf-badge book">{card.bookName}</span>
                      {card.difficulty && <span className={'gf-badge diff ' + card.difficulty.toLowerCase()}>{card.difficulty}</span>}
                    </div>
                    <div className="gf-path">{card.chapterName}{card.chapterName !== card.topicName ? ' · ' + card.topicName : ''}</div>
                    <p className="gf-q">{card.front}</p>
                    <div className="gf-tags">
                      {card.card_type && <span className="gf-tag">{TYPE_LABEL[card.card_type] || card.card_type}</span>}
                      {card.tier === 'high' && <span className="gf-tag high">High priority</span>}
                      {(card.concept_tags || []).map(t => <span key={t} className="gf-tag">{t}</span>)}
                    </div>
                    <span className="gf-hint">Tap to reveal</span>
                  </div>

                  <div className="gf-face gf-back">
                    <div className="gf-card-meta">
                      <span className="gf-badge section">Answer</span>
                      <span className="gf-badge book">{card.topicName}</span>
                    </div>
                    {(() => {
                      const { answer, explanation } = splitBack(card.back)
                      return (
                        <>
                          <p className="gf-answer">{answer || '—'}</p>
                          {explanation && <p className="gf-expl">{explanation}</p>}
                        </>
                      )
                    })()}
                    <span className="gf-hint">Tap to flip back</span>
                  </div>
                </div>
              </div>

              <div className="gf-controls">
                <button className="gf-nav" onClick={() => go(-1)} disabled={total <= 1}><ArrowLeft size={15} /> Prev</button>
                <span className="gf-counter"><b>{Math.min(idx + 1, total)}</b> / {total}</span>
                <button className="gf-nav" onClick={() => go(1)} disabled={total <= 1}>Next <ArrowRight size={15} /></button>
              </div>

              <div className="gf-rate">
                <button className="gf-rate-btn revision" onClick={() => mark('revision')}>
                  <RotateCcw size={15} /> Need revision
                </button>
                <button className="gf-rate-btn known" onClick={() => mark('known')}>
                  <CheckCircle2 size={15} /> Known
                </button>
              </div>
            </>
          )}
        </div>

        <aside className="gf-side">
          <h4><BookOpen size={14} /> Chapter progress</h4>
          {(activeBook ? activeBook.chapters : books).map(b => {
            const chapters = b.chapters || [b]
            return chapters.map(c => {
              const rows = cards.filter(x => x.chapterId === c.id)
              const known = rows.filter(x => progress[x.id]?.status === 'known').length
              const pct = rows.length ? Math.round(known / rows.length * 100) : 0
              return (
                <button key={c.id} className={'gf-side-row' + (chapter === c.id ? ' on' : '')}
                  onClick={() => { if (!activeBook) setBook(b.key); setChapter(c.id); setTopic('all') }}>
                  <span className="gf-side-name" title={c.name}>{c.name}</span>
                  <span className="gf-side-num">{known}/{rows.length}</span>
                  <i className="gf-side-bar"><b style={{ width: pct + '%' }} /></i>
                </button>
              )
            })
          })}
        </aside>
      </div>

      {/* mobile filter sheet */}
      {sheet && (
        <div className="gf-sheet-wrap" onClick={() => setSheet(false)}>
          <div className="gf-sheet" onClick={e => e.stopPropagation()}>
            <div className="gf-sheet-head">
              <h4>Filter flashcards</h4>
              <button className="gf-icon" onClick={() => setSheet(false)}><X size={16} /></button>
            </div>
            <div className="gf-sheet-body">{filters}</div>
            <button className="gf-sheet-cta" onClick={() => setSheet(false)}>Show {deck.length} cards</button>
          </div>
        </div>
      )}
    </div>
  )
}
