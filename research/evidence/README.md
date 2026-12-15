# Evidence package (KE_HOACH_9-14_12 §2), English, technical material only

Not report prose: the group writes the report under the course AI rules.

| Item | File | Status 10/12/2026 |
|---|---|---|
| a | T1–T6 test cases, Table 5.3 in section 5.4 (note → 5.7 if run on the real firm profile) | Done 15/12 on tag `dong-bang-15-12`: `a-acceptance-T1-T6.md` (+ `.json`, `a-acceptance.mjs`, `a-raw/`); also tests re-run, Table 5.4, Table 5.5 re-run, section 6.6 checks |
| b | `b-tests.md`, `b-llm-proposals.md` (+ `.json`) | Done |
| c | `c-erd.md` | Done |
| d | Monthly running cost (6.1, 6.2) | Not started (Supabase Free, Vercel Free confirmed 10/12; Groq calls from `pipeline_runs`) |
| e | `e-security.md`, `e-security-counts.sql` | Done; Auth settings and backups to be read by the owner in the Dashboard |
| f | `f-numbers.md` | Done; VBHN 113 session counts are interim until after the 11/12 session |
| g | `g-findings-map.md` | Done, mapped to the outline of 10/12 (5.1–5.8, 6.1, 6.2, 6.6, 6.8, 7.4) |

Scripts: `scripts/research/evidence-b.mjs`, `scripts/research/evidence-c-erd.mjs`, `scripts/test-db-local.sh`.
