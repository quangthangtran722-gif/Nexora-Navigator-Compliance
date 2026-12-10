# f. Numbers page: every figure that may enter the report, with its source and re-run command

Rule: a figure not on this page does not go into the report. Each row gives the file that holds the figure, the script that
produced it, the command, and what that command needs. "Re-run 10/12" records whether the figure was reproduced on 10/12/2026
(same value) or cannot be re-run.

## Prerequisites

| Code | What | Who has it |
|---|---|---|
| R | The repository only | Every member |
| M | Read access to MIS: `.env.mis.local` at repo root with `MIS_DB_URL` (psql) or `MIS_SUPABASE_URL` + `MIS_SUPABASE_SERVICE_ROLE_KEY` (REST); `psql` on PATH. Scripts are read-only and refuse any host other than MIS | Owner provides the file |
| P | Pre-intervention prod snapshot `research/baseline/raw/` (git-ignored: contains firm data; archive `research/baseline/raw.zip` not committed) | Owner shares the archive outside git |
| L | Local PostgreSQL 17 | Any member can install |

Where a script writes a file, it overwrites it. A reproduced run differs from the committed file only in the run timestamp
(`chay_luc` / "Chạy:" line). Check with `git diff`.

## 1. Review study: the same 70 Law 108 LLM proposals, old screen (20/10) vs new screen (16–17/11)

Framework fixed before the second round: `research/bao-cao/KHUNG_TRUOC_SAU.md`. Descriptive only. No causal claim (KHUNG §9, "Giới hạn").

| ID | Figure | File | Command | Needs | Re-run 10/12 |
|---|---|---|---|---|---|
| Đ1 | Decisions flipped between rounds 21/70 (30.0%); Cohen's κ = 0.40 (SE 0.10, 95% CI 0.20–0.61); 2×2 table 29 / 16 / 5 / 20 | `research/sau/TRUOC_SAU.md` | `npm run do:truoc` then `npm run do:sau` (last step `scripts/research/so-truoc-sau.mjs`) | P, M | Same |
| Đ1 | Of 45 approved in round 1, 16 (35.6%) rejected in round 2; of 34 approved in round 2, 5 (14.7%) were rejected in round 1 | same | same | P, M | Same |
| Đ1 sensitivity | κ = 0.65 (95% 0.44–0.86), n = 54, dropping the 16 rejected as NN-CT. **Added after seeing the data, not a pre-set criterion** | same | same | P, M | Same |
| Đ2 | Review time per entity, median 8.6 s (n = 55, p90 50.6) → 19.8 s (n = 66, p90 117.9); Mann–Whitney U = 1032, p < 0.001. Prediction was 60 s: **wrong** | `research/sau/TRUOC_SAU.md` M1; `research/sau/nhip-duyet-{truoc,sau}.json` | `scripts/research/nhip-duyet.mjs --nguon truoc\|sau` (inside `do:truoc` / `do:sau`) | P, M | Same |
| Đ2 | Approved entities whose text differs from the LLM original: 9/45 (20.0%) → 0/34 (0.0%); Fisher p = 0.009. Neither screen has a text-edit control; the 9 were edited outside the screen (KHUNG §1) | `research/sau/TRUOC_SAU.md` M2; `research/sau/so-sanh-de-xuat-{truoc,sau}.md` | `scripts/research/so-sanh-de-xuat.mjs --nguon truoc\|sau` | P, M | Same |
| Đ3 | Reviewer-written machine conditions true for every option: 5/5 approved C1–C3; 0/10 approved subjects distinguish any profile (C0 1, C2 5, C6 4) | `research/sau/phan-loai-sau.md` | `scripts/research/phan-loai-sau.mjs` (inside `do:sau`) | M | Same. The re-run also fills a new table (C6 needing a field outside the dictionary: Law 108 4/0, VBHN 113 3/0); committed 10/12 |
| Đ6 | Rejection reason code wrong or missing 4/35; written in the agreed prefix form 0/36 | `research/phat-hien/CAN_THIEP_KHONG_VET.md` §6; `research/sau/phan-loai-sau.md` | `scripts/research/phan-loai-sau.mjs` | M | Same |
| Đ7 | Article 8: names rewritten outside the review screen 7/13 (round 1) → 0/13 (round 2) | `research/bao-cao/DOI_XUNG_DIEU_8.md` | from `TRUOC_SAU.md` M3 + `phan-loai-sau.md` | P, M | Same (inputs reproduced) |
| – | Rejection share per round: 25/70 (35.7%) old screen, 36/70 (51.4%) new screen | `research/sau/TRUOC_SAU.md` (2×2 table) | as Đ1 | P, M | Same |

