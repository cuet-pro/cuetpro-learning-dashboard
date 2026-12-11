/* Tests for DU reach (merit vs published cutoff).
 *   node scripts/test-du-reach.mjs   (also: npm run test:du-reach)
 * Uses the real bundled data files — no invented cutoffs, no invented rules.
 */
import fs from 'node:fs'
import path from 'node:path'
import {
  toRequirementEntries, requirementTextFor, missingRequired, meritFor,
  cutoffFor, cutoffKey, compareToCutoff, collegeOfferings, scoreableProgrammes,
  subjectMarksFrom, MARKS_PER_SUBJECT,
} from '../src/lib/duReach.js'

const read = p => JSON.parse(fs.readFileSync(path.join(process.cwd(), p), 'utf8'))
const courseRequirements = read('src/explorer/data/course_requirements.json')
const offerings = read('src/explorer/data/DU_cutoffs_seats_2026.json')

let pass = 0
const fails = []
const check = (name, cond, detail = '') => { if (cond) pass++; else fails.push(`${name}${detail ? ' — ' + detail : ''}`) }
const near = (a, b, eps = 0.01) => Math.abs(a - b) < eps

const offering = (college, program) =>
  offerings.find(o => o.college === college && o.program === program)

/* ── 1. requirement mapping (the field the engine could not find) ──────── */
const entries = toRequirementEntries(courseRequirements)
check('combinations → eligibility text', entries[0].eligibility.includes('Combination I'), entries[0].eligibility?.slice(0, 40))
check('B.Com rule resolves', !!requirementTextFor('B.Com (Hons.)', courseRequirements))
check('Physics rule resolves', !!requirementTextFor('B.Sc (Hons.) Physics', courseRequirements))
check('unknown programme has no rule', requirementTextFor('B.A. (Hons.) Underwater Basket Weaving', courseRequirements) === null)

/* ── 2. missing required subjects ─────────────────────────────────────── */
const physRule = requirementTextFor('B.Sc (Hons.) Physics', courseRequirements)
check('missing Chemistry is named', missingRequired(physRule, ['Physics', 'Mathematics', 'English']).join() === 'Chemistry',
  missingRequired(physRule, ['Physics', 'Mathematics', 'English']).join())
check('nothing missing when all three are present', missingRequired(physRule, ['Physics', 'Chemistry', 'Mathematics', 'English']).length === 0)

/* ── 3. merit: ceiling comes from the combination ─────────────────────── */
const m1 = meritFor({
  programName: 'B.Com (Hons.)', courseRequirements,
  marks: { English: 210, Accountancy: 195, Economics: 180, 'Business Studies': 165 },
})
check('B.Com counts 4 subjects', m1.counted.length === 4, m1.counted.join('+'))
check('B.Com merit = 750', m1.merit === 750, String(m1.merit))
check('B.Com ceiling = 1000', m1.max === 1000, String(m1.max))
check('B.Com is eligible', m1.eligible === true)

const phys = meritFor({
  programName: 'B.Sc (Hons.) Physics', courseRequirements,
  marks: { Physics: 180, Chemistry: 175, Mathematics: 170, English: 200 },
})
check('Physics counts 3 subjects (language is a qualifier)', phys.counted.length === 3, phys.counted.join('+'))
check('Physics merit = 525', phys.merit === 525, String(phys.merit))
check('Physics ceiling = 750, not 1000', phys.max === 750, String(phys.max))
check('Physics ceiling is 3 × 250', phys.max === 3 * MARKS_PER_SUBJECT)

const physMissing = meritFor({
  programName: 'B.Sc (Hons.) Physics', courseRequirements,
  marks: { Physics: 180, Mathematics: 170, English: 200 },
})
check('missing subject → no score', physMissing.merit === null && physMissing.max === null)
check('missing subject is named', physMissing.missing.includes('Chemistry'), JSON.stringify(physMissing.missing))
check('missing subject → not eligible', physMissing.eligible === false)

const noRule = meritFor({ programName: 'Underwater Weaving', courseRequirements, marks: { English: 200 } })
check('no rule → no eligibility guess', noRule.hasRule === false && noRule.eligible === null)

