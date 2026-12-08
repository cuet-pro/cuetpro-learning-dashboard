import { useEffect, useMemo, useRef, useState } from 'react'
import { markActivity, unmarkActivity, toggleKnownTerm, topicState } from '../../lib/econNotes'

/* ── text mini-markup: **bold** *italic* _{sub} ^{sup} ─────────────────── */
export function inxFmt(s) {
  if (s == null) return ''
  let out = String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
  out = out.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
  out = out.replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
  return out
}

const F = ({ s }) => <span dangerouslySetInnerHTML={{ __html: inxFmt(s) }} />

function SectionHead({ title, id, done, onToggle, extra }) {
  return (
    <header className="ec-sec-head">
      <h3 className="hn-h3">{title}</h3>
      <div className="ec-sec-tools">
        {extra}
        {onToggle && (
          <button className={'hn-mini' + (done ? ' on ok' : '')} onClick={onToggle}>
            {done ? 'Done' : 'Mark done'}
          </button>
        )}
      </div>
    </header>
  )
}

/* ── graphs ───────────────────────────────────────────────────────────── */
function Graph({ g }) {
  const [P, setP] = useState(() => {
    const o = {}
    for (const p of g.params || []) o[p.k] = p.val
    return o
  })
  const W = 420, H = 260, pad = 38
  const xmax = g.xmax || 10, ymax = g.ymax || 100
  const sx = x => pad + (x / xmax) * (W - pad - 12)
  const sy = y => H - pad - (Math.max(0, y) / ymax) * (H - pad - 14)

  const curves = (g.curves || []).map(c => {
    let pts = []
    try {
      const raw = typeof c.pts === 'function' ? c.pts(P) : (Array.isArray(c.pts) ? c.pts : [])
      pts = (raw || []).filter(p => p && isFinite(p[0]) && isFinite(p[1]))
    } catch { pts = [] }
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(' ')
    return { ...c, d }
  })

  const lines = (g.lines || []).map(l => {
    let y = null
    try {
      const v = typeof l.h === 'function' ? l.h(P) : l.h
      if (isFinite(v)) y = v
    } catch { y = null }
    return { ...l, y }
  })

  const reads = (g.reads || []).map(r => {
    try { return typeof r === 'function' ? r(P) : r } catch { return null }
  }).filter(Boolean)

  const palette = ['var(--primary)', 'var(--warning)', 'var(--info)', 'var(--violet)']

  return (
    <div className="ec-graph">
      <div className="ec-graph-head">
        <b>{g.title}</b>
        <button className="hn-mini" onClick={() => setP(Object.fromEntries((g.params || []).map(p => [p.k, p.val])))}>Reset</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="ec-svg" role="img" aria-label={g.title}>
        {(g.gridy || []).map(v => (
          <g key={'gy' + v}>
            <line x1={pad} x2={W - 12} y1={sy(v)} y2={sy(v)} className="ec-grid" />
            <text x={pad - 6} y={sy(v) + 3} textAnchor="end" className="ec-axis-t">{v}</text>
          </g>
        ))}
        {(g.gridx || []).map(v => (
          <g key={'gx' + v}>
            <line y1={H - pad} y2={14} x1={sx(v)} x2={sx(v)} className="ec-grid" />
            <text x={sx(v)} y={H - pad + 13} textAnchor="middle" className="ec-axis-t">{v}</text>
          </g>
        ))}
        <line x1={pad} x2={W - 12} y1={H - pad} y2={H - pad} className="ec-axis" />
        <line x1={pad} x2={pad} y1={14} y2={H - pad} className="ec-axis" />
        {lines.map((l, i) => l.y != null && (
          <line key={'l' + i} x1={pad} x2={W - 12} y1={sy(l.y)} y2={sy(l.y)}
            stroke={palette[l.c ?? 1]} strokeDasharray="5 4" strokeWidth="1.6" />
        ))}
        {curves.map((c, i) => c.d && (
          <path key={'c' + i} d={c.d} fill="none" stroke={palette[c.c ?? 0]} strokeWidth={c.w || 2.6}
            strokeLinecap="round" strokeLinejoin="round" />
        ))}
        <text x={W / 2} y={H - 4} textAnchor="middle" className="ec-axis-lbl">{g.x}</text>
        <text x={12} y={H / 2} textAnchor="middle" transform={`rotate(-90 12 ${H / 2})`} className="ec-axis-lbl">{g.y}</text>
      </svg>
      {(g.params || []).length > 0 && (
        <div className="ec-sliders">
          {g.params.map(p => (
            <label key={p.k} className="ec-slider">
              <span>{p.label} <b>{P[p.k]}</b></span>
              <input type="range" min={p.min} max={p.max} step={p.step} value={P[p.k]}
                onChange={e => setP(s => ({ ...s, [p.k]: Number(e.target.value) }))} />
            </label>
          ))}
        </div>
      )}
      {reads.length > 0 && (
        <ul className="ec-reads">
          {reads.map((r, i) => (
            <li key={i} className={String(r).startsWith('!') ? 'warn' : ''}><F s={String(r).replace(/^!/, '')} /></li>
          ))}
        </ul>
      )}
      {g.hint && <p className="hn-hint"><F s={g.hint} /></p>}
    </div>
  )
}

