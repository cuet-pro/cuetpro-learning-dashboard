#!/usr/bin/env bash
# Rank + RLS tests on a throwaway local PostgreSQL (no Supabase project needed).
#   ./scripts/test-paper-rank.sh
# Requires a local PostgreSQL 13+ with a superuser we can reach via `su postgres`.
set -euo pipefail

DB=cuet_rank_test
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

say() { printf '\n\033[1m%s\033[0m\n' "$*"; }

# /root is not readable by the postgres user — stage the SQL somewhere it can read
STAGE="$(mktemp -d /tmp/cuet-rank-XXXXXX)"
chmod 755 "$STAGE"
cp "$ROOT"/supabase/tests/bootstrap_auth.sql "$ROOT"/supabase/tests/paper_rank_test.sql "$STAGE"/
for f in 0006_attempts_v2 0007_submit_attempt 0009_mistake_reviews 0010_attempts_rls_lockdown 0011_paper_rank; do
  cp "$ROOT/supabase/migrations/$f.sql" "$STAGE"/
done
chmod 644 "$STAGE"/*.sql
trap 'rm -rf "$STAGE"' EXIT

say "· recreating $DB"
su postgres -c "dropdb --if-exists $DB" >/dev/null
su postgres -c "createdb $DB"

run() { su postgres -c "psql -q -v ON_ERROR_STOP=1 -d $DB -f '$1'"; }

say "· auth stub"
run "$STAGE/bootstrap_auth.sql"

for f in 0006_attempts_v2 0007_submit_attempt 0009_mistake_reviews 0010_attempts_rls_lockdown 0011_paper_rank; do
  say "· $f.sql"
  run "$STAGE/$f.sql"
done

say "· assertions"
run "$STAGE/paper_rank_test.sql"
