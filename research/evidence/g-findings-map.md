# g. Findings → report sections (from `research/bao-cao/DANH_SACH_PHAT_HIEN.md`, state 10/12/2026)

English technical extract of the official findings list. Not report prose. Figures: see `research/evidence/f-numbers.md`.
**Đ** = measured (count or test, re-runnable). **Q** = observed (trace, no sample). **H** = limitation (not counted as a finding).

Report section: filled only where fixed. Fixed so far: **7.4 = limitations + future development** (owner, 9/12: Q15 → 7.4), so all H items go
there. **Table 5.3 = test cases T1–T6** (evidence item a, after freeze). Sections for the other Đ / Q rows are left as "–" until the
group gives the titles of 5.x and 6.6.

## 1. Measured (Đ)

| ID | Finding | Key figure | Wording constraints (from the source files) | Report section |
|---|---|---|---|---|
| Đ1 | Two review rounds of the same 70 LLM proposals did not produce the same library | 21/70 flipped; κ = 0.40 (95% 0.20–0.61) | Descriptive only; rounds differ in reviewer, screen and written rejection rules; no causal claim | – |
| Đ2 | New review screen: slower; no proposal text changed; the 60 s prediction was wrong | median 8.6 → 19.8 s (p < 0.001); text changed 9/45 → 0/34 (Fisher p = 0.009) | Criteria fixed before the data. Neither screen has a text-edit control (KHUNG §1) | – |
| Đ3 | Machine-readable conditions **written by the reviewer** are legally correct but distinguish no profile | 5/5 C1–C3 true for every option; 0/10 subjects distinguish profiles | "Written by the reviewer", not "proposed by the machine": the LLM does not generate machine conditions | – |
| Đ4 | Pre-intervention engine concluded with no confirmed condition | 18/25 (72.0%); Law 108 18/18, Circular 77 0/7 | About conclusions without basis, **not** wrong conclusions. Tied to the document. Do not write "always". The new engine had the same class of fault (Q4, Q5) | – |
| Đ5 | LLM edges show a "basis" that reads like a quote but is not in the law text | 21/44 edges; 9/23 approved edges point to a later-rejected entity | One-off query 17/11, no committed script | – |
| Đ6 | A hand-typed convention drifted; a DB-enforced constraint held | reason code wrong / missing 4/35; prefix form 0/36 | The reading rule by sentence opening was added **after** seeing the data | – |
| Đ7 | Article 8: round 1 rewrote prohibition names outside the review screen, with no trace | 7/13 → 0/13 | Descriptive (`DOI_XUNG_DIEU_8.md`) | – |
| Đ8 | Manual permission patch missed cases; an automated scan caught them | anon-callable functions 12 → 11 → 0; still 0 on 10/12 | The 0 covers functions only; full scan 10/12: 9/9 rows match, platform row = 3 cannot be fixed | – |
| Đ9 | Routing filter `phan-luong-v1`: no item wrongly sent to the mechanical lane | 0 wrong to A; agreement 56/70 (80.0%); missed 14/34 | Always "in sample"; the answer key is one reviewer's decisions. Out of sample: A 1, B 56, too few | – |

## 2. Observed (Q)