/* ── calculators ──────────────────────────────────────────────────────── */
function Calc({ c }) {
  const [P, setP] = useState(() => Object.fromEntries((c.inputs || []).map(i => [i.k, i.val])))
  return (
    <div className="ec-calc">
      <b>{c.title}</b>
      <div className="ec-sliders">
        {(c.inputs || []).map(i => (
          <label key={i.k} className="ec-slider">
            <span>{i.label} <b>{P[i.k]}</b></span>
            <input type="range" min={i.min} max={i.max} step={i.step} value={P[i.k]}
              onChange={e => setP(s => ({ ...s, [i.k]: Number(e.target.value) }))} />
          </label>
        ))}
      </div>
      <div className="ec-outs">
        {(c.outs || []).map((o, i) => {
          let v = ''
          try { v = o.f ? o.f(P) : '' } catch { v = '—' }
          if (typeof v === 'number' && isFinite(v)) v = String(Math.round(v * 100) / 100)
          return <div className="ec-out" key={i}><span>{o.label}</span><b>{v}</b></div>
        })}
      </div>
      {c.hint && <p className="hn-hint"><F s={c.hint} /></p>}
    </div>
  )
}

/* ── charts ───────────────────────────────────────────────────────────── */
function Chart({ ch }) {
  const [guess, setGuess] = useState(false)
  const rows = ch.d || []
  const max = ch.max || Math.max(...rows.map(r => Number(r[1]) || 0), 1)
  const palette = ['var(--primary)', 'var(--info)', 'var(--violet)', 'var(--warning)', 'var(--success)']
  return (
    <div className="ec-chart">
      <div className="ec-graph-head">
        <b>{ch.title}</b>
        <button className={'hn-mini' + (guess ? ' on warn' : '')} onClick={() => setGuess(g => !g)}>
          {guess ? 'Show values' : 'Guess first'}
        </button>
      </div>
      <div className={ch.type === 'donut' ? 'ec-donut' : 'ec-bars'}>
        {ch.type === 'donut' ? (
          <Donut rows={rows} max={max} palette={palette} guess={guess} unit={ch.unit || ''} />
        ) : rows.map((r, i) => (
          <div className="ec-bar-row" key={i}>
            <span className="ec-bar-lbl">{r[0]}</span>
            <span className="ec-bar-track">
              <i style={{ width: ((Number(r[1]) || 0) / max) * 100 + '%', background: palette[i % palette.length] }} />
            </span>
            <span className="ec-bar-val">{guess ? '—' : (r[1] + (ch.unit || ''))}</span>
          </div>
        ))}
      </div>
      {ch.note && <p className="hn-hint"><F s={ch.note} /></p>}
    </div>
  )
}

function Donut({ rows, max, palette, guess, unit }) {
  const total = rows.reduce((n, r) => n + (Number(r[1]) || 0), 0) || 1
  let acc = 0
  const R = 54, C = 2 * Math.PI * R
  return (
    <div className="ec-donut-wrap">
      <svg viewBox="0 0 140 140" className="ec-donut-svg">
        {rows.map((r, i) => {
          const frac = (Number(r[1]) || 0) / total
          const el = (
            <circle key={i} cx="70" cy="70" r={R} fill="none" stroke={palette[i % palette.length]}
              strokeWidth="18" strokeDasharray={`${(frac * C).toFixed(2)} ${C}`}
              strokeDashoffset={-acc * C} transform="rotate(-90 70 70)" />
          )
          acc += frac
          return el
        })}
      </svg>
      <ul className="ec-legend">
        {rows.map((r, i) => (
          <li key={i}><i style={{ background: palette[i % palette.length] }} />{r[0]}
            <b>{guess ? '—' : (r[1] + unit)}</b></li>
        ))}
      </ul>
    </div>
  )
}

