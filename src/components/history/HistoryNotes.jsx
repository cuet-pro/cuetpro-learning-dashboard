import { useEffect, useMemo, useRef, useState } from 'react'
import {
  flatTopics, loadHistoryChapter, loadHistoryIndex, markTopicDone,
  readHistoryProgress, writeHistoryProgress,
} from '../../lib/historyNotes'
import { notesDeepLink, consumeNotesDeepLink } from '../../lib/notesProgress'
import { ImpBadge } from './ui'
import HistoryOverview from './HistoryOverview'
import HistoryChapter from './HistoryChapter'
import HistoryTopic from './HistoryTopic'
import './historynotes.css'

export default function HistoryNotes({ record }) {
  const [index, setIndex] = useState(null)
  const [chapter, setChapter] = useState(null)
  const [view, setView] = useState({ kind: 'overview' })
  const [openBooks, setOpenBooks] = useState(() => new Set(['b1']))
  const [openChapters, setOpenChapters] = useState(() => new Set(['b1c1']))
  const [showTree, setShowTree] = useState(false)
  const pageRef = useRef(null)

  useEffect(() => { loadHistoryIndex().then(setIndex) }, [])

  /* deep link (?subject=History&ch=b1c2&topic=b1c2-t1) wins over resume */
  const initialised = useRef(false)
  useEffect(() => {
    if (!index || initialised.current) return
    initialised.current = true
    const dl = notesDeepLink()
    if (dl && (dl.topic || dl.ch)) {
      consumeNotesDeepLink()
      const cid = dl.ch || (dl.topic || '').split('-')[0]
      const ch = index.chapters[cid]
      if (ch) {
        if (dl.topic && ch.topics.some(t => t.id === dl.topic)) openTopic(cid, dl.topic)
        else openChapter(cid)
        return
      }
    }
    const last = readHistoryProgress().last
    if (last) {
      const flat = flatTopics(index)
      const hit = flat.find(f => f.topic.id === last)
      if (hit) { openTopic(hit.chapterId, last); return }
    }
  }, [index])

  const openChapter = cid => {
    setView({ kind: 'chapter', chapterId: cid })
    setShowTree(false)
    const ch = index.chapters[cid]
    setOpenBooks(s => new Set([...s, ch.bookId]))
    setOpenChapters(s => new Set([...s, cid]))
    loadHistoryChapter(cid).then(setChapter)
    scrollTop()
  }

  const openTopic = (cid, tid) => {
    setView({ kind: 'topic', chapterId: cid, topicId: tid })
    setShowTree(false)
    const ch = index.chapters[cid]
    setOpenBooks(s => new Set([...s, ch.bookId]))
    setOpenChapters(s => new Set([...s, cid]))
    loadHistoryChapter(cid).then(setChapter)
    writeHistoryProgress({ last: tid })
    scrollTop()
  }

  const scrollTop = () => {
    requestAnimationFrame(() => {
      const el = document.querySelector('.sk-body') || window
      if (el === window) window.scrollTo({ top: 0, behavior: 'smooth' })
      else el.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  const flat = useMemo(() => (index ? flatTopics(index) : []), [index])
  const pos = view.kind === 'topic' ? flat.findIndex(f => f.topic.id === view.topicId) : -1
  const prev = pos > 0 ? flat[pos - 1] : null
  const next = pos >= 0 && pos < flat.length - 1 ? flat[pos + 1] : null

  const gotoFlat = item => {
    if (!item) return
    markTopicDone(view.topicId)
    openTopic(item.chapterId, item.topic.id)
  }

  if (!index) return <div className="hn-loading">Loading History notes…</div>

  const doneCount = (readHistoryProgress().done || []).length
  const totalTopics = flat.length
  const activeChapterId = view.chapterId
  const activeTopicId = view.topicId
  const crumb = (() => {
    if (view.kind === 'overview') return [{ label: 'History' }]
    const ch = index.chapters[view.chapterId]
    const book = index.books.find(b => b.id === ch.bookId)
    const out = [{ label: 'History', go: () => setView({ kind: 'overview' }) }, { label: book.title, go: () => setView({ kind: 'overview' }) }]
    out.push({ label: `Chapter ${ch.num}`, go: () => openChapter(ch.id) })
    if (view.kind === 'topic') {
      const t = ch.topics.find(x => x.id === activeTopicId)
      out.push({ label: t ? t.title : '' })
    }
    return out
  })()

  const tree = (
    <nav className="hn-tree" aria-label="History chapters">
      <div className="hn-tree-head">
        <b>CUET History</b>
        <span>{doneCount}/{totalTopics} topics done</span>
      </div>
      {index.books.map(b => {
        const open = openBooks.has(b.id)
        return (
          <section className="hn-book" key={b.id}>
            <button className="hn-book-btn" aria-expanded={open}
              onClick={() => setOpenBooks(s => { const n = new Set(s); n.has(b.id) ? n.delete(b.id) : n.add(b.id); return n })}>
              <span className="hn-caret">{open ? '▾' : '▸'}</span>
              <span>{b.title}</span>
            </button>
            {open && (
              <ul className="hn-chapters">
                {(b.chapterIds || []).map(cid => {
                  const ch = index.chapters[cid]
                  if (!ch) return null
                  const chOpen = openChapters.has(cid)
                  return (
                    <li key={cid}>
                      <button
                        className={'hn-tree-ch' + (activeChapterId === cid ? ' on' : '')}
                        aria-expanded={chOpen}
                        onClick={() => { openChapter(cid); setOpenChapters(s => { const n = new Set(s); n.add(cid); return n }) }}>
                        <span className="hn-caret" onClick={e => {
                          e.stopPropagation()
                          setOpenChapters(s => { const n = new Set(s); n.has(cid) ? n.delete(cid) : n.add(cid); return n })
                        }}>{chOpen ? '▾' : '▸'}</span>
                        <span className="hn-tree-num">{String(ch.num).padStart(2, '0')}</span>
                        <span className="hn-tree-title">{ch.title}</span>
                        <ImpBadge level={ch.importance} />
                      </button>
                      {chOpen && (
                        <ul className="hn-topics">
                          {ch.topics.map(t => (
                            <li key={t.id}>
                              <button
                                className={'hn-tree-tp' + (activeTopicId === t.id ? ' on' : '')}
                                onClick={() => openTopic(cid, t.id)}>
                                <span className="hn-tree-num">{t.num}</span>
                                <span className="hn-tree-title">{t.title}</span>
                                <ImpBadge level={t.importance} />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        )
      })}
    </nav>
  )

  return (
    <div className="hn-shell">
      <div className="hn-mobilebar">
        <button className="hn-btn ghost" onClick={() => setShowTree(v => !v)}>
          {showTree ? 'Hide chapters' : 'Chapters'}
        </button>
        <span className="hn-mobilewhere">
          {view.kind === 'overview' ? 'History' : index.chapters[view.chapterId]?.title}
        </span>
      </div>

      <aside className={'hn-side' + (showTree ? ' open' : '')}>{tree}</aside>

      <main className="hn-main" ref={pageRef}>
        <div className="hn-crumbs">
          {crumb.map((c, i) => (
            <span key={i}>
              {c.go ? <button onClick={c.go}>{c.label}</button> : <b>{c.label}</b>}
              {i < crumb.length - 1 && <i>›</i>}
            </span>
          ))}
        </div>

        {view.kind === 'overview' && (
          <HistoryOverview index={index} onOpenChapter={openChapter} onOpenTopic={id => openTopic(id.split('-')[0], id)} />
        )}

        {view.kind === 'chapter' && chapter && chapter.id === view.chapterId && (
          <HistoryChapter
            chapter={chapter}
            importanceLabels={index.importanceLabels}
            onOpenTopic={tid => openTopic(view.chapterId, tid)}
            onBack={() => setView({ kind: 'overview' })}
          />
        )}

        {view.kind === 'topic' && chapter && chapter.id === view.chapterId && (() => {
          const topic = chapter.topics.find(t => t.id === view.topicId)
          if (!topic) return null
          return (
            <HistoryTopic
              chapter={chapter}
              topic={topic}
              onBack={() => openChapter(view.chapterId)}
              hasPrev={!!prev}
              hasNext={!!next}
              onPrev={() => gotoFlat(prev)}
              onNext={() => gotoFlat(next)}
              onMarkDone={() => { markTopicDone(view.topicId); record?.({ title: 'History notes', subject: 'History', detail: topic.title, pct: 70 }) }}
            />
          )
        })()}
      </main>
    </div>
  )
}