Do **not** compare the 7/12 VBHN 113 rejection share with these (KHUNG §10.2(g): different reviewer and conditions).

## 2. LLM proposals across the whole MIS library

| Figure | File | Command | Needs | Re-run 10/12 |
|---|---|---|---|---|
| 127 LLM proposals in DB (Law 108: 70, VBHN 113: 57); approved unchanged 58, edited 0, rejected 53, pending 16; of decided: 52.3 / 0 / 47.7 % | `research/evidence/b-llm-proposals.md` | `node scripts/research/evidence-b.mjs` | M | First run 10/12 |
| Dropped by the grounding code check before review: 1 entity (Law 108); extract runs 27, of which 8 failed (Law 108) | same | same | M | First run 10/12 |
| LLM edges 84: approved 39, rejected 31, pending 14, edited 0; human edges 0 (before the 11/12 session) | same | same | M | First run 10/12 |
| Earlier draft figure 56 / 10 / 34 (86 cards, pre-intervention): **cannot be recounted**, table dropped by migration 002 | `research/baseline/SUMMARY.md` line 159 | – | – | Not reproducible |

## 3. Rule engine (S9)

| ID | Figure | File | Command | Needs | Re-run 10/12 |
|---|---|---|---|---|---|
| Đ4 | Pre-intervention engine concluded on 18/25 obligations (72.0%) with no confirmed condition (Law 108 18/18, Circular 77 0/7); 250 profile × obligation pairs: 208 applies, 35 does not apply, 7 needs information | `research/baseline/SUMMARY.md` | `scripts/research/snapshot-baseline.mjs` read prod on 9/11. **Do not re-run**: prod is the frozen baseline | – | Frozen record |
| Q5 fix | Tightening "condition true for every option" (9/12): H1 and H2 "applies" 15 → 10; 5 Law 108 obligations → needs information (`thu_vien_chua_du`); VBHN 113: no change | `research/s9-siet/BANG_TRUOC_SAU.md`; `truoc.json`, `sau.json` | `node scripts/research/siet-s9.mjs --so-sanh` (the two snapshots are fixed; `--nhan` would re-read MIS) | R | Same (32/32 table rows) |
| Q10 | 2-billion vs 80-billion profile gate: obligations differing = **0** (prediction > 0: wrong). Simulated with 108 + 113 treated as active; to be replaced after step 4 | same | same | R | Same |

## 4. Routing filter `phan-luong-v1` (in sample)

| ID | Figure | File | Command | Needs | Re-run 10/12 |
|---|---|---|---|---|---|
| Đ9 | 0 items wrongly sent to lane A; agreement 56/70 (80.0%) after round two (51/70, 72.9% after round one); missed 14/34 mechanical items. **In sample**: the answer key is one reviewer's decisions | `research/sau/phan-luong-108.md`; `research/bao-cao/PHAN_LUONG.md` §5 | `node scripts/research/kiem-phan-luong.mjs` | M | Same |
| – | Out of sample (VBHN 113 slice): lane A 1, lane B 56. Too few to conclude | `research/evidence/e-security.md` §5 | `research/evidence/e-security-counts.sql` | M | First run 10/12 |

## 5. Permissions and security

