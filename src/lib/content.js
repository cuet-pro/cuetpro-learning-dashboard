/* Content backend bridge — fetches learning content (syllabus, vocab, quizzes,
   flashcards, RC passages) from Supabase. Public read; the anon key can SELECT
   these tables directly. This replaces the static src/data/*.js files as the
   source of truth for English content (more subjects to follow). */
import { supabase } from './supabase'
import bsNotesIndex from '../data/bsNotes/index.json'
import psychIndex from '../data/psychNotes/index.json'
import accIndex from '../data/accNotes/index.json'
import geoIndex from '../data/geoNotes/index.json'

/* Syllabus tree for a subject: subject → sections → topics. */
export async function fetchSyllabus(subjectKey = 'english') {
  const { data, error } = await supabase
    .from('subjects')
    .select('id, key, name, code, sections(id, key, name, order_num, topics(id, key, name, order_num))')
    .eq('key', subjectKey)
    .single()
  return { data, error }
}

/* All subjects with nested sections → topics, ordered by code. */
export async function fetchAllSyllabus() {
  const { data, error } = await supabase
    .from('subjects')
    .select('id, key, name, code, sections(id, key, name, order_num, topics(id, key, name, order_num))')
    .order('code')
  return { data, error }
}

/* Vocab words by category: word | root | prefix | suffix. */
export async function fetchVocab(category = null, limit = 50) {
  let q = supabase.from('vocab_words').select('id, word, category, meaning, synonyms, antonyms, difficulty')
  if (category) q = q.eq('category', category)
  q = q.order('word').limit(limit)
  const { data, error } = await q
  return { data, error }
}

/* Quiz questions by topic: synonyms | antonyms | direct-indirect-speech. */
export async function fetchQuiz(topic = null, limit = 20) {
  let q = supabase.from('quiz_questions').select('id, topic, question, options, answer, answer_index, explanation')
  if (topic) q = q.eq('topic', topic)
  q = q.limit(limit)
  const { data, error } = await q
  return { data, error }
}

/* Flashcards by topic. */
/* Word of the Day — one random synonym/antonym question for the daily challenge. */
export async function fetchWordOfTheDay() {
  const { data, error } = await supabase
    .from('quiz_questions')
    .select('id, topic, question, options, answer, answer_index, explanation')
    .in('topic', ['synonyms', 'antonyms'])
    .limit(200)
  if (error || !data || data.length === 0) return { data: null, error }
  const pick = data[Math.floor(Math.random() * data.length)]
  return { data: pick, error: null }
}

/* Daily Subject Quiz — a small shuffled set of MCQs. Subject-aware: 'General
   Test' serves GAT topics, 'English' the grammar/vocab topics, null mixes both. */
const DAILY_TOPICS_ENGLISH = ['synonyms', 'antonyms', 'direct-indirect-speech', 'voice', 'tenses']
const DAILY_TOPICS_GAT = ['gk', 'current-affairs', 'science', 'environment', 'numerical', 'reasoning']

export async function fetchDailyQuiz(count = 3, subject = null) {
  let q = supabase
    .from('quiz_questions')
    .select('id, topic, question, options, answer, answer_index, explanation, subject_id, subjects(name)')
  if (subject === 'General Aptitude Test') q = q.in('topic', DAILY_TOPICS_GAT)
  else if (subject === 'English') q = q.in('topic', DAILY_TOPICS_ENGLISH)
  else q = q.in('topic', [...DAILY_TOPICS_ENGLISH, ...DAILY_TOPICS_GAT])
  q = q.limit(500)
  const { data, error } = await q
  if (error || !data || data.length < count) return { data: null, error }
  const shuffled = [...data].sort(() => Math.random() - 0.5)
  return { data: shuffled.slice(0, count), error: null }
}

