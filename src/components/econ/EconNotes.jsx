import { useEffect, useMemo, useState } from 'react'
import { loadEconChapter, loadEconIndex } from '../../lib/econNotes'
import EconOverview from './EconOverview'
import EconChapter from './EconChapter'
import EconTopic from './EconTopic'
import './econ.css'
import './economics-notes.css'
import EconSprite from './EconSprite'

export default function EconNotes({ record }) {
  const [index, setIndex] = useState(null)
  const [chapter, setChapter] = useState(null)
  const [route, setRoute] = useState({ chapterId: null, topicId: null })
  const [treeOpen, setTreeOpen] = useState({})
  const [mobile, setMobile] = useState(false)

  useEffect(() => { loadEconIndex().then(setIndex) }, [])

  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    const t = p.get('topic') || p.get('t')
    const c = p.get('chapter') || p.get('c')
    if (index && t) {
      const found = Object.values(index.chapters).find(ch => ch.topics.some(x => x.id === t))
      if (found) setRoute({ chapterId: found.id, topicId: t })
    } else if (index && c && index.chapters[c]) {
      setRoute({ chapterId: c, topicId: null })
    }
  }, [index])

  useEffect(() => {
    if (!route.chapterId) { setChapter(null); return }
    let alive = true
    loadEconChapter(route.chapterId).then(c => { if (alive) setChapter(c) })
    return () => { alive = false }
  }, [route.chapterId])

  useEffect(() => {
    if (route.chapterId) setTreeOpen(o => ({ ...o, [route.chapterId]: true }))
  }, [route.chapterId])

  const flat = useMemo(() => {
    if (!index) return []
    const out = []
    for (const u of index.units) {
      for (const cid of u.chapterIds) {
        const c = index.chapters[cid]
        if (!c) continue
        for (const t of c.topics) out.push({ chapterId: cid, unit: u.id, topicId: t.id })
      }
    }
    return out
  }, [index])

  const pos = flat.findIndex(x => x.topicId === route.topicId)

  const openTopic = (chapterId, topicId) => {
    setRoute({ chapterId, topicId })
    setMobile(false)
    if (record) record({ title: 'Economics notes', subject: 'Economics', detail: topicId, pct: 45 })
    window.scrollTo({ top: 0 })
  }
  const openChapter = cid => { setRoute({ chapterId: cid, topicId: null }); setMobile(false); window.scrollTo({ top: 0 }) }
  const startChapter = cid => {
    const c = index?.chapters[cid]
    if (c?.topics?.length) openTopic(cid, c.topics[0].id)
  }

  if (!index) return <p className="muted-empty">Loading Economics notes…</p>

  const currentTopic = chapter && route.topicId ? chapter.topics.find(t => t.id === route.topicId) : null
  const curChapterMeta = route.chapterId ? index.chapters[route.chapterId] : null
  const curUnit = curChapterMeta ? index.units.find(u => u.id === curChapterMeta.unit) : null

  const goPrev = () => { if (pos > 0) { const p = flat[pos - 1]; openTopic(p.chapterId, p.topicId) } }
  const goNext = () => { if (pos >= 0 && pos < flat.length - 1) { const p = flat[pos + 1]; openTopic(p.chapterId, p.topicId) } }

  return (
    <div className="ec-shell">
      <EconSprite />
      <button className="ec-tree-toggle" onClick={() => setMobile(true)}>
        Chapters {curChapterMeta ? '· ' + curChapterMeta.title.slice(0, 26) : ''}
      </button>

      <aside className={'ec-tree' + (mobile ? ' open' : '')}>
        <div className="ec-tree-head">
          <b>CUET Economics</b>
          <button className="ec-tree-x" onClick={() => setMobile(false)} aria-label="Close">×</button>
        </div>
        <nav>
          {index.units.map(u => {
            const uOpen = treeOpen['u' + u.id] !== false
            return (
              <div className="ec-unit" key={u.id}>
                <button className="ec-unit-btn" aria-expanded={uOpen}
                  onClick={() => setTreeOpen(o => ({ ...o, ['u' + u.id]: !uOpen }))}>
                  <span>{u.title}</span><em>{u.chapterIds.length}</em>
                </button>
                {uOpen && u.chapterIds.map(cid => {
                  const c = index.chapters[cid]
                  if (!c) return null
                  const cOpen = !!treeOpen[cid]
                  const activeCh = route.chapterId === cid
                  return (
                    <div className="ec-ch" key={cid}>
                      <button className={'ec-ch-btn' + (activeCh && !route.topicId ? ' active' : '')}
                        aria-expanded={cOpen}
                        onClick={() => { setTreeOpen(o => ({ ...o, [cid]: !cOpen })); openChapter(cid) }}>
                        <span className="ec-ch-num">{String(c.num).padStart(2, '0')}</span>
                        <span className="ec-ch-title">{c.title}</span>
                        <span className={'hn-dot ' + c.importance} />
                      </button>
                      {cOpen && (
                        <ul className="ec-topics">
                          {c.topics.map(t => (
                            <li key={t.id}>
                              <button className={'ec-topic-btn' + (route.topicId === t.id ? ' active' : '')}
                                onClick={() => openTopic(cid, t.id)}>
                                <span className="ec-t-num">{t.num}</span>{t.title}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )
                })}
              </div>
            )
          })}
        </nav>
      </aside>

      {mobile && <div className="ec-scrim" onClick={() => setMobile(false)} />}

      <main className="ec-main">
        {!route.chapterId && (
          <EconOverview index={index} onOpenChapter={openChapter} onStart={startChapter} />
        )}

        {route.chapterId && !route.topicId && chapter && (
          <>
            <nav className="hn-crumb">
              <button onClick={() => setRoute({ chapterId: null, topicId: null })}>Economics</button>
              <span>›</span><span>{curUnit?.title}</span>
              <span>›</span><b>{chapter.title}</b>
            </nav>
            <EconChapter chapter={chapter} index={index} onOpenTopic={id => openTopic(route.chapterId, id)}
              onBack={() => setRoute({ chapterId: null, topicId: null })}
              onStart={() => chapter.topics[0] && openTopic(route.chapterId, chapter.topics[0].id)} />
          </>
        )}

        {currentTopic && (
          <>
            <nav className="hn-crumb">
              <button onClick={() => setRoute({ chapterId: null, topicId: null })}>Economics</button>
              <span>›</span>
              <button onClick={() => setRoute({ chapterId: route.chapterId, topicId: null })}>{chapter.title}</button>
              <span>›</span><b>{currentTopic.title}</b>
            </nav>
            <EconTopic chapter={chapter} topic={currentTopic}
              onBack={() => setRoute({ chapterId: route.chapterId, topicId: null })}
              onPrev={goPrev} onNext={goNext} hasPrev={pos > 0} hasNext={pos >= 0 && pos < flat.length - 1} />
          </>
        )}

        {route.chapterId && !chapter && <p className="muted-empty">Loading chapter…</p>}
      </main>
    </div>
  )
}
