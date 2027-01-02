/* Renders a question stem, turning the flattened "Match List-I with List-II"
   blobs that paper/PDF sources ship into a real two-column table.

   Four source shapes exist in the banks:
     1. inline pairs — "(A) Supervision (I) Process of exchange …"
     2. dot pairs    — "a. Ellora caves I. Jaipur b. Amer Fort II. Agra …"
     3. sequential   — "List-I (A) Second visit … (B) … List-II (I) July 1966 (II) …"
     4. dashed rows  — "(a) India's percentage … — (i) 1,869 cubic km"
   Printing any of them verbatim is what Aditi called "raw content me jo table me
   h content vo as a text aa rha h". Everything else stays pre-wrap text. */
import katex from 'katex'
import 'katex/dist/katex.min.css'
import './questionText.css'

const PAIR = /\(([A-E])\)\s*(.*?)\s*\((I{1,3}V?|IV|V)\)\s*(.*?)(?=\s*\([A-E]\)\s|\s*Choose the correct|\s*$)/g
const DOT = /(?:^|\s)([A-Ea-e])\.\s+(.*?)\s+(I{1,3}|IV|V|i{1,3}|iv|v)\.\s+(.*?)(?=\s[A-Ea-e]\.\s|\s*Choose the correct|\s*$)/g
const L1 = /^list\s*-?\s*i(?!i)\b/i
const L2 = /^list\s*-?\s*ii\b/i
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI']

const head = l => l.replace(/\s+/g, ' ').trim()
const isHeaderLine = l => !/^match\b/i.test(head(l)) && head(l).length < 80
const strip = l => l.replace(/^\(?([A-Ea-e]|[IVXivx]+)\)?[.)]\s*/, '').trim()

/* ── 1 + 2: the two lists sit side by side ─────────────────────────── */
function pairShapes(text) {
  const cut = text.search(/Choose the correct answer/i)
  const tail = cut > 0 ? text.slice(cut).trim() : ''

  const dots = []
  let d
  DOT.lastIndex = 0
  while ((d = DOT.exec(text))) {
    const l = head(d[2])
    const r = head(d[4])
    if (l && r) dots.push([d[1].toUpperCase(), l, d[3].toUpperCase(), r])
  }
  if (dots.length >= 2) {
    const start = text.search(/(?:^|\s)[A-Ea-e]\.\s/)
    return { intro: text.slice(0, start < 0 ? 0 : start).replace(/list\s*-?\s*i\s*list\s*-?\s*ii/i, '').trim(), pairs: dots, tail }
  }

  /* any-case paren pairs: "(a) Shivkumar Sharma (i) Santoor", "(a) Avesta (I) Jew" */
  const lowP = /\(([a-eA-E])\)\s*(.*?)\s*\((I{1,3}V?|IV|V|i{1,3}v?|iv|v)\)\s*(.*?)(?=\s*\([a-eA-E]\)\s|\s*Choose the correct|\s*$)/g
  const lowPairs = []
  let lp
  while ((lp = lowP.exec(text))) {
    const l = head(lp[2])
    const r = head(lp[4])
    if (l && r) lowPairs.push([lp[1].toUpperCase(), l, lp[3].toUpperCase(), r])
  }
  if (lowPairs.length >= 2) {
    const start = text.indexOf('(')
    return { intro: text.slice(0, start < 0 ? 0 : start).replace(/list\s*-?\s*i.*?list\s*-?\s*ii\s*(?:\([^)]*\))?/i, '').trim(), pairs: lowPairs, tail }
  }

  /* numbered left column: "(1) Barometer (I) To examine internal parts of body" */
  const numP = /\((\d)\)\s*(.*?)\s*\((I{1,3}V?|IV|V|i{1,3}v?|iv|v)\)\s*(.*?)(?=\s*\(\d\)\s|\s*Choose the correct|\s*$)/g
  const numPairs = []
  let np
  while ((np = numP.exec(text))) {
    const l = head(np[2])
    const r = head(np[4])
    if (l && r) numPairs.push([String.fromCharCode(64 + Number(np[1])), l, np[3].toUpperCase(), r])
  }
  if (numPairs.length >= 2) {
    const start = text.indexOf('(')
    return { intro: text.slice(0, start < 0 ? 0 : start).replace(/list\s*-?\s*i.*?list\s*-?\s*ii\s*(?:\([^)]*\))?/i, '').trim(), pairs: numPairs, tail }
  }

  const paren = []
  let m
  PAIR.lastIndex = 0
  while ((m = PAIR.exec(text))) {
    const l = head(m[2])
    const r = head(m[4])
    if (l && r) paren.push([m[1], l, m[3], r])
  }
  if (paren.length >= 2) {
    const start = text.indexOf('(')
    return { intro: text.slice(0, start < 0 ? 0 : start).replace(/list\s*-?\s*i\s*list\s*-?\s*ii/i, '').trim(), pairs: paren, tail }
  }
  return null
}

