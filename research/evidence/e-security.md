# e. Security configuration (MIS project, read 10/12/2026, after migration 012)

Technical facts only. Every number below comes from a read-only query on MIS. Re-run commands are in section 9.
Platform settings (Auth, backups) were read by the owner in the Supabase Dashboard and reported on 10/12/2026. Reading them from code
would need the Admin API, which this project does not use.

## 1. Authentication

| Item | Value | Source |
|---|---|---|
| Identity provider | Supabase Auth, email + password (`signInWithPassword`, `signUp`) | `components/nexora/login-form.tsx`, `signup-form.tsx` |
| Role claim | `app_metadata.nexora_role` = `curator`, or `customer` + `customer_id`. `app_metadata` is writable only with the admin key; users cannot change it (unlike `user_metadata`) | `lib/types.ts` `AppMetadata`; `research/quyen/RA_SOAT_QUYEN.md` §6 |
| Who grants the curator role | The owner, by hand in the Dashboard. Never code, script, pipeline or AI | RA_SOAT_QUYEN §6 |
| Accounts on MIS | 3 accounts, 3 curators, 0 customers; 0 accounts with a role in `user_metadata` | §9 query |
| Server API check | Each API route verifies the bearer token with `auth.getUser`, then queries **as that user** (anon key + user token), so RLS applies. `requireCurator` only rejects early before an LLM call; it does not replace RLS | `lib/api/http.ts` |
| Service-role key | Server-side env only (not `NEXT_PUBLIC_`). Used in 2 routes: `/api/onboard` (scan the firm just created, before the new user's token carries `customer_id`) and `/api/keep-alive`. It cannot approve: every `approve_*` requires `auth.uid()`, which is null for the service role | `lib/api/admin.ts` |
| Allow new users to sign up | **On** | Owner, Dashboard, 10/12 |
| Confirm email | **On** | Owner, Dashboard, 10/12 |
| Anonymous sign-ins | **Off** | Owner, Dashboard, 10/12 |
| Manual linking | **Off** | Owner, Dashboard, 10/12 |
| Minimum password length | **6** characters | Owner, Dashboard, 10/12 |
| JWT expiry, rate limits | Not reported | – |

## 2. Authorisation in the database

| Item | MIS value |
|---|---|
| Tables in `public` | 18 |
| Tables with row-level security enabled | **18 / 18** |
| RLS policies | 40 |
| Functions in `public` | 32 |
| `security definer` functions | 11, all with a fixed `search_path` (0 without) |
| `security definer` functions callable by signed-in users | 8 |
| User triggers | 21 |
| Approval functions (the only path from "pending" to "approved") | `approve_entity`, `approve_chunk`, `approve_relationship`, `approve_diagnostic` |
| Content-lock triggers after a decision | `entities_khoa_noi_dung`, `rel_khoa`, `pipeline_runs_khoa`, `diagnostics_khoa_noi_dung` |

Column-level UPDATE grants for `authenticated` (everything else is revoked):

| Table | Updatable columns | Migration |
|---|---|---|
| `entities` | ten_entity, loai_entity, mo_ta, domain, primary/secondary_departments, ngay_co_hieu_luc, dieu_kien_may_doc, ghi_chu_curator; pham_vi, ma_dieu_kien, khong_hinh_thuc_hoa, van_ban_dan_chieu; ngay_het_hieu_luc; truong_ngoai_tu_dien | 002, 007, 008, 010 |
| `entity_relationships` | target_entity_id, target_ref_text, can_cu (only while pending, trigger `khoa_relationship`) | 002, 008 |
| `diagnostics` | trang_thai_ap_dung, thuoc_tinh_thieu, noi_dung_diagnostic, department_id, filter_run_id, generate_run_id | 002 |
| `pipeline_runs` | trang_thai, output, error_log, started_at, completed_at (row locked once finished) | 002 |
| `customers` | ten_cong_ty, nganh, quy_mo, domains, thuoc_tinh; thuoc_tinh_trong | 002, 010 |
| `notifications` | da_doc | 002 |

Status (`trang_thai_duyet`), reviewer and creator columns are not in any grant. They change only inside the approval functions or
are forced by triggers.

## 3. Permission scan: 12 → 11 → 0

The same measurement every time: `has_function_privilege('anon', f, 'EXECUTE')` over every function in `public`.

| Date | Functions `anon` can call | Event | Source |
|---|---|---|---|
| 11/11/2026 | **12** | Before migration 008a | RA_SOAT_QUYEN §5 |
| 11/11/2026 | **11** | 008a first attempt (revoked `anon` only; the grant came from PUBLIC) | RA_SOAT_QUYEN §5 |
| 11/11/2026 | **0** | 008a fixed version (revoke PUBLIC, explicit grants) | RA_SOAT_QUYEN §5 |
| 2/12/2026 | **0** | After 009, 010, 011 | RA_SOAT_QUYEN §5.1 |
| 10/12/2026 | **0** | After 012; full scan below | this file |

Full scan `docs/mis/quet_quyen_chi_doc.sql` on MIS, 10/12/2026. First run of this block on MIS; RA_SOAT_QUYEN §5.1 recorded it as not yet run:

| Row | Check | Expected | MIS | Match |
|---|---|---|---|---|
| 1 | `anon`: tables / views with any privilege, including column privileges | 0 | 0 | yes |
| 2 | `anon`: sequences with any privilege | 0 | 0 | yes |
| 3 | `anon`: callable functions | 0 | 0 | yes |
| 4 | `authenticated`: tables / views still with TRUNCATE, TRIGGER, REFERENCES, MAINTAIN | 0 | 0 | yes |
| 5 | Tables without RLS | 0 | 0 | yes |
| 6 | `authenticated`: write privilege on views | 0 | 0 | yes |
| 7 | `authenticated`: UPDATE on `van_ban_thay_the` | false | false | yes |
| 8 | Default privileges of role `postgres` still granting `anon` (object types) | 0 | 0 | yes |
| 9 | Default privileges of `supabase_admin` granting `anon` (object types). Set by the platform and cannot be changed by the project | 3 | 3 | yes |
| 10 | Denominator scanned: tables, views, sequences, functions | – | 18, 4, 0, 32 | – |

Row 9 = 3 is not "closed". It is outside the project's control and must not be reported as fixed. Locally it reads 0 because a
local build has no `supabase_admin` role.

## 4. Review integrity: no proposal reaches the library without a real person

| Rule | Enforced by | Tested in |
|---|---|---|
| LLM output is inserted as pending; cannot be inserted as approved | triggers `entities_guard_trang_thai_duyet`, `rel_guard_trang_thai_duyet` (insert and update) | `007`, `008` test files |
| Approval needs a signed-in user (`auth.uid()` not null) | all 4 `approve_*` functions check `auth.uid() is null` | `008`, `012` |
| Edge: approver ≠ creator and ≠ last editor | `approve_relationship` (PT403) | `008`, `buoc3_canh` |
| Hand-added condition: creator recorded from `auth.uid()` (cannot be spoofed); creator cannot approve or reject it | triggers `entity_truoc_khi_them`, `entity_bon_mat` (012) | `012` (20 cases) |
| Quote must be verbatim in the source text (LLM output: code check before insert; hand-added: DB check) | `lib/pipeline/grounding.ts`; 012 trigger | `grounding.test.ts`; `012` |
| Content locked after a decision | 4 lock triggers (section 2) | `007`, `008` |
| Every decision logged with a reviewer | `approvals`: 181 rows on MIS, 0 without reviewer id | §9 query |

Known limit: the four-eyes rule is enforced per **account**, not per person. Two accounts held by one person pass it
(RA_SOAT_QUYEN §6; finding Q16 in `research/bao-cao/DANH_SACH_PHAT_HIEN.md`).

## 5. Review lanes (migration 010)

| Item | Rule / MIS value |
|---|---|
| Lanes | `entities.luong` A (mechanical: items likely to be rejected) / B (expert) |
| Mechanical-role accounts | `vai_duyet` row `co_hoc`, assigned by the owner in SQL; may only **reject** lane-A items |
| Lane changes | Only A → B, through `chuyen_luong`, logged in `vet_chuyen_luong`. B → A is blocked for every role |
| Blocked attempts | Logged in `thao_tac_bi_chan` (no exception, so the log row survives) |
| MIS entities by lane | A 1, B 56, none 70 (Law 108 items reviewed before lanes existed) |
| MIS `vai_duyet` rows | 0: no account is in the mechanical role, so the restriction exists but has not been exercised on MIS |
| MIS lane-change log / blocked-action log | 57 / 0 |
| Tested | `010_kiem_thu.sql` (37 cases, local) |

## 6. Backup and recovery

| Item | Value |
|---|---|
| Plan | Supabase Free, Vercel Free (owner, 9–10/12/2026) |
| Platform backups | **None.** The Free plan has no automatic backups (owner, Dashboard, 10/12) |
| Schema rebuild | Migrations 002–012 rebuild the schema; checked 10/12: 0 differences from MIS (`research/evidence/c-erd.md`) |
| Original LLM output | Kept unchanged in `pipeline_runs.output` (row lock `pipeline_runs_khoa`); `scripts/mis/nap-lai-thu-vien.mjs` rebuilds proposals from it, as pending only |
| Pre-intervention baseline | Prod snapshot in `research/baseline` (raw archive not committed) |
| Restore of MIS data | **Never tested**. Report section 6.8 (risk plan) |

## 7. Secrets

| Item | Value |
|---|---|
| Env files | `.env`, `.env.*`, `.env*.local` git-ignored (examples excepted) |
| Service key in the browser | No. Only `NEXT_PUBLIC_SUPABASE_URL` and the anon key reach the client |
| Research scripts | Read `.env.mis.local` without printing values; refuse to run unless the host is the MIS project and refuse the prod project ref (`scripts/research/do-duyet-lib.mjs` `urlMis`) |

## 8. Dependencies (10/12/2026)

| Item | Value |
|---|---|
| Next.js | 16.4.6. npm advisory bulk API returned 0 advisories for 16.4.6 before upgrading; 7 advisories affected ≤ 16.4.4 |
| `npm audit --omit=dev` | 0 vulnerabilities |
| Dev-only advisories | Present (cross-spawn critical; body-parser, systeminformation high; others moderate), via eslint and the shadcn CLI. Not shipped to Vercel; left as is by owner decision 9/12/2026 |

## 9. Re-run

| What | Command |
|---|---|
| Permission scan, rows 1–10 | Paste `docs/mis/quet_quyen_chi_doc.sql` into the MIS SQL Editor |
| Counts in sections 1, 2, 4, 5 | Paste `research/evidence/e-security-counts.sql` into the MIS SQL Editor |
| DB rule tests | `PGHOST=127.0.0.1 PGPORT=<port> PGUSER=postgres bash scripts/test-db-local.sh` |
| Audit | `npm audit --omit=dev` |
