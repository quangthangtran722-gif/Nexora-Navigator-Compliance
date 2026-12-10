// Evidence item b (KE_HOACH_9-14_12 §2): fate of every LLM proposal in MIS — kept / edited / rejected / pending.
// READ-ONLY on MIS (psql via MIS_DB_URL in .env.mis.local; prints no secrets). Writes research/evidence/b-llm-proposals.{json,md}.
//
//   node scripts/research/evidence-b.mjs
//
// Population: entities with pipeline_run_id IS NOT NULL (LLM proposals). Rows added by hand under migration 012
// (pipeline_run_id NULL) are counted separately and are NOT proposals.
// "Edited" = the reviewer changed ten_entity / mo_ta / loai_entity against the original LLM output stored in
// pipeline_runs.output (same rule as phanLoai in do-duyet-lib.mjs: y_nguyen = unchanged; sua_nho / doi_nghia / can_nguoi = changed).
// Classification work the reviewer must always add (pham_vi, ma_dieu_kien, dieu_kien_may_doc …) is NOT an edit of the proposal.
// Proposals dropped by the grounding check before reaching the DB are counted from pipeline_runs.output.rejected (muc = entity).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { truyVanMis, phanLoai } from "./do-duyet-lib.mjs";

const rows = truyVanMis(`select coalesce(json_agg(json_build_object(
    'id', e.id, 'so_hieu', v.so_hieu, 'so_dieu', e.so_dieu, 'trang_thai', e.trang_thai_duyet,
    'llm', e.pipeline_run_id is not null,
    'hien', json_build_object('ten_entity', e.ten_entity, 'mo_ta', e.mo_ta, 'loai_entity', e.loai_entity),
    'goc', (select x.value from jsonb_array_elements(r.output->'entities') x where x.value->>'ma_tam' = e.ma_tam limit 1)
  )), '[]')
  from entities e join van_ban_chunks c on c.id = e.chunk_id join van_ban v on v.id = c.van_ban_id
  left join pipeline_runs r on r.id = e.pipeline_run_id`);

const runs = truyVanMis(`select coalesce(json_agg(json_build_object('so_hieu', v.so_hieu, 'trang_thai', r.trang_thai,
    'giu', jsonb_array_length(coalesce(r.output->'entities', '[]')),
    'loai_entity', (select count(*) from jsonb_array_elements(coalesce(r.output->'rejected', '[]')) x where x.value->>'muc' = 'entity'),
    'loai_dieu', (select count(*) from jsonb_array_elements(coalesce(r.output->'rejected', '[]')) x where x.value->>'muc' = 'dieu'))), '[]')
  from pipeline_runs r join van_ban_chunks c on c.id = r.chunk_id join van_ban v on v.id = c.van_ban_id
  where r.pipeline_name = 'extract_entities'`);

const rels = truyVanMis(`select coalesce(json_agg(json_build_object('llm', pipeline_run_id is not null, 'trang_thai', trang_thai_duyet,
    'sua', nguoi_sua_cuoi_id is not null)), '[]') from entity_relationships`);

const vbs = [...new Set(rows.map((r) => r.so_hieu))].sort();
const bang = {};
let khongGoc = 0;
for (const vb of [...vbs, "ALL"]) {
  const rs = rows.filter((r) => r.llm && (vb === "ALL" || r.so_hieu === vb));
  const o = { proposals: rs.length, approved_unchanged: 0, approved_edited: 0, rejected: 0, rejected_after_edit: 0, pending: 0,
    edit_classes: {}, manual_012: rows.filter((r) => !r.llm && (vb === "ALL" || r.so_hieu === vb)).length };
  for (const r of rs) {
    if (!r.goc) { if (vb === "ALL") khongGoc++; continue; }
    const lop = phanLoai(r.goc, r.hien).lop;
    if (r.trang_thai === "cho_duyet") o.pending++;
    else if (r.trang_thai === "tu_choi") { o.rejected++; if (lop !== "y_nguyen") o.rejected_after_edit++; }
    else if (lop === "y_nguyen") o.approved_unchanged++;
    else { o.approved_edited++; o.edit_classes[lop] = (o.edit_classes[lop] ?? 0) + 1; }
  }
  const xl = o.approved_unchanged + o.approved_edited + o.rejected;
  o.decided = xl;
  o.pct_of_decided = xl ? { kept: +(100 * o.approved_unchanged / xl).toFixed(1), edited: +(100 * o.approved_edited / xl).toFixed(1),
    rejected: +(100 * o.rejected / xl).toFixed(1) } : null;
  const rr = runs.filter((r) => vb === "ALL" || r.so_hieu === vb);
  o.grounding = { extract_runs: rr.length, runs_failed: rr.filter((r) => r.trang_thai === "loi").length,
    entities_passed: rr.reduce((s, r) => s + r.giu, 0), entities_dropped: rr.reduce((s, r) => s + Number(r.loai_entity), 0),
    articles_dropped: rr.reduce((s, r) => s + Number(r.loai_dieu), 0) };
  bang[vb] = o;
}
const canh = {
  llm: { total: rels.filter((r) => r.llm).length, approved: rels.filter((r) => r.llm && r.trang_thai === "da_duyet").length,
    rejected: rels.filter((r) => r.llm && r.trang_thai === "tu_choi").length, pending: rels.filter((r) => r.llm && r.trang_thai === "cho_duyet").length,
    edited: rels.filter((r) => r.llm && r.sua).length },
  human: { total: rels.filter((r) => !r.llm).length, approved: rels.filter((r) => !r.llm && r.trang_thai === "da_duyet").length,
    pending: rels.filter((r) => !r.llm && r.trang_thai === "cho_duyet").length },
};