export async function fetchFlashcards(topic = null, limit = 30, subjectKey = null) {
  let q = supabase.from('flashcards').select('id, topic, front, back, order_num')
  if (topic) q = q.eq('topic', topic)
  /* deck keys repeat across subjects (History and Political Science both use
     'b1c1'…), so a deck fetch must be scoped to its subject */
  if (subjectKey) {
    const { data: subj } = await supabase.from('subjects').select('id').eq('key', subjectKey).single()
    if (subj) q = q.eq('subject_id', subj.id)
  }
  q = q.order('order_num').limit(limit)
  const { data, error } = await q
  return { data, error }
}

/* Daily 5-minute quizzes — 60 days × 5 MCQs per subject (topic = 'day-01'…). */
export async function fetchDailyQuizDays(subjectKey = 'history') {
  const { data: subj, error: se } = await supabase.from('subjects').select('id').eq('key', subjectKey).single()
  if (se || !subj) return { data: [], error: se }
  const { data, error } = await supabase.from('quiz_questions').select('topic').eq('subject_id', subj.id)
  if (error || !data) return { data: [], error }
  const counts = {}
  for (const r of data) counts[r.topic] = (counts[r.topic] || 0) + 1
  const days = Object.keys(counts)
    .filter(k => /^day-\d+$/.test(k))
    .sort((a, b) => Number(a.slice(4)) - Number(b.slice(4)))
    .map(k => ({ key: k, name: 'Set ' + Number(k.slice(4)), n: counts[k] }))
  return { data: days, error: null }
}

export const fetchHistoryQuizDays = () => fetchDailyQuizDays('history')

/* One day's 5 questions, scoped to the subject (topics like 'day-01' repeat
   across subjects, so filtering on topic alone mixes History and Pol Sci). */
export async function fetchDailyQuizQuestions(subjectKey, topic) {
  const { data: subj, error: se } = await supabase.from('subjects').select('id').eq('key', subjectKey).single()
  if (se || !subj) return { data: [], error: se }
  const { data, error } = await supabase
    .from('quiz_questions')
    .select('id, topic, question, options, answer, answer_index, explanation, source')
    .eq('subject_id', subj.id)
    .eq('topic', topic)
    .order('order_num')
  return { data: data || [], error }
}

/* Flashcard decks (topics) — fixed order + display names, with live counts.
   Mirrors the 20 decks of the CUET English Flashcards deck (549 cards):
   source of truth is the `flashcards` table, this list only fixes the order
   and the display names. */
const FLASHCARD_TOPICS = [
  { topic: 'antonyms', name: 'Antonyms' },
  { topic: 'synonyms', name: 'Synonyms' },
  { topic: 'direct-indirect-speech', name: 'Direct & Indirect Speech' },
  { topic: 'voice', name: 'Voice (Active & Passive)' },
  { topic: 'tenses', name: 'Tenses' },
  { topic: 'prefixes', name: 'Prefixes' },
  { topic: 'suffixes', name: 'Suffixes' },
  { topic: 'root-words', name: 'Root Words' },
  { topic: 'prepositions', name: 'Prepositions' },
  { topic: 'conjunctions', name: 'Conjunctions' },
  { topic: 'pronouns', name: 'Pronouns' },
  { topic: 'articles', name: 'Articles (A, An & The)' },
  { topic: 'adjectives', name: 'Adjectives' },
  { topic: 'verbs', name: 'Verbs' },
  { topic: 'phrasal-verbs', name: 'Phrasal Verbs' },
  { topic: 'idioms', name: 'Idioms' },
  { topic: 'foreign-words', name: 'Foreign Words & Phrases' },
  { topic: 'literary-devices', name: 'Literary Devices' },
]