/* ── 3: two sequential runs, one per list ──────────────────────────── */
function collectRun(section, kind) {
  const re = kind === 'L'
    ? /(?:^|\s)(?:\(([A-Ea-e])\)|([A-Ea-e])[.)])\s*/g
    : /(?:^|\s)(?:\((I{1,3}V?|IV|V|i{1,3}v?|iv|v)\)|(I{1,3}V?|IV|V|i{1,3}v?|iv|v)[.)])\s*/g
  const marks = []
  let m
  re.lastIndex = 0
  while ((m = re.exec(section))) {
    marks.push({ idx: m.index, end: re.lastIndex, label: (m[1] || m[2] || '').toUpperCase() })
  }
  const want = kind === 'L' ? ['A', 'B', 'C', 'D', 'E'] : ROMAN
  const out = []
  for (let i = 0; i < marks.length; i++) {
    if (marks[i].label !== want[out.length]) break   /* keep only the ordered run */
    const text = section.slice(marks[i].end, i + 1 < marks.length ? marks[i + 1].idx : section.length)
    out.push([marks[i].label, head(text)])
  }
  return out.filter(x => x[1])
}

function sequential(text) {
  /* drop the "Match List-I with List-II" title first, otherwise the title's own
     "List - I" / "List - II" become the section boundaries and both runs end up
     empty (the English / GAT papers hit exactly this). */
  const title = /match[^.]{0,90}?list\s*-?\s*i\b[^]{0,60}?list\s*-?\s*ii\s*(?:\([^)]*\))?[.:,]?\s*/i
  const tm = text.match(title)
  const start = tm ? tm.index + tm[0].length : 0
  const body = text.slice(start)
  const i1 = body.search(/list\s*-?\s*i(?!i)\b/i)
  const i2 = body.search(/list\s*-?\s*ii\b/i)
  if (i1 < 0 || i2 < 0 || i2 <= i1) return null
  const cut = body.search(/Choose the correct answer/i)
  const a = collectRun(body.slice(i1, i2), 'L')
  const b = collectRun(body.slice(i2, cut > 0 ? cut : body.length), 'R')
  const n = Math.min(a.length, b.length)
  if (n < 2) return null
  return {
    intro: text.slice(0, start).trim(),
    pairs: Array.from({ length: n }, (_, k) => [a[k][0], a[k][1], b[k][0], b[k][1]]),
    tail: cut > 0 ? body.slice(cut).trim() : '',
  }
}

/* ── 4: "left — right" rows ────────────────────────────────────────── */
function dashedRows(text) {
  const rows = []
  for (const line of text.split('\n')) {
    const m = line.match(/^\(?([A-Ea-e])\)?[.)]?\s*(.+?)\s+[—–-]\s+\(?([IVXivx]+)\)?[.)]?\s*(.+)$/)
    if (m) rows.push([m[1].toUpperCase(), head(m[2]), m[3].toUpperCase(), head(m[4])])
  }
  if (rows.length < 2) return null
  const cut = text.search(/Choose the correct answer/i)
  return {
    intro: head(text.split('\n')[0].replace(/list\s*-?\s*i.*$/i, '')),
    pairs: rows,
    tail: cut > 0 ? text.slice(cut).trim() : '',
  }
}

