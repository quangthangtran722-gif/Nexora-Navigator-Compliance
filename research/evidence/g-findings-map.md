# g. Findings → report sections (from `research/bao-cao/DANH_SACH_PHAT_HIEN.md`, state 10/12/2026)

English technical extract of the official findings list. Not report prose. Figures: see `research/evidence/f-numbers.md`.
**Đ** = measured (count or test, re-runnable). **Q** = observed (trace, no sample). **H** = limitation (not counted as a finding).

## 0. Report sections (owner, 10/12/2026)

| Section | Title | Main sources |
|---|---|---|
| 5.1 | Four indicators and how they are measured | `docs/mis/HE_THONG_DA_CHOT.md` §14.4; `research/bao-cao/KHUNG_TRUOC_SAU.md` §3 |
| 5.2 | Pre-intervention results (08/11) | `research/baseline/SUMMARY.md`; HE_THONG §13.1; Đ4 |
| 5.3 | Predictions made before the post-intervention measurement | KHUNG §5 (fixed 17/11) and §9 outcome table; HE_THONG §14.4 "Dự đoán sau"; Q10 |
| 5.4 | Automated tests and quality of model proposals | `research/evidence/b-tests.md`, `b-llm-proposals.md`; Q7; Table 5.3 = T1–T6 (item a) |
| 5.5 | Three errors found while measuring | HE_THONG §13.2; Q4, Q5 (the first error recurred in the new engine) |
| 5.6 | The four indicators: before and after the intervention | `research/sau/TRUOC_SAU.md`; KHUNG §9; Đ1, Đ2, Đ3, Đ7; Q6, Q10 |
| 5.7 | Trial with an SME | Real firm profile (pending consent); S9 on the frozen build (step 4) |
| 5.8 | (NEW) Expert validation: accountant review session | `DANH_SACH_PHAT_HIEN.md` §6–§8; `dem-phien-3-12.mjs`; Q13, Q14, Q15, Q16 (7/12 part), Q17 |
| 6.1, 6.2 | Cost and benefit; break-even and NPV | Evidence item d (not done). Supabase Free, Vercel Free (owner 9–10/12) |
| 6.6 | Security and quality controls | `research/evidence/e-security.md`; Đ5, Đ6, Đ8, Đ9; Q1, Q2, Q3, Q8, Q11, Q12, Q16 |
| 6.3 | Roadmap (added 14/12) | Department e-mail: designed, postponed — `docs/mis/KHA_THI_EMAIL_PHONG_BAN.md`; `DANH_SACH_PHAT_HIEN.md` §12. After Q22 is closed and recipient addresses are verified. Per-obligation "how to carry it out" guidance (feedback P2): designed, postponed — `DANH_SACH_PHAT_HIEN.md` §15 |
| 6.8 | Risk plan | `docs/mis/KE_HOACH_9-14_12.md` §6 (online demo risks); no automatic backups on Free, restore never tested; Free-plan log retention 1 day (H9) |
| 7.4 | Limitations | H1–H9; Q9; Q15; four-eyes per account, not per person; future work: department e-mail (§12 of the findings list; postponed because of Q22, unverified recipient addresses, LLM text leaving the system); "how to carry it out" guidance per obligation (§15; postponed: outside the L3 boundary §1 item 2, log #10, guidance texts not loaded, 5/6 Article 10 items `thu_vien_chua_du`, outside reviewer) |

T1–T6 test cases = **Table 5.3**, a table number inside **section 5.4** (owner, 10/12). If T1–T6 are run on the real firm profile, add a note pointing to 5.7.

## 1. Must replace in the report: "56 / 10 / 34"

| Old figure | Status | Use instead | Source |
|---|---|---|---|
| 56 % kept / 10 % edited / 34 % rejected (86 cards, pre-intervention) | **Cannot be recounted.** The `cards` table was dropped by migration 002; no copy holds the per-card decisions (`research/baseline/SUMMARY.md` line 159) | (1) All LLM proposals in MIS, 10/12/2026: **127 items: 58 kept, 0 edited, 53 rejected, 16 pending** (of decided: 52.3 / 0 / 47.7 %). (2) The same 70 Law 108 proposals on the **old screen** (20/10/2026): **36 kept, 9 edited, 25 rejected** (51.4 / 12.9 / 35.7 %) | `b-llm-proposals.md`; `scripts/research/evidence-b.mjs`; `research/sau/so-sanh-de-xuat-truoc.md` |

Explanation of "0 edited" (technical, for the group to rephrase):
neither review screen, old or new, has a field to change a proposal's name, description or type. On the new screen the reviewer can
only classify the item, then approve it as proposed or reject it. The 9 edits on the old screen were made outside the review screen and
left no audit trace (`KHUNG_TRUOC_SAU.md` §1; finding Đ7 covers 7 of them). So "0 edited" means no change was made by any route. It
does not mean the proposals were better: on the new screen, a proposal that needs rewording can only be rejected.

## 2. Measured (Đ)

| ID | Finding | Key figure | Wording constraints | Section |
|---|---|---|---|---|
| Đ1 | Two review rounds of the same 70 LLM proposals did not produce the same library | 21/70 flipped; κ = 0.40 (95% 0.20–0.61) | Descriptive only; rounds differ in reviewer, screen and written rejection rules; no causal claim | 5.6 |
| Đ2 | New review screen: slower; no proposal text changed; the 60 s prediction was wrong | median 8.6 → 19.8 s (p < 0.001); text changed 9/45 → 0/34 (Fisher p = 0.009) | Criteria fixed before the data. Neither screen has a text-edit control (§1 above) | 5.6; prediction → 5.3 |
| Đ3 | Machine-readable conditions **written by the reviewer** are legally correct but distinguish no profile | 5/5 C1–C3 true for every option; 0/10 subjects distinguish profiles | "Written by the reviewer", not "proposed by the machine": the LLM does not generate machine conditions. Engine fix 9/12 (Q5) | 5.6 (M6); control → 6.6 |
| Đ4 | Pre-intervention engine concluded with no confirmed condition | 18/25 (72.0%); Law 108 18/18, Circular 77 0/7 | About conclusions without basis, **not** wrong conclusions. Tied to the document. Do not write "always" | 5.2; mechanism = error 1 in 5.5 |
| Đ5 | LLM edges show a "basis" that reads like a quote but is not in the law text | 21/44 edges; 9/23 approved edges point to a later-rejected entity | One-off query 17/11, no committed script | 6.6 |
| Đ6 | A hand-typed convention drifted; a DB-enforced constraint held | reason code wrong / missing 4/35; prefix form 0/36 | The reading rule by sentence opening was added **after** seeing the data | 6.6 |
| Đ7 | Article 8: round 1 rewrote prohibition names outside the review screen, with no trace | 7/13 → 0/13 | Descriptive (`DOI_XUNG_DIEU_8.md`). KHUNG prediction M3 "all 7 kept": correct | 5.6 (M3); prediction → 5.3 |
| Đ8 | Manual permission patch missed cases; an automated scan caught them | anon-callable functions 12 → 11 → 0; still 0 on 10/12 | The 0 covers functions only; full scan 10/12: 9/9 rows match, platform row = 3 cannot be fixed | 6.6 |
| Đ9 | Routing filter `phan-luong-v1`: no item wrongly sent to the mechanical lane | 0 wrong to A; agreement 56/70 (80.0%); missed 14/34 | Always "in sample"; the answer key is one reviewer's decisions. Out of sample: A 1, B 56, too few | 6.6 |

## 3. Three errors (5.5): HE_THONG §13.2, not in the findings list

| Error | Where (08/11 code) | Status |
|---|---|---|
| 1. No condition = applies to everyone (root of Δ = 2; Đ4) | `ruleEngine.ts`, `filterDomain.ts` | Fixed in the S9 rewrite. Same class recurred twice in the new engine: Q4 (fixed 2/12), Q5 (fixed 9/12) |
| 2. "Needs information" dropped when no department matched | `filterDomain.ts` | Fixed: always routed to the contact person (§6.2) |
| 3. Data never missing (form forced an answer) | `lib/schemas.ts` | Fixed: "Not sure" / "Prefer not to answer" on every condition field |

## 4. Observed (Q)

| ID | Finding | Trace | Wording constraints | Section |
|---|---|---|---|---|
| Q1 | Audit log says "approved", data says "rejected" | 2 entities (Đ8 k1, Đ10 k5) | Log is wrong, not just incomplete | 6.6 |
| Q2 | Excess DB privileges after the first patch round | 4 places: 3 fixed, 1 platform-bound (`supabase_admin`) | "4 places of excess privilege", not "4 vulnerabilities" | 6.6 |
| Q3 | Tool label suggests a strong distinction the machine cannot use (Article 4 k14a) | verbatim text; slice filter: C5 | – | 6.6 |
| Q4 | "Conditional" read as "every firm" in S9; tests missed it, drafting the guide caught it | fixed, commit `a48fbe9`, with test | – | 5.5 |
| Q5 | Conditions true for every option produced "applies" | Article 10 k1 ×4, Article 48 k6; **fixed 9/12** (H1/H2 applies 15 → 10) | False positives "by reading the verbatim text". Article 48 k6 resolved only after the 11/12 session (migration 012) | 5.5 |
| Q6 | A faithfully built library mostly answers "needs information" | 3 cases: Article 18 k4, Article 18 k1, Article 10 k1 | **No supporting figure yet** (after freeze); do not use 16/20. Do not write "the law cannot decide" (0 such cases) | 5.6 |
| Q7 | The local PostgreSQL cluster caught two real errors before migration 010 | 23/11, two log lines | Repo holds only the fixed version | 5.4 |
| Q8 | The team's design document taught a wrong example (Article 18 k1 as C2) | HE_THONG log #30 | – | 6.6 |
| Q9 | The official consolidated text contradicts itself on a date | 01/10/2026 vs 01/10/2025, checked on the Official Gazette PDF | – | 7.4 |
| Q10 | 2-billion vs 80-billion gate: prediction wrong | obligations differing: 0 | **Simulated**; replace after the 11/12 session and freeze (expected: tax-rate measure 0 → 1) | 5.3, 5.6; real profile → 5.7 |
| Q11 | "Excludes the income part" read as "excludes the firm" | one person, one clause, while summarising | – | 6.6 |
| Q12 | Findings changed the team's own way of working | done: permission scan after each migration; reason list enforced by DB. Planned: remove a wrong LLM edge by edit-then-reject | Counter-example must be stated with it (H2). Edge item: write as done only after the 11/12 session | 6.6 |
| Q13 | Lead-in sentence lost when a clause has a lead-in then a list ("Header Loss") | 3/7 units (Article 4 k11 c, Article 11 k2, Article 18 k3); one case flips polarity | Name given by the accountant, 7/12. Not merged with Article 8 | 5.8 |
| Q14 | `mien_giam` items pass review in one click, without classification | Article 4 k11 c, Article 18 k3 a–d | – | 5.8 |
| Q15 | Rights ("may carry losses forward") stored under the obligation label | Article 7 k3, Article 16 k2 approved as `hanh_vi` | Raised by the accountant (5.8); not fixed before 23/12; fix as future work | **7.4** |
| Q16 | Twice the actor's trace was lost, inside a study about audit trails | 27/27 extract runs without `nguoi_chay_id`; 7/12: 31 entity + 20 edge decisions by an outside accountant under the owner's account | State plainly | 6.6; the 7/12 part also in 5.8 |
| Q17 | A prohibition is shown as "Applies: <prohibited act>" | Law 108 Article 8: 8/8 approved items, "applies" for every profile | Recorded 9/12, after the 7/12 session (owner asked to list it separately); **not observed during the session**. Same cause as Q13. Do not write "LLM error" | 5.8 (with Q13) |

## 5. Limitations (H) and risks

| ID | Limitation | Section |
|---|---|---|
| H1 | Reviewers have no legal training; no outside expert (partly changed by H8) | 7.4 |
| H2 | 27/27 extract runs on MIS have no `nguoi_chay_id` | 7.4 |
| H3 | Wrong-lane actions (E3) not measurable: both reviewers hold the expert role (`vai_duyet` 0 rows on 10/12) | 7.4 |
| H4 | Accountant review of 20 conclusions (E2) may not take place | 7.4 |
| H5 | Locked errors not patched (KHUNG §10.2e), incl. the 20% rate item | 7.4 |
| H6 | One sample profile; one slice of one law and 9 articles of another | 7.4 |
| H7 | 7/12: 51 decisions recorded under the owner's account; the DB shows only that account | 7.4 |
| H8 | An outside accountant (described by the owner as having legal practice) reviewed the library on 7/12. Not E2; not to be called a "legal expert" | 7.4; context for 5.8 |
| H9 | Three items believed decided on 7/12 have no DB row; "not clicked" vs "clicked but not saved" cannot be told apart (Free-plan logs kept 1 day) | 7.4; risk → 6.8 |
| – | Approver ≠ creator holds per account, not per person (`e-security.md` §4) | 7.4 |
| – | Free plan: no automatic backups; restore of MIS data never tested (`e-security.md` §6) | 6.8 |

## 6. Removed or corrected: do not write these

| Candidate | Use instead | Why |
|---|---|---|
| "Machine-proposed conditions are vacuous" | Đ3, "written by the reviewer" | The LLM does not produce machine conditions |
| "4 security vulnerabilities" | Q2, "4 places of excess privilege" | One place is already blocked by RLS |
| "5 false positives Article 10 k1/k2" | 4 in Article 10 k1 + Article 48 k6 (Q5) | Article 10 k2 is correct for a firm |
| "16/20 supports Q6" | nothing yet | Sample chosen by the assistant |
| "27/27 runs without runner" as a finding | H2 | A process fault, not a research result |
| "Other tools answer with false certainty" | Đ4 (the team's own old engine) | No other tool was surveyed |
| "56 / 10 / 34 kept / edited / rejected" | §1 above | Cannot be recounted |
| "43/43 tests" | 115 unit + 175 DB cases (`b-tests.md`) | Outdated |