/* Political Science decks — one per chapter (15 chapters, 430 cards). */
const POLSCI_DECKS = [
  { topic: 'b1c1', name: 'The End of Bipolarity' },
  { topic: 'b1c2', name: 'Contemporary Centres of Power' },
  { topic: 'b1c3', name: 'Contemporary South Asia' },
  { topic: 'b1c4', name: 'International Organisations' },
  { topic: 'b1c5', name: 'Security in the Contemporary World' },
  { topic: 'b1c6', name: 'Environment and Natural Resources' },
  { topic: 'b1c7', name: 'Globalisation' },
  { topic: 'b2c1', name: 'Challenges of Nation Building' },
  { topic: 'b2c2', name: 'Era of One-Party Dominance' },
  { topic: 'b2c3', name: 'Politics of Planned Development' },
  { topic: 'b2c4', name: 'India’s External Relations' },
  { topic: 'b2c5', name: 'Challenges to and Restoration of the Congress System' },
  { topic: 'b2c6', name: 'The Crisis of Democratic Order' },
  { topic: 'b2c7', name: 'Regional Aspirations' },
  { topic: 'b2c8', name: 'Recent Developments in Indian Politics' },
]

/* History decks — one per chapter (topic key = chapter id, cards come from
   the notes data: 5 per topic, 360 in all). Order follows the three books. */
const HISTORY_DECKS = [
  { topic: 'b1c1', name: 'Bricks, Beads and Bones' },
  { topic: 'b1c2', name: 'Kings, Farmers and Towns' },
  { topic: 'b1c3', name: 'Kinship, Caste and Class' },
  { topic: 'b1c4', name: 'Thinkers, Beliefs and Buildings' },
  { topic: 'b2c1', name: 'Through the Eyes of Travellers' },
  { topic: 'b2c2', name: 'Bhakti–Sufi Traditions' },
  { topic: 'b2c3', name: 'An Imperial Capital — Vijayanagara' },
  { topic: 'b2c4', name: 'Peasants, Zamindars and the State' },
  { topic: 'b3c1', name: 'Colonialism and the Countryside' },
  { topic: 'b3c2', name: 'Rebels and the Raj' },
  { topic: 'b3c3', name: 'Mahatma Gandhi and the Nationalist Movement' },
  { topic: 'b3c4', name: 'Framing the Constitution' },
]

/* Economics decks — one per chapter, keyed by chapter id (same table the
   other subjects use). Order follows the portal: Micro, Macro, IED. */
const ECON_DECKS = [
  { topic: 'intro-microeconomics', name: 'Introduction to Microeconomics' },
  { topic: 'consumer-behaviour', name: 'Theory of Consumer Behaviour' },
  { topic: 'production-costs', name: 'Production and Costs' },
  { topic: 'perfect-competition', name: 'The Theory of the Firm Under Perfect Competition' },
  { topic: 'market-equilibrium', name: 'Market Equilibrium: Applications' },
  { topic: 'intro-macroeconomics', name: 'Introduction to Macroeconomics' },
  { topic: 'national-income', name: 'National Income Accounting' },
  { topic: 'money-banking', name: 'Money and Banking' },
  { topic: 'income-employment', name: 'Determination of Income and Employment' },
  { topic: 'govt-budget', name: 'Government Budget and the Economy' },
  { topic: 'open-economy', name: 'Open Economy Macroeconomics' },
  { topic: 'eve-of-independence', name: 'Indian Economy on the Eve of Independence' },
  { topic: 'economy-1950-1990', name: 'Indian Economy 1950–1990' },
  { topic: 'lpg-appraisal', name: 'Liberalisation, Privatisation and Globalisation' },
  { topic: 'human-capital', name: 'Human Capital Formation in India' },
  { topic: 'rural-development', name: 'Rural Development' },
  { topic: 'employment-growth', name: 'Employment: Growth, Informality and Issues' },
  { topic: 'environment-sustainable-dev', name: 'Environment and Sustainable Development' },
  { topic: 'comparative-development', name: 'Comparative Development Experience' },
]

