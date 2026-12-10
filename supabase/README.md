# Supabase migrations

Run in numeric order. Nothing here has been applied to production — these are
files only.

| file | what it does |
|---|---|
| `0001_attempt_tables.sql` | original attempt tables (**stale**: `paper_id uuid`) |
| `0002_paper_leaderboard.sql` | original leaderboard RPC (**stale**: uuid key) |
| `0006_attempts_v2.sql` | `paper_id` → text (`mock-1` + PYQ uuids), `subject`, `attempt_type`, `client_attempt_id`, `auto_submitted`, `topic`/`is_correct`/`difficulty`, RLS |
| `0007_submit_attempt.sql` | `submit_attempt(p jsonb)` — server-side scoring + save, idempotent |
| `0008_paper_leaderboard_v2.sql` | `paper_leaderboard(text, text)` — first **full** attempt per student only |

`0006` is idempotent and works whether or not `0001` was ever applied (the live
project has neither table).

## RPC contract — `submit_attempt(p jsonb)`

Request (all optional except `paper_id`):

```json
{
  "client_attempt_id": "uuid (idempotency key)",
  "paper_id": "uuid or \"mock-<num>\"",
  "paper_name": "…",
  "subject": "Economics",
  "attempt_type": "full | retry | quiz",
  "started_at": "ISO-8601",
  "submitted_at": "ISO-8601",
  "duration_seconds": 3600,
  "answers": { "1": "B" },
  "marked": [3, 7],
  "time_taken": { "1": 42 },
  "auto_submitted": false,
  "correct_marks": 5,
  "negative_marks": -1
}
```

Response: `{ "attempt_id": uuid, "summary": { c, w, u, attempted, total, marks,
totalMarks, acc, attemptRate, timeTaken, scoredBy: "server" }, "already_saved": bool }`.

- The user id always comes from `auth.uid()`; a `user_id` in the payload is ignored.
- The answer key is read from `pyq_papers.questions` / `mock_tests.questions`
  (`answer_index` preferred, `answer` letter as fallback).
- Re-posting the same `client_attempt_id` returns the stored row, `already_saved: true`.

## Verifying RLS by hand

`tests/attempts_smoke.sql` walks two users through insert / read / cross-read.