/* ── 4. category + gender ─────────────────────────────────────────────── */
check('no category → no key (never UR)', cutoffKey(null, 'female') === null)
check('UR passes through', cutoffKey('UR', 'female') === 'UR')
check('ORPHAN needs a gender', cutoffKey('ORPHAN', 'not-set') === null)
check('ORPHAN + female', cutoffKey('ORPHAN', 'female') === 'ORPHAN_FEMALE')
check('ORPHAN + male', cutoffKey('ORPHAN', 'male') === 'ORPHAN_MALE')

const srccBcom = offering('Shri Ram College of Commerce', 'B.Com (Hons.)')
const ur = cutoffFor(srccBcom, 'UR', 'female')
check('UR best = 924.3009 (round 1)', near(ur.best, 924.3009), String(ur.best))
check('best round recorded', ur.bestRound === 1, String(ur.bestRound))
const obc = cutoffFor(srccBcom, 'OBC', 'female')
check('OBC best = 849.1369', near(obc.best, 849.1369), String(obc.best))
check('category with no data → null', cutoffFor(srccBcom, 'SIKH', 'female').best === null)

/* ── 5. comparison, and refusing to compare across scales ─────────────── */
const c1 = compareToCutoff({ merit: 750, max: 1000, cutoff: 924.3009 })
check('gap = merit − cutoff', near(c1.gap, -174.3009), String(c1.gap))
check('gap is comparable', c1.comparable === true)
const cScale = compareToCutoff({ merit: 700, max: 750, cutoff: 924.3009 })
check('cutoff above the merit ceiling is not compared', cScale.comparable === false && cScale.why === 'scale')
check('no cutoff → not compared', compareToCutoff({ merit: 700, max: 1000, cutoff: null }).why === 'no-cutoff')
check('no score → not compared', compareToCutoff({ merit: null, max: null, cutoff: 900 }).why === 'no-score')

/* ── 6. college + programme lookup ────────────────────────────────────── */
const srccRows = collegeOfferings(offerings, 'Shri Ram College of Commerce (SRCC)')
check('dream college resolves', srccRows.length > 0, String(srccRows.length))
check('unknown college resolves to nothing', collegeOfferings(offerings, 'Hogwarts').length === 0)
const progs = scoreableProgrammes(srccRows, courseRequirements)
check('scoreable programmes exclude ones without a rule', progs.length > 0 && progs.every(p => requirementTextFor(p.programName, courseRequirements)))
check('SRCC B.Com is scoreable', progs.some(p => p.program === 'B.Com (Hons.)'), progs.map(p => p.program).join(', '))

/* ── 7. latest full mock per subject, retries excluded ────────────────── */
const marks = subjectMarksFrom([
  { subject: 'Economics', attempt_type: 'full', submitted_at: '2026-12-01T10:00:00Z', summary: { marks: 120 } },
  { subject: 'Economics', attempt_type: 'full', submitted_at: '2026-12-05T10:00:00Z', summary: { marks: 180 } },
  { subject: 'Economics', attempt_type: 'retry', submitted_at: '2026-12-09T10:00:00Z', summary: { marks: 240 } },
  { subject: 'English', attempt_type: 'full', submitted_at: '2026-12-02T10:00:00Z', summary: { marks: 200 } },
])
check('latest full mock wins', marks.Economics === 180, String(marks.Economics))
check('retry ignored', marks.Economics !== 240)
check('other subject kept', marks.English === 200)

/* ── 8. five worked examples, printed for hand-checking ───────────────── */
const cases = [
  {
    label: '1. SRCC · B.Com (Hons.) · UR · Combination II (Accountancy)',
    program: 'B.Com (Hons.)', college: 'Shri Ram College of Commerce',
    marks: { English: 210, Accountancy: 195, Economics: 180, 'Business Studies': 165 },
    category: 'UR', gender: 'female',
  },
  {
    label: '2. SRCC · B.Com (Hons.) · UR · Combination I (Mathematics)',
    program: 'B.Com (Hons.)', college: 'Shri Ram College of Commerce',
    marks: { English: 205, Mathematics: 195, Economics: 190, 'Business Studies': 180 },
    category: 'UR', gender: 'female',
  },
  {
    label: '3. Hindu · B.Sc (Hons.) Physics · UR (3-subject merit, out of 750)',
    program: 'B.Sc (Hons.) Physics', college: 'Hindu College',
    marks: { Physics: 180, Chemistry: 175, Mathematics: 170, English: 200 },
    category: 'UR', gender: 'female',
  },
  {
    label: '4. Hindu · B.A. (Hons.) Economics · UR (rule requires Mathematics)',
    program: 'B.A. (Hons.) Economics', college: 'Hindu College',
    marks: { English: 190, Economics: 200, Mathematics: 180, History: 175 },
    category: 'UR', gender: 'female',
  },
  {
    label: '5. Hindu · B.Sc (Hons.) Physics · UR · Chemistry mock missing',
    program: 'B.Sc (Hons.) Physics', college: 'Hindu College',
    marks: { Physics: 180, Mathematics: 170, English: 200 },
    category: 'UR', gender: 'female',
  },
  {
    label: '6. Hindu · B.Com (Hons.) · OBC (category switch)',
    program: 'B.Com (Hons.)', college: 'Hindu College',
    marks: { English: 210, Accountancy: 195, Economics: 180, 'Business Studies': 165 },
    category: 'OBC', gender: 'female',
  },
]

