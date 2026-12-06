import { useEffect, useMemo, useRef, useState } from 'react'
import {
  flatPolsciTopics, loadPolsciChapter, loadPolsciIndex,
  markPolsciTopicDone, readPolsciProgress, writePolsciProgress,
} from '../../lib/polsciNotes'
import { notesDeepLink, consumeNotesDeepLink } from '../../lib/notesProgress'
import { ImpBadge } from '../history/ui'
import PolSciOverview from './PolSciOverview'
import PolSciChapter from './PolSciChapter'
import PolSciTopic from './PolSciTopic'
import '../history/historynotes.css'
import './polsci.css'

export default function PolSciNotes({ record }) {
  const [index, setIndex] = useState(null)
  const [chapter, setChapter] = useState(null)
  const [view, setView] = useState({ kind: 'overview' })
  const [openBooks, setOpenBooks] = useState(() => new Set(['b1']))
  const [openChapters, setOpenChapters] = useState(() => new Set(['b1c1']))
  const [showTree, setShowTree] = useState(false)
  const init = useRef(false)

  useEffect(() => { loadPolsciIndex().then(setIndex) }, [])

  useEffect(() => {
    if (!index || init.current) return
    init.current = true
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
    const last = readPolsciProgress().last
    if (last) {
      const hit = flatPolsciTopics(index).find(f => f.topic.id === last)
      if (hit) openTopic(hit.chapterId, last)
    }
  }, [index])

  const openChapter = cid => {
    setView({ kind: 'chapter', chapterId: cid })
    setShowTree(false)
    const ch = index.chapters[cid]
    setOpenBooks(s => new Set([...s, ch.bookId]))
    setOpenChapters(s => new Set([...s, cid]))
    loadPolsciChapter(cid).then(setChapter)
  }

  const openTopic = (cid, tid) => {
    setView({ kind: 'topic', chapterId: cid, topicId: tid })
    setShowTree(false)
    const ch = index.chapters[cid]
    setOpenBooks(s => new Set([...s, ch.bookId]))
    setOpenChapters(s => new Set([...s, cid]))
    loadPolsciChapter(cid).then(setChapter)
    writePolsciProgress({ last: tid })
  }

  const flat = useMemo(() => (index ? flatPolsciTopics(index) : []), [index])
  const pos = view.kind === 'topic' ? flat.findIndex(f => f.topic.id === view.topicId) : -1
  const prev = pos > 0 ? flat[pos - 1] : null
  const next = pos >= 0 && pos < flat.length - 1 ? flat[pos + 1] : null
  const goto = item => {
    if (!item) return
    markPolsciTopicDone(view.topicId)
    openTopic(item.chapterId, item.topic.id)
  }

  if (!index) return <div className="hn-loading">Loading Political Science notes…</div>

  const doneCount = (readPolsciProgress().done || []).length
  const crumb = (() => {
    if (view.kind === 'overview') return [{ label: 'Political Science' }]
    const ch = index.chapters[view.chapterId]
    const book = index.books.find(b => b.id === ch.bookId)
    const out = [
      { label: 'Political Science', go: () => setView({ kind: 'overview' }) },
      { label: book.title, go: () => setView({ kind: 'overview' }) },
      { label: `Chapter ${ch.num}`, go: () => openChapter(ch.id) },
    ]
    if (view.kind === 'topic') {
      const t = ch.topics.find(x => x.id === view.topicId)
      out.push({ label: t ? t.title : '' })
    }
    return out
  })()

  const tree = (
    <nav className="hn-tree" aria-label="Political Science chapters">
      <div className="hn-tree-head">
        <b>CUET Political Science</b>
        <span>{doneCount}/{flat.length} topics done</span>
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
                      <button className={'hn-tree-ch' + (view.chapterId === cid ? ' on' : '')}
                        aria-expanded={chOpen}
                        onClick={() => { openChapter(cid); setOpenChapters(s => new Set([...s, cid])) }}>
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
                              <button className={'hn-tree-tp' + (view.topicId === t.id ? ' on' : '')}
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
        <button className="hn-btn ghost" onClick={() => setShowTree(v => !v)}>{showTree ? 'Hide chapters' : 'Chapters'}</button>
        <span className="hn-mobilewhere">{view.kind === 'overview' ? 'Political Science' : index.chapters[view.chapterId]?.title}</span>
      </div>

      <aside className={'hn-side' + (showTree ? ' open' : '')}>{tree}</aside>

      <main className="hn-main">
        <div className="hn-crumbs">
          {crumb.map((c, i) => (
            <span key={i}>
              {c.go ? <button onClick={c.go}>{c.label}</button> : <b>{c.label}</b>}
              {i < crumb.length - 1 && <i>›</i>}
            </span>
          ))}
        </div>

        {view.kind === 'overview' && (
          <PolSciOverview index={index} onOpenChapter={openChapter} onOpenTopic={id => openTopic(id.split('-')[0], id)} />
        )}

        {view.kind === 'chapter' && chapter && chapter.id === view.chapterId && (
          <PolSciChapter chapter={chapter} importanceLabels={index.importanceLabels}
            onOpenTopic={tid => openTopic(view.chapterId, tid)}
            onBack={() => setView({ kind: 'overview' })} />
        )}

        {view.kind === 'topic' && chapter && chapter.id === view.chapterId && (() => {
          const topic = chapter.topics.find(t => t.id === view.topicId)
          if (!topic) return null
          return (
            <PolSciTopic chapter={chapter} topic={topic}
              onBack={() => openChapter(view.chapterId)}
              hasPrev={!!prev} hasNext={!!next}
              onPrev={() => goto(prev)} onNext={() => goto(next)}
              onMarkDone={() => { markPolsciTopicDone(view.topicId); record?.({ title: 'Political Science notes', subject: 'Political Science', detail: topic.title, pct: 70 }) }} />
          )
        })()}
      </main>
    </div>
  )
}