| ID | Figure | File | Command | Needs | Re-run 10/12 |
|---|---|---|---|---|---|
| Đ8 | Functions `anon` can call: 12 → 11 (manual patch) → 0 (fixed by test, 11/11) → 0 (2/12) → 0 (10/12, after 012) | `research/phat-hien/QUYEN_GOI_HAM.md`; `research/quyen/RA_SOAT_QUYEN.md` §5; `research/evidence/e-security.md` §3 | MIS: paste `docs/mis/quet_quyen_chi_doc.sql` (row 3). Local: `scripts/test-db-local.sh` (`quyen_kiem_thu.sql`) | M or L | Same (0) |
| – | Full permission scan on MIS: 9/9 rows with an expected value match; row 9 = 3 is platform-set and cannot be fixed | `research/evidence/e-security.md` §3 | paste `docs/mis/quet_quyen_chi_doc.sql` | M | First run on MIS 10/12 |
| – | RLS on 18/18 tables; 40 policies; 11 security-definer functions, 0 without fixed `search_path`; 181 decisions logged, 0 without reviewer | `research/evidence/e-security.md` | paste `research/evidence/e-security-counts.sql` | M | First run 10/12 |

## 6. Tests

| Figure | File | Command | Needs | Re-run 10/12 |
|---|---|---|---|---|
| Unit tests 115/115 pass (15 files) | `research/evidence/b-tests.md` | `npm test` | R | Same |
| DB tests 175 cases, 7/7 files pass | same | `bash scripts/test-db-local.sh` | L | Same |
| Earlier draft figure "43/43": outdated | – | – | – | Replaced |

## 7. VBHN 113 review sessions (3/12 and 7/12): interim, final count after the 11/12 session

| Figure (10/12, interim) | File | Command | Needs |
|---|---|---|---|
| 32 slice items in three groups, fixed before the sessions: following the assistant's guide 7 (6 approved, 1 rejected, 7/7 clicked as guided); analysis declared afterwards 4 (3 rejected, 1 not done); own decision 21 (10 approved, 10 rejected, 1 not done) | printed by the command; final file `research/lat-tndn/phien-3-12.json` | `node scripts/research/dem-phien-3-12.mjs --in` (print only); final: without `--in` | M |
| Q13: lead-in sentence lost in 3/7 "lead-in + list" units (Đ4 k11 c, Đ11 k2, Đ18 k3) | `research/bao-cao/DANH_SACH_PHAT_HIEN.md` §6 | manual reading against the verbatim text, no script | R |
| Q16: 27/27 extract runs without `nguoi_chay_id`; 7/12: 31 entity decisions + 20 edge decisions by an outside accountant recorded under the owner's account | `research/bao-cao/DANH_SACH_PHAT_HIEN.md` §7 | owner's account of the session + `approvals` rows; no script | M |
| Q17: Law 108 Article 8, 8/8 approved items shown as "applies" for every profile | `research/bao-cao/DANH_SACH_PHAT_HIEN.md` §8 | `node scripts/research/siet-s9.mjs --so-sanh` (rows "Điều 8": AD = applies for H1, H2, H3) | R |

## 8. Figures with no script (one-off queries, kept as recorded)

| ID | Figure | File | Note |
|---|---|---|---|
| Đ5 | LLM edges whose "basis" text is not in the law text: 21/44; 9/23 approved edges point to an entity rejected later, with no route to fix (17/11) | `research/phat-hien/CAN_THIEP_KHONG_VET.md` §4, §5 | Read-only query on MIS 17/11, normalised as `grounding.ts` `normalizeForMatch`; query not committed. Since 9/12 the `/canh` screen offers edit-then-reject for LLM edges, using the write paths of migration 008 |
| Q1 | Audit log says "approved", data says "rejected": 2 entities (Đ8 k1, Đ10 k5) | `research/phat-hien/CAN_THIEP_KHONG_VET.md` §0 | From the prod snapshot (P) |
| Q7 | Local PostgreSQL caught two real errors before 010 was applied (23/11) | `DANH_SACH_PHAT_HIEN.md` §2 | From the session log; the repo holds only the fixed version |
