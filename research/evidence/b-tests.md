# b. Automated tests (run 10/12/2026, branch `mis/rebuild`, Next.js 16.4.6)

The earlier draft figure "43/43" is outdated: it predates the rule-engine rewrite and the DB test scripts.

## 1. Unit tests (code, no database, no LLM call)

Command: `npm test` (= `node --test tests/*.test.ts`). Per file: `node --test tests/<file>`.

| File | What it covers | Tests | Pass |
|---|---|---|---|
| `ruleEngine.test.ts` | S9 conclusion rules (scope, AND, exceptions, reasons) | 16 | 16 |
| `doDuyet.test.ts` | Review-time measurement reproduces the published pre-intervention figures (cases needing `research/baseline/raw` skip on machines without that snapshot; it is not committed) | 12 | 12 |
| `hoSoForm.test.ts` | Profile form generated from the approved library | 11 | 11 |
| `phanLuong.test.ts` | Review-lane assignment | 9 | 9 |
| `entityRules.test.ts` | "Ready to approve" rule in the UI matches SQL `entity_du_dieu_kien_duyet` (007) | 8 | 8 |
| `hoiQuyBaDN.test.ts` | Regression on reference firms A, B, C | 8 | 8 |
| `parseVanBan.test.ts` | Splitting a law text by "Điều N." | 8 | 8 |
| `mucThue.test.ts` | Tax-rate items as a conclusion type | 7 | 7 |
| `onboard.test.ts` | Pure code of `POST /api/onboard`: body validation, department code guess | 7 | 7 |
| `rongNghia.test.ts` | Conditions true for every dictionary option | 7 | 7 |
| `grounding.test.ts` | Verbatim-quote check on LLM output | 6 | 6 |
| `tuDienHoSo.test.ts` | `lib/tuDienHoSo.ts` matches the rows loaded by migration 010 | 5 | 5 |
| `doiXung.test.ts` | All S9 entry points go through one function | 4 | 4 |
| `vanBanParse.test.ts` | Reading document number and title from the text, not the file name | 4 | 4 |
| `groqLimit.test.ts` | Output-token back-off on "request too large" | 3 | 3 |
| **Total (15 files)** | | **115** | **115** |

0 skipped on the machine used (snapshot present). Also run on the same commit: `npx tsc --noEmit` (0 errors), `npx next build` (exit 0).

## 2. Database tests (RLS, triggers, approval functions) on a local PostgreSQL 17

Command: `PGHOST=127.0.0.1 PGPORT=<port> PGUSER=postgres bash scripts/test-db-local.sh`. The script builds a fresh database from
`supabase/migrations` (+ `supabase/tests/fixtures`) and runs every file below. It never connects to MIS or prod.
Each file runs in one transaction and rolls back. Permission cases run as a simulated signed-in user (`request.jwt.claims`), so RLS and `auth.uid()` checks are exercised.

| File | What it covers | Cases | Result |
|---|---|---|---|
| `008_kiem_thu.sql` | Exceptions, effective dates, edge approval, four-eyes rule on edges | 49 | pass |
| `010_kiem_thu.sql` | Migrations 009 + 010: diagnostic reasons, profile dictionary, review lanes as DB permissions | 37 | pass |
| `007_kiem_thu.sql` | Scope confirmation, condition codes C0–C7 | 31 | pass |
| `012_kiem_thu.sql` | Hand-added condition: verbatim quote, creator recorded, creator cannot approve | 20 | pass |
| `buoc3_canh_kiem_thu.sql` | Review-session script: rebuttal edges, edit-then-reject of an LLM edge | 17 | pass |
| `011_kiem_thu.sql` | Tax-rate conclusions, dictionary changes | 15 | pass |
| `quyen_kiem_thu.sql` | Permission scan of every table / view / sequence / function: nothing granted to `anon` outside an empty allow-list | 6 | pass |
| **Total (7 files)** | | **175** | **7/7 pass** |

## 3. Summary for the report

| Suite | Count | Result |
|---|---|---|
| Unit tests | 115 | 115 pass |
| DB tests | 175 cases in 7 files | all pass |