/* ── block shape: the list headers own a line each ─────────────────── */
function blockShape(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
  const i1 = lines.findIndex(l => isHeaderLine(l) && L1.test(head(l)))
  const i2 = lines.findIndex(l => isHeaderLine(l) && L2.test(head(l)))
  if (i1 < 0 || i2 < 0 || i2 < i1) return null
  const left = lines.slice(i1 + 1, i2).map(strip).filter(Boolean)
  const rest = lines.slice(i2 + 1)
  const cut = rest.findIndex(l => /choose the correct/i.test(l))
  const right = (cut >= 0 ? rest.slice(0, cut) : rest).map(strip).filter(Boolean)
  const n = Math.min(left.length, right.length)
  if (n < 2) return null
  return {
    intro: lines.slice(0, i1).join(' '),
    pairs: Array.from({ length: n }, (_, k) => [String.fromCharCode(65 + k), left[k], ROMAN[k] || String(k + 1), right[k]]),
    tail: cut >= 0 ? rest.slice(cut).join(' ') : '',
  }
}

export function splitMatchTable(text) {
  if (!text || !/list\s*-?\s*i/i.test(text) || !/list\s*-?\s*ii/i.test(text)) return null
  const attempts = text.includes('\n')
    ? [blockShape, dashedRows, sequential, pairShapes]
    : [sequential, pairShapes]
  for (const fn of attempts) {
    const out = fn(text)
    if (out && out.pairs.length >= 2) return out
  }
  return null
}

/* ── math: "$\\theta$", "$\\rupee 25000$", "90$\\degree$" ───────────────────
   Sources ship inline LaTeX inside $…$. katex renders it; a token it cannot
   parse is left as plain text so nothing disappears. */
function MathText({ text }) {
  if (!text || !text.includes('$')) return <>{text}</>
  const parts = String(text).split(/(\$[^$\n]{1,80}\$)/g)
  return (
    <>
      {parts.map((p, i) => {
        if (p.length > 2 && p.startsWith('$') && p.endsWith('$')) {
          const src = p.slice(1, -1)
          /* currency like "$5 and $10" must stay text — only render when the
             inside actually looks like maths */
          const looksMath = /\\[a-zA-Z]+|[\^_{}]|[=<>]|^[0-9.]+°?$/.test(src)
          if (!looksMath) return <span key={i}>{p}</span>
          try {
            const html = katex.renderToString(src, { throwOnError: false, strict: 'ignore', displayMode: false })
            return <span key={i} className="qtext-math" dangerouslySetInnerHTML={{ __html: html }} />
          } catch { /* fall through to plain */ }
        }
        return <span key={i}>{p}</span>
      })}
    </>
  )
}

/* ── a real docx table (List-I/List-II, data table) ─────────────────── */
function StructuredTable({ rows }) {
  if (!rows || rows.length < 2) return null
  const [headRow, ...body] = rows
  return (
    <table className="qtext-table qtext-table--data">
      <thead>
        <tr>{headRow.map((c, i) => <th key={i}>{c}</th>)}</tr>
      </thead>
      <tbody>
        {body.map((r, ri) => (
          <tr key={ri}>{r.map((c, ci) => <td key={ci}>{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}

export default function QuestionText({ text, className = '', tables = [], images = [] }) {
  const table = (tables && tables.length) ? null : splitMatchTable(text)
  return (
    <div className={'qtext ' + className}>
      {table ? (
        <>
          {table.intro && <p className="qtext-line"><MathText text={table.intro} /></p>}
          <table className="qtext-table">
            <thead>
              <tr><th>List-I</th><th>List-II</th></tr>
            </thead>
            <tbody>
              {table.pairs.map(([l1, a, l2, b]) => (
                <tr key={l1 + l2}>
                  <td><b>({l1})</b> {a}</td>
                  <td><b>({l2})</b> {b}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {table.tail && <p className="qtext-line"><MathText text={table.tail} /></p>}
        </>
      ) : (
        <p className="qtext-plain"><MathText text={text} /></p>
      )}

      {Array.isArray(tables) && tables.map((t, i) => (
        <StructuredTable key={i} rows={t.rows} />
      ))}

      {Array.isArray(images) && images.length > 0 && (
        <div className="qtext-figs">
          {images.map((src, i) => (
            <img key={i} src={src} alt="" className="qtext-img" />
          ))}
        </div>
      )}
    </div>
  )
}