export async function fetchFlashcardTopics(subject = null) {
  if (subject === 'Economics') {
    const { data: subj, error: se } = await supabase.from('subjects').select('id').eq('key', 'economics').single()
    if (se || !subj) return { data: [], error: se }
    const { data: cards, error } = await supabase.from('flashcards').select('topic').eq('subject_id', subj.id)
    if (error || !cards) return { data: ECON_DECKS, error }
    const counts = {}
    for (const r of cards) counts[r.topic] = (counts[r.topic] || 0) + 1
    return { data: ECON_DECKS.map(d => ({ ...d, n: counts[d.topic] || 0 })), error: null }
  }
  /* Business Studies — one deck per unit (b1c1 … b2c12), named from the notes index */
  if (subject === 'Business Studies') {
    const BS_DECKS = bsNotesIndex.order.map(id => {
      const u = bsNotesIndex.units[id]
      return { topic: id, name: `${u.unitLabel}: ${u.title}` }
    })
    const { data: subj, error: se } = await supabase.from('subjects').select('id').eq('key', 'business-studies').single()
    if (se || !subj) return { data: [], error: se }
    const { data: cards, error } = await supabase.from('flashcards').select('topic').eq('subject_id', subj.id)
    if (error || !cards) return { data: BS_DECKS, error }
    const counts = {}
    for (const r of cards) counts[r.topic] = (counts[r.topic] || 0) + 1
    return { data: BS_DECKS.map(d => ({ ...d, n: counts[d.topic] || 0 })), error: null }
  }
  /* Accountancy — one deck per unit (b1c1 … b2c13), named from the notes index */
  if (subject === 'Accountancy') {
    const ACC_DECKS = accIndex.chapters.map(c => ({ topic: c.id, name: `Unit ${c.unitRoman}: ${c.title}` }))
    const { data: subj, error: se } = await supabase.from('subjects').select('id').eq('key', 'accountancy').single()
    if (se || !subj) return { data: [], error: se }
    const { data: cards, error } = await supabase.from('flashcards').select('topic').eq('subject_id', subj.id)
    if (error || !cards) return { data: ACC_DECKS, error }
    const counts = {}
    for (const r of cards) counts[r.topic] = (counts[r.topic] || 0) + 1
    return { data: ACC_DECKS.map(d => ({ ...d, n: counts[d.topic] || 0 })), error: null }
  }
  /* Geography — one deck per chapter (b1c1 … b1c9, b2c1 … b2c8); two books, so the book
     number is part of the deck name (Chapter 1 exists in both books). */
  if (subject === 'Geography') {
    const GEO_DECKS = geoIndex.chapters.map(c => ({
      topic: c.id,
      name: `Book ${c.book === 'b1' ? 1 : 2} · Ch ${c.num} — ${c.title}`,
    }))
    const { data: subj, error: se } = await supabase.from('subjects').select('id').eq('key', 'geography').single()
    if (se || !subj) return { data: [], error: se }
    const { data: cards, error } = await supabase.from('flashcards').select('topic').eq('subject_id', subj.id)
    if (error || !cards) return { data: GEO_DECKS, error }
    const counts = {}
    for (const r of cards) counts[r.topic] = (counts[r.topic] || 0) + 1
    return { data: GEO_DECKS.map(d => ({ ...d, n: counts[d.topic] || 0 })), error: null }
  }
  /* Psychology — one deck per NCERT chapter (b1c1 … b1c7), named from the notes index */
  if (subject === 'Psychology') {
    const PSYCH_DECKS = psychIndex.order.map(id => {
      const c = psychIndex.chapters[id]
      return { topic: id, name: `Chapter ${c.num}: ${c.title}` }
    })
    const { data: subj, error: se } = await supabase.from('subjects').select('id').eq('key', 'psychology').single()
    if (se || !subj) return { data: [], error: se }
    const { data: cards, error } = await supabase.from('flashcards').select('topic').eq('subject_id', subj.id)
    if (error || !cards) return { data: PSYCH_DECKS, error }
    const counts = {}
    for (const r of cards) counts[r.topic] = (counts[r.topic] || 0) + 1
    return { data: PSYCH_DECKS.map(d => ({ ...d, n: counts[d.topic] || 0 })), error: null }
  }
  /* General Aptitude Test (GAT) has its own topic set — read it live from the syllabus
     tree + flashcard counts, keyed by the topic `key`. */
  if (subject === 'General Aptitude Test') {
    const { data: subj, error: se } = await supabase.from('subjects').select('id').eq('key', 'general-test').single()
    if (se || !subj) return { data: [], error: se }
    const { data: secs } = await supabase.from('sections').select('name, topics(key, name)').eq('subject_id', subj.id)
    /* keep the section (chapter) each topic belongs to — the UI groups the 34
       topics into the 3 GAT categories from it; no topic is reassigned */
    const topics = (secs || []).flatMap(s => (s.topics || []).map(t => ({ ...t, section: s.name })))
    const { data: cards } = await supabase.from('flashcards').select('topic').eq('subject_id', subj.id)
    const counts = {}
    for (const r of cards || []) counts[r.topic] = (counts[r.topic] || 0) + 1
    return { data: topics.map(t => ({ topic: t.key, name: t.name, section: t.section || null, n: counts[t.key] || 0 })), error: null }
  }
  if (subject === 'Political Science') {
    const { data: subj, error: se } = await supabase.from('subjects').select('id').eq('key', 'political-science').single()
    if (se || !subj) return { data: [], error: se }
    const { data: cards, error } = await supabase.from('flashcards').select('topic').eq('subject_id', subj.id)
    if (error || !cards) return { data: POLSCI_DECKS, error }
    const counts = {}
    for (const r of cards) counts[r.topic] = (counts[r.topic] || 0) + 1
    return { data: POLSCI_DECKS.map(d => ({ ...d, n: counts[d.topic] || 0 })), error: null }
  }
  if (subject === 'History') {
    const { data: subj, error: se } = await supabase.from('subjects').select('id').eq('key', 'history').single()
    if (se || !subj) return { data: [], error: se }
    const { data: cards, error } = await supabase.from('flashcards').select('topic').eq('subject_id', subj.id)
    if (error || !cards) return { data: HISTORY_DECKS, error }
    const counts = {}
    for (const r of cards) counts[r.topic] = (counts[r.topic] || 0) + 1
    return { data: HISTORY_DECKS.map(d => ({ ...d, n: counts[d.topic] || 0 })), error: null }
  }
  const { data: subj } = await supabase.from('subjects').select('id').eq('key', 'english').single()
  /* PostgREST caps a select at 1000 rows, and the table also holds the GAT
     decks — without the subject filter the English counts silently truncated
     (decks after ~row 1000 showed 0 cards). */
  let q = supabase.from('flashcards').select('topic')
  if (subj) q = q.eq('subject_id', subj.id)
  const { data, error } = await q
  if (error || !data) return { data: FLASHCARD_TOPICS, error }
  const counts = {}
  for (const r of data) counts[r.topic] = (counts[r.topic] || 0) + 1
  return { data: FLASHCARD_TOPICS.map(t => ({ ...t, n: counts[t.topic] || 0 })), error: null }
}

