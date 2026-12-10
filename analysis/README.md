# Content analysis (read-only)

Two scripts and one SQL file used to audit CUET Pro's question data. Nothing in
this folder writes to the database.

| File | Purpose |
|---|---|
| `audit_coverage.py` | Fetches `pyq_papers`, `mock_tests`, `quiz_questions` through the anon key and counts questions missing **topic**, **difficulty** or **explanation** — per paper and per subject. Writes `coverage-audit.json`. |
| `propose_topics.py` | Clusters the topic strings that already exist (case/punctuation insensitive) and proposes one canonical list per subject. Writes `topics-proposal.{json,md}`. **No rows are tagged or updated.** |
| `coverage.sql` | The same audit as SQL (SELECT only) for the Supabase SQL editor, plus the distinct-topic and variant queries. |

## Running

```bash
python analysis/audit_coverage.py     # ~2 min, 15 papers per request
python analysis/propose_topics.py
```

Both read the project URL and publishable key from `src/lib/supabase.js` at
runtime — no credentials are stored here. Pages are fetched in chunks of 15 rows
because PostgREST caps a response at 1000 rows and a paper's `questions` array is
large.

## Notes

- `pyq_papers.questions[]` and `mock_tests.questions[]` are jsonb arrays; a field
  counts as missing when it is `null`, absent, or an empty/whitespace string.
- `quiz_questions` is one row per question, so it is counted directly.
- Topic strings are grouped by a normalised key (`lower`, `&` → `and`, punctuation
  collapsed) only for *proposing* a canonical spelling; the data is untouched.