| ID | Finding | Trace | Wording constraints | Report section |
|---|---|---|---|---|
| Q1 | Audit log says "approved", data says "rejected" | 2 entities (Đ8 k1, Đ10 k5) | Log is wrong, not just incomplete | – |
| Q2 | Excess DB privileges after the first patch round | 4 places: 3 fixed, 1 platform-bound (`supabase_admin`) | "4 places of excess privilege", not "4 vulnerabilities" | – |
| Q3 | Tool label suggests a strong distinction the machine cannot use (Article 4 k14a) | verbatim text; slice filter: C5 | – | – |
| Q4 | "Conditional" read as "every firm" in S9; tests missed it, drafting the guide caught it | fixed, commit `a48fbe9`, with test | – | – |
| Q5 | Conditions true for every option produced "applies" | Article 10 k1 ×4, Article 48 k6; **fixed 9/12** (`BANG_TRUOC_SAU.md`: H1/H2 applies 15 → 10) | False positives "by reading the verbatim text". Article 48 k6 needs the 11/12 session (migration 012) | – |
| Q6 | A faithfully built library mostly answers "needs information" | 3 cases: Article 18 k4, Article 18 k1, Article 10 k1 | **No supporting figure yet**; do not use 16/20 (sample chosen by the assistant). Do not write "the law cannot decide" (0 such cases) | – |
| Q7 | The local PostgreSQL cluster caught two real errors before migration 010 | 23/11, two log lines | Repo holds only the fixed version | – |
| Q8 | The team's design document taught a wrong example (Article 18 k1 as C2) | HE_THONG log #30 | – | – |
| Q9 | The official consolidated text contradicts itself on a date | 01/10/2026 vs 01/10/2025, checked on the Official Gazette PDF | – | – |
| Q10 | 2-billion vs 80-billion gate: prediction wrong | obligations differing: 0 | **Simulated**; replace after freeze (step 4) | – |
| Q11 | "Excludes the income part" read as "excludes the firm" | one person, one clause, while summarising | – | – |
| Q12 | Findings changed the team's own way of working | done: permission scan after each migration; reason list enforced by DB. Planned: remove a wrong LLM edge by edit-then-reject | Counter-example must be stated with it: 2/12, 10 extract runs without runner id (H2). Edge item: screen built 9/12 (`8d966ba`); write as done only after the 11/12 session | – |
| Q13 | Lead-in sentence lost when a clause has a lead-in then a list ("Header Loss") | 3/7 units (Article 4 k11 c, Article 11 k2, Article 18 k3); one case flips polarity | Name "Header Loss" given by the accountant, 7/12. Not merged with Article 8 | – |
| Q14 | `mien_giam` items pass review in one click, without classification | Article 4 k11 c, Article 18 k3 a–d; code `phan-loai-dieu-kien.tsx`, 011 | – | – |
| Q15 | Rights ("may carry losses forward") stored under the obligation label | Article 7 k3, Article 16 k2 approved as `hanh_vi` | Not fixed before 23/12 (owner, 9/12); fix described as future work (classification column + traced RPC, 4–6 h) | **7.4** |
| Q16 | Twice the actor's trace was lost, inside a study about audit trails | 27/27 extract runs without `nguoi_chay_id`; 7/12: 31 entity + 20 edge decisions by an outside accountant under the owner's account | State plainly (owner, 8/12) | – |
| Q17 | A prohibition is shown as "Applies: <prohibited act>" | Law 108 Article 8: 8/8 approved items, "applies" for every profile | Same cause as Q13, different consequence (polarity on display). Do not write "LLM error". Display fix assigned to Ngọc, before freeze | – |

## 3. Limitations (H): all → 7.4

| ID | Limitation | Report section |
|---|---|---|
| H1 | Reviewers have no legal training; no outside expert (partly changed by H8) | 7.4 |
| H2 | 27/27 extract runs on MIS have no `nguoi_chay_id` | 7.4 |
| H3 | Wrong-lane actions (E3) not measurable: both reviewers hold the expert role (`vai_duyet` 0 rows on 10/12) | 7.4 |
| H4 | Accountant review of 20 conclusions (E2) may not take place | 7.4 |
| H5 | Locked errors not patched (KHUNG §10.2e), incl. the 20% rate item | 7.4 |
| H6 | One sample profile; one slice of one law and 9 articles of another | 7.4 |
| H7 | 7/12: 51 decisions recorded under the owner's account; the DB shows only that account | 7.4 |
| H8 | An outside accountant (described by the owner as having legal practice) reviewed the library on 7/12. Not E2; not to be called a "legal expert" | 7.4 |
| H9 | Three items believed decided on 7/12 have no DB row; cannot tell "not clicked" from "clicked but not saved" (Free-plan logs kept 1 day) | 7.4 |
| (four-eyes) | The approver ≠ creator rule holds per account, not per person (`e-security.md` §4) | 7.4 |

## 4. Removed or corrected: do not write these

| Candidate | Use instead | Why |
|---|---|---|
| "Machine-proposed conditions are vacuous" | Đ3, "written by the reviewer" | The LLM does not produce machine conditions |
| "4 security vulnerabilities" | Q2, "4 places of excess privilege" | One place is already blocked by RLS |
| "5 false positives Article 10 k1/k2" | 4 in Article 10 k1 + Article 48 k6 (Q5) | Article 10 k2 is correct for a firm |
| "16/20 supports Q6" | nothing yet | Sample chosen by the assistant |
| "27/27 runs without runner" as a finding | H2 | A process fault, not a research result |
| "Other tools answer with false certainty" | Đ4 (the team's own old engine) | No other tool was surveyed |
| "56 / 10 / 34 kept / edited / rejected" | `b-llm-proposals.md` | The old figure cannot be recounted (table dropped by migration 002) |
| "43/43 tests" | 115 unit + 175 DB cases (`b-tests.md`) | Outdated |