/* ── rapid fire: classify ─────────────────────────────────────────────── */
function SortGame({ data }) {
  const items = data.items || []
  const [i, setI] = useState(0)
  const [pick, setPick] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const item = items[i]

  const choose = k => {
    if (pick !== null) return
    setPick(k)
    if (k === item[1]) setScore(s => s + 1)
  }
  const next = () => {
    if (i + 1 >= items.length) { setDone(true); return }
    setI(n => n + 1); setPick(null)
  }
  const restart = () => { setI(0); setPick(null); setScore(0); setDone(false) }

  if (!items.length) return null
  if (done) {
    const perfect = score === items.length
    return (
      <div className="ec-quiz-done">
        <b>{score} / {items.length} correct</b>
        <span>{perfect ? 'Section cleared.' : 'Try again to clear this section.'}</span>
        <button className="hn-btn ghost" onClick={restart}>Retry</button>
      </div>
    )
  }
  return (
    <div className="ec-quiz">
      <div className="ec-quiz-meta"><span>{data.title}</span><b>{i + 1}/{items.length}</b></div>
      <p className="ec-quiz-q"><F s={item[0]} /></p>
      <div className="ec-cats">
        {(data.cats || []).map((c, k) => (
          <button key={k} disabled={pick !== null}
            className={'ec-cat' + (pick !== null && k === item[1] ? ' ok' : '') + (pick === k && k !== item[1] ? ' bad' : '')}
            onClick={() => choose(k)}>{c}</button>
        ))}
      </div>
      {pick !== null && (
        <>
          <p className={'ec-fb ' + (pick === item[1] ? 'ok' : 'bad')}>
            {pick === item[1] ? 'Correct!' : 'Not quite.'} <F s={item[2]} />
          </p>
          <button className="hn-btn" onClick={next}>{i + 1 >= items.length ? 'Finish' : 'Next'}</button>
        </>
      )}
    </div>
  )
}

/* ── rapid fire: true / false ─────────────────────────────────────────── */
function TfGame({ items }) {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  if (!items || !items.length) return null
  const item = items[i]
  const choose = v => {
    if (pick !== null) return
    setPick(v)
    if (v === !!item[1]) setScore(s => s + 1)
  }
  const next = () => {
    if (i + 1 >= items.length) { setDone(true); return }
    setI(n => n + 1); setPick(null)
  }
  if (done) {
    return (
      <div className="ec-quiz-done">
        <b>{score} / {items.length} correct</b>
        <span>{score === items.length ? 'CUET trap cleared.' : 'Retry to clear this section.'}</span>
        <button className="hn-btn ghost" onClick={() => { setI(0); setPick(null); setScore(0); setDone(false) }}>Retry</button>
      </div>
    )
  }
  return (
    <div className="ec-quiz">
      <div className="ec-quiz-meta"><span>CUET trap: true or false?</span><b>{i + 1}/{items.length}</b></div>
      <p className="ec-quiz-q"><F s={item[0]} /></p>
      <div className="ec-cats">
        <button className={'ec-cat' + (pick !== null && item[1] === true ? ' ok' : '') + (pick === true && item[1] !== true ? ' bad' : '')}
          disabled={pick !== null} onClick={() => choose(true)}>True</button>
        <button className={'ec-cat' + (pick !== null && item[1] === false ? ' ok' : '') + (pick === false && item[1] !== false ? ' bad' : '')}
          disabled={pick !== null} onClick={() => choose(false)}>False</button>
      </div>
      {pick !== null && (
        <>
          <p className={'ec-fb ' + (pick === !!item[1] ? 'ok' : 'bad')}>
            {pick === !!item[1] ? 'Correct!' : 'Not quite.'} <F s={item[2]} />
          </p>
          <button className="hn-btn" onClick={next}>{i + 1 >= items.length ? 'Finish' : 'Next'}</button>
        </>
      )}
    </div>
  )
}

/* ── recall (cloze) ───────────────────────────────────────────────────── */
function Cloze({ lines }) {
  const [open, setOpen] = useState(() => new Set())
  if (!lines || !lines.length) return null
  return (
    <div className="ec-cloze">
      {lines.map((line, li) => {
        const parts = String(line).split(/(\[\[[^\]]+\]\])/g)
        return (
          <p key={li}>
            {parts.map((p, pi) => {
              const m = p.match(/^\[\[(.+)\]\]$/)
              if (!m) return <span key={pi} dangerouslySetInnerHTML={{ __html: inxFmt(p) }} />
              const key = li + ':' + pi
              return (
                <button key={pi} className={'hn-blank' + (open.has(key) ? ' open' : '')}
                  onClick={() => setOpen(s => { const n = new Set(s); n.has(key) ? n.delete(key) : n.add(key); return n })}>
                  {open.has(key) ? m[1] : '·····'}
                </button>
              )
            })}
          </p>
        )
      })}
    </div>
  )
}