/* RC passages by type: factual | narrative | literary. */
export async function fetchPassages(type = null, limit = 10) {
  let q = supabase.from('rc_passages').select('id, passage_type, title, passage, questions')
  if (type) q = q.eq('passage_type', type)
  q = q.limit(limit)
  const { data, error } = await q
  return { data, error }
}

/* RC of the Day — one random passage (with its questions) for the daily challenge. */
export async function fetchRcPassage() {
  const { data, error } = await supabase
    .from('rc_passages')
    .select('id, passage_type, title, passage, questions')
    .limit(30)
  if (error || !data || data.length === 0) return { data: null, error }
  const pick = data[Math.floor(Math.random() * data.length)]
  return { data: pick, error: null }
}

/* Vocab bank — all vocab_words grouped into UI categories (word/root/prefix/suffix).
   Mirrors the shape of the static VOCAB_CATEGORIES so the Word list modal drops it in
   unchanged. Word-bank meanings are cleaned (space-restored) in the backend. */
const VOCAB_BANK_DEFS = [
  { id: 'word-bank', name: 'Word bank', icon: '🔤', color: '#00C97F', unit: 'words', cat: 'word',
    cols: [{ h: 'Word', f: 'word', star: true }, { h: 'Meaning', f: 'mean' }, { h: 'Synonyms', f: 'syn', join: true }, { h: 'Antonyms', f: 'ant', join: true }] },
  { id: 'roots', name: 'Root words', icon: '🌱', color: '#2F6FDB', unit: 'roots', cat: 'root',
    cols: [{ h: 'Root', f: 'word', star: true }, { h: 'Meaning', f: 'mean' }, { h: 'Origin', f: 'origin' }] },
  { id: 'prefixes', name: 'Prefixes', icon: '🔗', color: '#7C5CFF', unit: 'prefixes', cat: 'prefix',
    cols: [{ h: 'Prefix', f: 'word', star: true }, { h: 'Meaning', f: 'mean' }] },
  { id: 'suffixes', name: 'Suffixes', icon: '🔚', color: '#F5A623', unit: 'suffixes', cat: 'suffix',
    cols: [{ h: 'Suffix', f: 'word', star: true }, { h: 'Meaning', f: 'mean' }, { h: 'Origin', f: 'origin' }] },
]

