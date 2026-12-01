/* ── General Test flashcard data layer ──
   Taxonomy (books → chapters/sections → topics) + every card for the subject,
   loaded once so the UI can filter client-side without refetching.

   Source of truth is the database: `books` → `sections` → `topics` →
   `flashcards.topic`. Nothing here invents categories; cards whose topic is not
   in the syllabus tree are returned with `orphan: true` so the UI can show them
   under "Uncategorised" instead of hiding them. */
import { supabase } from './supabase'

const SUBJECT_KEY = 'general-test'
const PAGE = 1000

export async function fetchGatDeck() {
  if (!supabase) return { error: new Error('no supabase client') }

  const { data: subj, error: se } = await supabase
    .from('subjects').select('id, key, name').eq('key', SUBJECT_KEY).single()
  if (se || !subj) return { error: se || new Error('subject not found') }

  const [booksRes, sectionsRes, topicsRes] = await Promise.all([
    supabase.from('books').select('id, key, name, order_num, description')
      .eq('subject_id', subj.id).order('order_num'),
    supabase.from('sections').select('id, key, name, order_num, book_id')
      .eq('subject_id', subj.id).order('order_num'),
    supabase.from('topics').select('id, key, name, order_num, tier, section_id').order('order_num'),
  ])
  if (booksRes.error) return { error: booksRes.error }

  const books = booksRes.data || []
  const sections = sectionsRes.data || []
  const topics = topicsRes.data || []

  /* cards — paginated so the loader survives growth past PostgREST's row cap */
  const cards = []
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from('flashcards')
      .select('id, topic, front, back, order_num, card_type, concept_tags, difficulty')
      .eq('subject_id', subj.id)
      .order('topic', { ascending: true })
      .order('order_num', { ascending: true })
      .range(from, from + PAGE - 1)
    if (error) return { error }
    cards.push(...(data || []))
    if (!data || data.length < PAGE) break
  }

  const sectionById = new Map(sections.map(s => [s.id, s]))
  const bookById = new Map(books.map(b => [b.id, b]))
  const topicByKey = new Map(topics.map(t => [t.key, t]))

  /* enrich every card with its full path; orphans stay visible */
  const enriched = cards.map(c => {
    const topic = topicByKey.get(c.topic) || null
    const section = topic ? sectionById.get(topic.section_id) || null : null
    const book = section ? bookById.get(section.book_id) || null : null
    return {
      ...c,
      concept_tags: c.concept_tags || [],
      topicKey: c.topic,
      topicName: topic ? topic.name : c.topic,
      tier: topic ? topic.tier : null,
      chapterId: section ? section.id : 'uncategorised',
      chapterName: section ? section.name : 'Uncategorised',
      bookKey: book ? book.key : 'uncategorised',
      bookName: book ? book.name : 'Uncategorised',
      orphan: !book,
    }
  })

  const counts = { card: new Map(), chapter: new Map(), book: new Map() }
  for (const c of enriched) {
    counts.card.set(c.topicKey, (counts.card.get(c.topicKey) || 0) + 1)
    counts.chapter.set(c.chapterId, (counts.chapter.get(c.chapterId) || 0) + 1)
    counts.book.set(c.bookKey, (counts.book.get(c.bookKey) || 0) + 1)
  }

  const tree = books.map(b => ({
    ...b,
    chapters: sections
      .filter(s => s.book_id === b.id)
      .sort((x, y) => (x.order_num || 0) - (y.order_num || 0))
      .map(s => ({
        ...s,
        count: counts.chapter.get(s.id) || 0,
        topics: topics
          .filter(t => t.section_id === s.id)
          .sort((x, y) => (x.order_num || 0) - (y.order_num || 0))
          .map(t => ({ ...t, count: counts.card.get(t.key) || 0 })),
      })),
    count: counts.book.get(b.key) || 0,
  }))

  const orphans = enriched.filter(c => c.orphan)
  if (orphans.length) {
    tree.push({
      id: 'uncategorised', key: 'uncategorised', name: 'Uncategorised', order_num: 999,
      count: orphans.length,
      chapters: [{
        id: 'uncategorised', key: 'uncategorised', name: 'Uncategorised', count: orphans.length,
        topics: [...new Set(orphans.map(o => o.topicKey))].map(k => ({
          key: k, name: k, count: orphans.filter(o => o.topicKey === k).length,
        })),
      }],
    })
  }

  return { data: { subject: subj, books: tree, cards: enriched, totals: { cards: enriched.length } } }
}

/* split a card's `back` into answer (first line) + explanation (rest).
   General Test backs are stored as "answer\nexplanation"; English backs use the
   **answer** convention — this helper only reads, never rewrites. */
export function splitBack(back) {
  const raw = String(back || '')
  const m = raw.match(/^\*\*([\s\S]+?)\*\*\s*\n?([\s\S]*)$/)
  if (m) return { answer: m[1].trim(), explanation: m[2].trim() }
  const [first, ...rest] = raw.split('\n')
  return { answer: (first || '').trim(), explanation: rest.join('\n').trim() }
}