/* ── main renderer ────────────────────────────────────────────────────── */
export default function InxRenderer({ topic, data }) {
  const [st, setSt] = useState(() => topicState(topic.id))
  const refresh = () => setSt(topicState(topic.id))
  const toggle = id => {
    if (st.done.includes(id)) unmarkActivity(topic.id, id)
    else markActivity(topic.id, id)
    refresh()
  }
  const doneOf = id => st.done.includes(id)
  const [tryOpen, setTryOpen] = useState(false)
  const [flowOpen, setFlowOpen] = useState(() => new Set())
  const [stepsShown, setStepsShown] = useState(1)

  if (!data) return <p className="muted-empty">Interactive notes for this topic are not available.</p>

  const formulas = Array.isArray(data.formula) ? data.formula : (data.formula ? [data.formula] : [])
  const tables = data.tables || (data.table ? [data.table] : [])

  return (
    <div className="ec-inx ec-notes">
      {data.hook && (
        <section className="ec-hero">
          <span className="hn-kicker">Topic snapshot · NCERT-based · no need to read the book</span>
          <p className="ec-hook"><F s={data.hook} /></p>
          {data.cuet && <p className="ec-cuet"><b>Why CUET asks this:</b> <F s={data.cuet} /></p>}
        </section>
      )}

      {(data.tiles || []).length > 0 && (
        <div className="ec-tiles">
          {data.tiles.map((t, i) => (
            <div className="ec-tile" key={i}><b>{t[0]}</b><span><F s={t[1]} /></span></div>
          ))}
        </div>
      )}

      {(data.learn || []).length > 0 && (
        <section>
          <SectionHead title="Understand it" id="learn" done={doneOf('learn')} onToggle={() => toggle('learn')} />
          <div className="ec-learn">
            {data.learn.map((l, i) => (
              <article className={'ec-learn-card' + (l.wide ? ' wide' : '')} key={i}>
                <h4 className="hn-h5"><F s={l.h} /></h4>
                <p><F s={l.p} /></p>
                {l.l && <ul className="hn-bullets">{l.l.map((x, k) => <li key={k}><F s={x} /></li>)}</ul>}
              </article>
            ))}
          </div>
        </section>
      )}

      {formulas.length > 0 && (
        <section>
          <SectionHead title="Formulas" id="formula" done={doneOf('formula')} onToggle={() => toggle('formula')} />
          <div className="ec-formulas">
            {formulas.map((f, i) => (
              <div className="ec-formula" key={i}>
                {f.title && <b>{f.title}</b>}
                <div className="ec-eq">{f.eq}</div>
                {f.note && <p className="hn-hint"><F s={f.note} /></p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.try && (
        <section>
          <SectionHead title="Try this first" id="try" done={doneOf('try')} onToggle={() => toggle('try')} />
          <div className="ec-try">
            <p className="ec-quiz-q"><F s={data.try.q} /></p>
            {!tryOpen
              ? <button className="hn-btn ghost" onClick={() => setTryOpen(true)}>Reveal the working</button>
              : (
                <>
                  <ol className="hn-bullets">{(data.try.steps || []).map((s, i) => <li key={i}><F s={s} /></li>)}</ol>
                  <p className="ec-answer"><b>Answer:</b> <F s={data.try.a} /></p>
                </>
              )}
          </div>
        </section>
      )}

      {(data.graphs || []).length > 0 && (
        <section>
          <SectionHead title="Interactive graphs" id="graphs" done={doneOf('graphs')} onToggle={() => toggle('graphs')} />
          <div className="hn-stack">{data.graphs.map((g, i) => <Graph g={g} key={i} />)}</div>
        </section>
      )}

      {(data.calcs || []).length > 0 && (
        <section>
          <SectionHead title="Calculators" id="calcs" done={doneOf('calcs')} onToggle={() => toggle('calcs')} />
          <div className="hn-stack">{data.calcs.map((c, i) => <Calc c={c} key={i} />)}</div>
        </section>
      )}

      {tables.length > 0 && (
        <section>
          <SectionHead title="Tables" id="tables" done={doneOf('tables')} onToggle={() => toggle('tables')} />
          <div className="hn-stack">
            {tables.map((tb, i) => (
              <div key={i}>
                {tb.title && <b className="ec-tbl-title">{tb.title}</b>}
                <div className="hn-table-wrap">
                  <table className="hn-table">
                    <thead><tr>{(tb.head || []).map((h, k) => <th key={k}>{h}</th>)}</tr></thead>
                    <tbody>
                      {(tb.rows || []).map((r, k) => (
                        <tr key={k} className={tb.hl && tb.hl.includes(k) ? 'hl' : ''}>
                          {r.map((c, j) => <td key={j}><F s={c} /></td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {tb.note && <p className="hn-hint"><F s={tb.note} /></p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {(data.charts || []).length > 0 && (
        <section>
          <SectionHead title="Charts" id="charts" done={doneOf('charts')} onToggle={() => toggle('charts')} />
          <div className="hn-stack">{data.charts.map((c, i) => <Chart ch={c} key={i} />)}</div>
        </section>
      )}

      {data.flow && (
        <section>
          <SectionHead title="How it flows" id="flow" done={doneOf('flow')} onToggle={() => toggle('flow')} />
          <p className="hn-hint">{data.flow.title}</p>
          <div className="ec-flow">
            {(data.flow.items || []).map((it, i) => (
              <button key={i} className={'ec-flow-item' + (flowOpen.has(i) ? ' open' : '')}
                onClick={() => setFlowOpen(s => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n })}>
                <b>{it[0]}</b>
                {flowOpen.has(i) && <span><F s={it[1]} /></span>}
              </button>
            ))}
          </div>
        </section>
      )}

      {(data.steps || []).length > 0 && (
        <section>
          <SectionHead title="Step by step" id="steps" done={doneOf('steps')} onToggle={() => toggle('steps')} />
          <ol className="hn-bullets">
            {data.steps.slice(0, stepsShown).map((s, i) => <li key={i}><F s={typeof s === 'string' ? s : s[1] || s[0]} /></li>)}
          </ol>
          {stepsShown < data.steps.length && (
            <button className="hn-btn ghost" onClick={() => setStepsShown(n => n + 1)}>Reveal next</button>
          )}
        </section>
      )}

      {data.cmp && (
        <section>
          <SectionHead title="Compare" id="cmp" done={doneOf('cmp')} onToggle={() => toggle('cmp')} />
          <div className="hn-table-wrap">
            <table className="hn-table">
              <thead><tr><th></th><th>{data.cmp.a}</th><th>{data.cmp.b}</th></tr></thead>
              <tbody>
                {(data.cmp.rows || []).map((r, i) => (
                  <tr key={i}><th>{r[0]}</th><td><F s={r[1]} /></td><td><F s={r[2]} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {(data.defs || []).length > 0 && (
        <section>
          <SectionHead title="Key terms" id="defs" done={doneOf('defs')} onToggle={() => toggle('defs')} />
          <div className="hn-flips">
            {data.defs.map(([term, def], i) => (
              <div className="ec-def-wrap" key={i}>
                <FlipDef term={term} def={def} known={st.known.includes(i)}
                  onKnow={() => { toggleKnownTerm(topic.id, i); refresh() }} />
              </div>
            ))}
          </div>
        </section>
      )}

      {(data.sort || data.tf) && (
        <section>
          <SectionHead title="Rapid fire" id="rapid" done={doneOf('rapid')} onToggle={() => toggle('rapid')} />
          <div className="hn-stack">
            {data.sort && <SortGame data={data.sort} />}
            {data.tf && <TfGame items={data.tf} />}
          </div>
        </section>
      )}

      {(data.cloze || []).length > 0 && (
        <section>
          <SectionHead title="Recall mode" id="cloze" done={doneOf('cloze')} onToggle={() => toggle('cloze')} />
          <Cloze lines={data.cloze} />
        </section>
      )}

      {(data.mn || (data.traps || []).length > 0) && (
        <section>
          <SectionHead title="Lock it in" id="lock" done={doneOf('lock')} onToggle={() => toggle('lock')} />
          {data.mn && <div className="ec-mn"><span className="hn-kicker">Memory trick</span><p><F s={data.mn} /></p></div>}
          {(data.traps || []).length > 0 && (
            <ul className="ec-traps">
              {data.traps.map((t, i) => <li key={i}><span>CUET trap</span> <F s={t} /></li>)}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}

function FlipDef({ term, def, known, onKnow }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={'ec-def' + (known ? ' known' : '')}>
      <button className="ec-def-face" onClick={() => setOpen(o => !o)} aria-pressed={open}>
        <b>{term}</b>
        {open && <span><F s={def} /></span>}
        {!open && <em>Tap to reveal</em>}
      </button>
      <button className={'hn-mini' + (known ? ' on ok' : '')} onClick={onKnow}>{known ? 'Known' : 'Know it?'}</button>
    </div>
  )
}
