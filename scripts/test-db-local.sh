#!/usr/bin/env bash
# DB test suite on a LOCAL PostgreSQL 17 (never MIS, never prod). Builds a fresh database, applies the MIS migration chain, runs
# every supabase/tests/*.sql and prints "<file>: <n> cases, exit <code>". A case = one line containing "OK " in psql output.
#
#   PGHOST=127.0.0.1 PGPORT=54329 PGUSER=postgres bash scripts/test-db-local.sh      (database name: $DB, default mis_test)
#
# Build order (matters):
#   1. supabase/tests/fixtures/auth_stub.sql  — stand-ins for the Supabase roles and auth.uid() / auth.jwt()
#   2. supabase/migrations/002 … 010          — 000_baseline_prod.sql is the frozen prod baseline, not part of the MIS chain
#   3. supabase/tests/fixtures/tu_dien_snapshot.sql — profile dictionary rows (MIS, 23/11/2026); needs enum value "date" from 010,
#      and must exist before 011, which rewrites some of these rows
#   4. supabase/migrations/011, 012 …
set -u
DB="${DB:-mis_test}"
cd "$(dirname "$0")/.."
export PGCLIENTENCODING=UTF8
ap() { psql -X -q -v ON_ERROR_STOP=1 -d "$DB" -f "$1" >/dev/null 2>/tmp/test-db-local.err || { echo "BUILD FAILED at $1"; grep ERROR /tmp/test-db-local.err | head -3; exit 1; }; }

dropdb --if-exists "$DB" && createdb "$DB" || exit 1
ap supabase/tests/fixtures/auth_stub.sql
for f in $(ls supabase/migrations/*.sql | grep -v '/000_' | sort); do
  case "$f" in */011_*) ap supabase/tests/fixtures/tu_dien_snapshot.sql ;; esac
  ap "$f"
done

tong=0; hong=0
for f in supabase/tests/*.sql; do
  out=$(psql -X -q -v ON_ERROR_STOP=1 -d "$DB" -f "$f" 2>&1); ma=$?
  n=$(echo "$out" | grep -c 'OK ')
  echo "$(basename "$f"): $n cases, exit $ma"
  [ $ma -ne 0 ] && { hong=$((hong + 1)); echo "$out" | grep -E "ERROR|SAI" | head -3; }
  tong=$((tong + n))
done
echo "TOTAL: $tong cases, $hong file(s) failed"
[ $hong -eq 0 ]
