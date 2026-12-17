/* Renders a question stem, turning the flattened "Match List-I with List-II"
   blobs that paper/PDF sources ship into a real two-column table.

   Two source shapes exist:
     1. inline  — "Match List-I with List-II List-I List-II (A) Supervision (I) …
        (B) Motivation (II) …"                       (mock PDFs)
     2. blocked — "Match List I with List II\nList I\nA. Motivation\nB. …\n
        List II\nI. …\nII. …"                        (PYQ DOCX)
   Printing either verbatim is what Aditi called "raw content me jo table me h
   content vo as a text aa rha h". Everything else stays pre-wrap text. */
import './questionText.css'

const PAIR = /\(([A-E])\)\s*(.*?)\s*\((I{1,3}V?|IV|V)\)\s*(.*?)(?=\s*\([A-E]\)\s|\s*Choose the correct|\s*$)/g

const L1 = /^list\s*-?\s*i(?!i)\b/i
const L2 = /^list\s*-?\s*ii\b/i

function parseBlock(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
  const head = l => l.replace(/\s+/g, ' ').trim()
  const isHeader = l => !/^match\b/i.test(head(l)) && head(l).length < 70
  const i1 = lines.findIndex(l => isHeader(l) && L1.test(head(l)))
  const i2 = lines.findIndex(l => isHeader(l) && L2.test(head(l)))
  if (i1 < 0 || i2 < 0 || i2 < i1) return null
  const clean = l => l.replace(/^\(?([A-E]|[IVX]+)\)?[.)]\s*/i, '').trim()
  const left = lines.slice(i1 + 1, i2).map(clean).filter(Boolean)
  const rest = lines.slice(i2 + 1)
  const cut = rest.findIndex(l => /choose the correct/i.test(l))
  const right = (cut >= 0 ? rest.slice(0, cut) : rest).map(clean).filter(Boolean)
  const n = Math.min(left.length, right.length)
  if (n < 2) return null
  const pairs = Array.from({ length: n }, (_, k) => [
    String.fromCharCode(65 + k), left[k], ['I', 'II', 'III', 'IV', 'V'][k] || String(k + 1), right[k],
  ])
  return {
    intro: lines.slice(0, i1).join(' '),
    pairs,
    tail: cut >= 0 ? rest.slice(cut).join(' ') : '',
  }
}

export function splitMatchTable(text) {
  if (!text || !/list\s*-?\s*i/i.test(text) || !/list\s*-?\s*ii/i.test(text)) return null

  if (text.includes('\n')) {
    const block = parseBlock(text)
    if (block) return block
  }

  const pairs = []
  let m
  PAIR.lastIndex = 0
  while ((m = PAIR.exec(text))) {
    const left = m[2].replace(/\s+/g, ' ').trim()
    const right = m[4].replace(/\s+/g, ' ').trim()
    if (left && right) pairs.push([m[1], left, m[3], right])
  }
  if (pairs.length < 2) return null
  const intro = text.slice(0, text.indexOf('(')).replace(/List\s*-?\s*I\s*List\s*-?\s*II/, '').trim()
  const tailAt = text.search(/Choose the correct answer/i)
  return { intro, pairs, tail: tailAt > 0 ? text.slice(tailAt).trim() : '' }
}

export default function QuestionText({ text, className = '' }) {
  const table = splitMatchTable(text)
  if (!table) return <p className={className}>{text}</p>
  return (
    <div className={'qtext ' + className}>
      {table.intro && <p className="qtext-line">{table.intro}</p>}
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
      {table.tail && <p className="qtext-line">{table.tail}</p>}
    </div>
  )
}
