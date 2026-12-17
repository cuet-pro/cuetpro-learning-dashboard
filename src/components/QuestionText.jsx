/* Renders a question stem, turning the flattened "Match List-I with List-II"
   blobs that PDF/paper sources ship into a real two-column table.

   Sources flatten the table into one line:
     Match List-I with List-II List-I List-II (A) Supervision (I) Process of
     exchange of ideas (B) Motivation (II) … Choose the correct answer …
   Printing that verbatim is what Aditi called "raw content me jo table me h
   content vo as a text aa rha h". Everything else stays pre-wrap text. */
import './questionText.css'

const PAIR = /\(([A-E])\)\s*(.*?)\s*\((I{1,3}V?|IV|V)\)\s*(.*?)(?=\s*\([A-E]\)\s|\s*Choose the correct|\s*$)/g

export function splitMatchTable(text) {
  if (!text || !/List\s*-?\s*I/.test(text) || !/List\s*-?\s*II/.test(text)) return null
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
  const tail = tailAt > 0 ? text.slice(tailAt).trim() : ''
  return { intro, pairs, tail }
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