/* Split a "[Latin]" / "[Greek]" origin tag out of the meaning text so the
   table can show a clean Meaning column + a separate Origin column. */
function splitOrigin(meaning) {
  const m = (meaning || '').trim()
  const tag = m.match(/\[([^\]]+)\]\s*$/)
  if (tag) return { mean: m.slice(0, tag.index).trim(), origin: tag[1] }
  return { mean: m, origin: '' }
}

export async function fetchVocabBank() {
  const { data, error } = await supabase
    .from('vocab_words')
    .select('id, word, category, meaning, synonyms, antonyms, difficulty')
    .limit(1000)
  if (error || !data || data.length === 0) return { data: null, error }
  const byCat = {}
  for (const r of data) (byCat[r.category] ||= []).push(r)
  const categories = VOCAB_BANK_DEFS.map(d => ({
    id: d.id, name: d.name, icon: d.icon, color: d.color, unit: d.unit, cols: d.cols,
    items: (byCat[d.cat] || []).map(r => {
      const { mean, origin } = splitOrigin(r.meaning)
      return { id: r.id, word: r.word, mean, origin, syn: r.synonyms || [], ant: r.antonyms || [], pyq: false }
    }),
  })).filter(c => c.items.length > 0)
  return { data: categories, error: null }
}

/* ── PYQ vocab questions (real CUET previous-year questions, tagged PYQ) ── */
const PYQ_VOCAB_TOPICS = [
  { id: 'pyq-analogies', topic: 'vocab-analogies', name: 'Analogies', icon: '🧩', color: '#7C5CFF', unit: 'questions' },
  { id: 'pyq-antonyms', topic: 'vocab-antonyms', name: 'Antonyms', icon: '🔁', color: '#2F6FDB', unit: 'questions' },
  { id: 'pyq-synonyms', topic: 'vocab-synonyms', name: 'Synonyms', icon: '🔄', color: '#00C97F', unit: 'questions' },
  { id: 'pyq-idioms', topic: 'vocab-idioms', name: 'Idioms', icon: '💬', color: '#7C5CFF', unit: 'questions' },
  { id: 'pyq-word-usage', topic: 'vocab-word-usage', name: 'Word Usage', icon: '📝', color: '#E5484D', unit: 'questions' },
  { id: 'pyq-spelling', topic: 'vocab-spelling', name: 'Spelling', icon: '✏️', color: '#F5A623', unit: 'questions' },
  { id: 'pyq-foreign', topic: 'vocab-foreign-words', name: 'Foreign Words', icon: '🌍', color: '#E5484D', unit: 'questions' },
  { id: 'pyq-phrasal', topic: 'vocab-phrasal-verbs', name: 'Phrasal Verbs', icon: '🔗', color: '#2F6FDB', unit: 'questions' },
  { id: 'pyq-rearranging', topic: 'vocab-rearranging', name: 'Rearranging', icon: '🔀', color: '#7C5CFF', unit: 'questions' },
  { id: 'pyq-literary', topic: 'gr-literary-devices', name: 'Literary Devices', icon: '🎭', color: '#7C5CFF', unit: 'questions' },
]