// Same 70 Law 108 items reviewed on the OLD screen (prod, 20/10/2026), already computed by so-sanh-de-xuat.mjs --nguon truoc.
const cu = JSON.parse(readFileSync("research/sau/so-sanh-de-xuat-truoc.json", "utf8")).tong;
const cuXl = cu.y_nguyen + cu.sua_nho + cu.doi_nghia + cu.chua_gan_nhan + cu.tu_choi;
const cuPct = (n) => +(100 * n / cuXl).toFixed(1);

const ngay = new Date().toISOString();
mkdirSync("research/evidence", { recursive: true });
writeFileSync("research/evidence/b-llm-proposals.json", JSON.stringify({ captured_at: ngay, by_document: bang, edges: canh, proposals_without_original: khongGoc, old_screen_same_70: cu }, null, 1));

const dong = (vb, o) => `| ${vb} | ${o.proposals} | ${o.approved_unchanged} | ${o.approved_edited} | ${o.rejected} | ${o.pending} | ${o.pct_of_decided ? `${o.pct_of_decided.kept} / ${o.pct_of_decided.edited} / ${o.pct_of_decided.rejected}` : "–"} |`;
const md = `# b. LLM proposals: kept / edited / rejected (MIS, captured ${ngay.slice(0, 16)}Z)

Generated by \`node scripts/research/evidence-b.mjs\` (read-only). Raw: \`research/evidence/b-llm-proposals.json\`.

## Entities proposed by the LLM (pipeline_run_id not null)

| Document | Proposals in DB | Approved unchanged | Approved edited | Rejected | Pending | % of decided: kept / edited / rejected |
|---|---|---|---|---|---|---|
${vbs.map((v) => dong(v, bang[v])).join("\n")}
| **All** | ${bang.ALL.proposals} | ${bang.ALL.approved_unchanged} | ${bang.ALL.approved_edited} | ${bang.ALL.rejected} | ${bang.ALL.pending} | ${bang.ALL.pct_of_decided ? `${bang.ALL.pct_of_decided.kept} / ${bang.ALL.pct_of_decided.edited} / ${bang.ALL.pct_of_decided.rejected}` : "–"} |

- Edit classes among approved-edited (rule \`phanLoai\`): ${JSON.stringify(bang.ALL.edit_classes)}. Rejected after an edit: ${bang.ALL.rejected_after_edit}.
- Proposals whose original could not be found in \`pipeline_runs.output\`: ${khongGoc} (excluded above).
- Conditions added by hand under migration 012 (not proposals, excluded): ${bang.ALL.manual_012}.

## Reading "edited"

Neither review screen has a control to rewrite ten_entity / mo_ta / loai_entity (\`research/bao-cao/KHUNG_TRUOC_SAU.md\` §1). On the new
screen every \`updateEntity\` call (\`components/nexora/draft-review.tsx\`, \`phan-loai-dieu-kien.tsx\`, \`entity-library.tsx\`) sends only
classification fields. The database still allows a signed-in curator to update these columns directly (column grants in migration 002).
So "edited" counts changes made by any route, mostly outside the screen. The 9 edits of the old round were made outside the review
screen and left no trace (finding Đ7, \`research/phat-hien/CAN_THIEP_KHONG_VET.md\` §2). "0 edited" on MIS means no such change
happened. It does not measure proposal quality.

## Same 70 Law 108 proposals on the old review screen (pre-intervention, prod snapshot of 20/10/2026)

Source: \`research/sau/so-sanh-de-xuat-truoc.json\` (produced by \`node scripts/research/so-sanh-de-xuat.mjs --nguon truoc\`).

| Kept | Edited (minor) | Edited (meaning changed) | Rejected | Total | % kept / edited / rejected |
|---|---|---|---|---|---|
| ${cu.y_nguyen} | ${cu.sua_nho} | ${cu.doi_nghia} | ${cu.tu_choi} | ${cuXl} | ${cuPct(cu.y_nguyen)} / ${cuPct(cu.sua_nho + cu.doi_nghia)} / ${cuPct(cu.tu_choi)} |

## Dropped by code before review (grounding check, \`lib/pipeline/grounding.ts\`)

| Document | Extract runs | Runs failed | Entities passed to DB | Entities dropped | Articles dropped |
|---|---|---|---|---|---|
${[...vbs, "ALL"].map((v) => { const g = bang[v].grounding; return `| ${v === "ALL" ? "**All**" : v} | ${g.extract_runs} | ${g.runs_failed} | ${g.entities_passed} | ${g.entities_dropped} | ${g.articles_dropped} |`; }).join("\n")}

## Edges

| Origin | Total | Approved | Rejected | Pending | Edited by a reviewer |
|---|---|---|---|---|---|
| LLM | ${canh.llm.total} | ${canh.llm.approved} | ${canh.llm.rejected} | ${canh.llm.pending} | ${canh.llm.edited} |
| Human (migration 008) | ${canh.human.total} | ${canh.human.approved} | – | ${canh.human.pending} | – |

## Definitions

- Kept = approved and ten_entity / mo_ta / loai_entity equal to the LLM output after whitespace / case / trailing-punctuation normalisation.
- Edited = approved with at least one of those three fields changed. Reviewer classification (pham_vi, ma_dieu_kien,
  dieu_kien_may_doc, khong_hinh_thuc_hoa, van_ban_dan_chieu, truong_ngoai_tu_dien) is required work, not an edit.
- Percentages use decided proposals only (approved + rejected); pending items are shown but excluded.
- The figure 56 / 10 / 34 in the earlier draft came from 86 cards of the pre-intervention system; that table (\`cards\`) was dropped by
  migration 002 and cannot be recounted (\`research/baseline/SUMMARY.md\` line 159). The numbers above are a new count on a different population.
`;
writeFileSync("research/evidence/b-llm-proposals.md", md);
console.log(md);