console.log('\nWorked examples (real data, real rules):')
for (const c of cases) {
  const m = meritFor({ programName: c.program, marks: c.marks, courseRequirements })
  const off = offering(c.college, c.program)
  const cut = cutoffFor(off, c.category, c.gender)
  const cmp = compareToCutoff({ merit: m.merit, max: m.max, cutoff: cut.best })
  const counted = m.counted.map(s => `${s} ${m.subjectScores[s]}`).join(' + ') || '—'
  if (!m.merit) {
    console.log(`\n${c.label}\n   no score — missing: ${m.missing.join(', ') || 'unknown'}`)
  } else {
    console.log(`\n${c.label}\n   ${counted}\n   merit ${m.merit}/${m.max}  ·  ${cut.key} best ${cut.best} (round ${cut.bestRound})`
      + (cmp.comparable ? `  ·  gap ${cmp.gap.toFixed(1)}` : `  ·  not compared (${cmp.why})`))
  }
}

/* the printed numbers must match the assertions, not just look right */
const ex1 = meritFor({ programName: 'B.Com (Hons.)', marks: cases[0].marks, courseRequirements })
check('example 1 merit 750/1000', ex1.merit === 750 && ex1.max === 1000)
check('example 1 gap −174.30', near(compareToCutoff({ merit: ex1.merit, max: ex1.max, cutoff: cutoffFor(offering('Shri Ram College of Commerce', 'B.Com (Hons.)'), 'UR', 'female').best }).gap, -174.3009))
const ex2 = meritFor({ programName: 'B.Com (Hons.)', marks: cases[1].marks, courseRequirements })
check('example 2 merit 770/1000', ex2.merit === 770 && ex2.max === 1000, `${ex2.merit}/${ex2.max}`)
const ex3 = meritFor({ programName: 'B.Sc (Hons.) Physics', marks: cases[2].marks, courseRequirements })
check('example 3 merit 525/750', ex3.merit === 525 && ex3.max === 750, `${ex3.merit}/${ex3.max}`)
check('example 3 gap −43.35', near(compareToCutoff({ merit: ex3.merit, max: ex3.max, cutoff: cutoffFor(offering('Hindu College', 'B.Sc (Hons.) Physics'), 'UR', 'female').best }).gap, -43.3506))
const ex4 = meritFor({ programName: 'B.A. (Hons.) Economics', marks: cases[3].marks, courseRequirements })
check('example 4 merit 745/1000', ex4.merit === 745 && ex4.max === 1000, `${ex4.merit}/${ex4.max}`)
check('example 4 gap −135.77', near(compareToCutoff({ merit: ex4.merit, max: ex4.max, cutoff: cutoffFor(offering('Hindu College', 'B.A. (Hons.) Economics'), 'UR', 'female').best }).gap, -135.7698))
const ex5 = meritFor({ programName: 'B.Sc (Hons.) Physics', marks: cases[4].marks, courseRequirements })
check('example 5 has no score and names Chemistry', ex5.merit === null && ex5.missing.includes('Chemistry'))

/* ── report ───────────────────────────────────────────────────────────── */
if (fails.length) {
  console.error(`\n${fails.length} FAILED, ${pass} passed`)
  fails.forEach(f => console.error('  ✗ ' + f))
  process.exit(1)
}
console.log(`\n✓ ${pass} assertions passed (DU reach)`)