export async function fetchPyqVocabQuestions() {
  /* PostgREST caps a response at 1000 rows, so page through the table. */
  let all = []
  let from = 0
  for (;;) {
    const { data, error } = await supabase
      .from('pyq_vocab_questions')
      .select('id, topic, question, options, answer_index, difficulty, source, explanation')
      .range(from, from + 999)
    if (error || !data || data.length === 0) break
    all = all.concat(data)
    if (data.length < 1000) break
    from += 1000
  }
  if (all.length === 0) return { data: null, error: null }
  const byTopic = {}
  for (const r of all) (byTopic[r.topic] ||= []).push(r)
  const categories = PYQ_VOCAB_TOPICS.map(d => ({
    id: d.id, name: d.name, icon: d.icon, color: d.color, unit: d.unit, pyq: true, topic: d.topic,
    items: (byTopic[d.topic] || []).map(r => ({
      id: r.id, q: r.question, opts: r.options || [], answer: r.answer_index,
      diff: r.difficulty, source: r.source, explain: r.explanation,
    })),
  })).filter(c => c.items.length > 0)
  return { data: categories, error: null }
}

/* ── Word/term bank (vocab_entries: 842 entries across 9 categories) ── */
export async function fetchVocabEntries() {
  let all = []
  let from = 0
  for (;;) {
    const { data, error } = await supabase
      .from('vocab_entries')
      .select('id, category, term, meaning, synonyms, antonyms, example, wrong_spelling, tip, level, is_high_yield, pyq_in, origin, type, examples')
      .range(from, from + 999)
    if (error || !data || data.length === 0) break
    all = all.concat(data)
    if (data.length < 1000) break
    from += 1000
  }
  return { data: all, error: null }
}

/* Cheat Sheets — 28 English quick-revision sheets (RC / Vocabulary / Grammar),
   three pages each (rules → memory hacks → exam traps → practice → recap).
   Lightweight list (no blocks) for the picker, full sheet on demand. */
export async function fetchCheatSheets(subject = null) {
  let q = supabase
    .from('cheat_sheets')
    .select('num, category, title, short, tagline')
  if (subject) q = q.eq('subject', subject)
  q = q.order('num')
  const { data, error } = await q
  return { data, error }
}

export async function fetchCheatSheet(num) {
  const { data, error } = await supabase
    .from('cheat_sheets')
    .select('id, num, category, title, short, tagline, intro, pages, html')
    .eq('num', num)
    .single()
  return { data, error }
}

/* Mock Tests — list (no questions) + full paper on demand. */
export async function fetchMocks(subject = null) {
  let q = supabase
    .from('mock_tests')
    .select('num, name, subject, total_questions, duration_min, sections')
  if (subject) q = q.eq('subject', subject)
  q = q.order('num')
  const { data, error } = await q
  return { data, error }
}

export async function fetchMock(num) {
  const { data, error } = await supabase
    .from('mock_tests')
    .select('id, num, name, total_questions, duration_min, sections, questions')
    .eq('num', num)
    .single()
  return { data, error }
}

/* PYQ papers — list (no questions) + full paper on demand.
   Every paper runs the CUET slot length (60 min) with +5 / −1 marking. */
const PYQ_DURATION_MIN = 60

function decoratePyq(p) {
  if (!p) return p
  const q = p.total_questions || (p.questions ? p.questions.length : 0)
  return { ...p, total_questions: q, duration_min: PYQ_DURATION_MIN, total_marks: q * 5 }
}

export async function fetchPyqPapers() {
  const { data, error } = await supabase
    .from('pyq_papers')
    .select('id, year, shift, date, subject, name, total_questions')
    .order('year').order('date').order('shift')
  return { data: data ? data.map(decoratePyq) : data, error }
}

export async function fetchPyqPaper(id) {
  const { data, error } = await supabase
    .from('pyq_papers')
    .select('id, year, shift, date, subject, name, total_questions, questions')
    .eq('id', id)
    .single()
  return { data: decoratePyq(data), error }
}