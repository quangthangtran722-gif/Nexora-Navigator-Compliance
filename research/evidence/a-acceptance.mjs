// Chỉ ĐỌC MIS. S9 tính trong bộ nhớ bằng hàm của tag dong-bang-15-12 (worktree). Không ghi DB.
// Chạy từ gốc repo: node <scratch>/acceptance_mis.mjs <thư mục worktree tag> <file json ra>
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const GOC = process.cwd();
const TAG = process.argv[2];
const RA = process.argv[3];
if (existsSync(RA)) throw new Error("file ra đã có — không ghi đè");
const require = createRequire(`${GOC}/package.json`);
const { createClient } = require("@supabase/supabase-js");
const env = Object.fromEntries(readFileSync(`${GOC}/.env.mis.local`, "utf8").split(/\r?\n/)
  .map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim().replace(/^"|"$/g, "")]));
if (!env.MIS_SUPABASE_URL?.includes("sttopelrdxvyszfvvcrn")) throw new Error("không phải MIS — dừng");
const db = createClient(env.MIS_SUPABASE_URL, env.MIS_SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const q = async (p) => { const { data, error } = await p; if (error) throw new Error(error.message); return data; };
const dem = async (p) => { const { count, error } = await p; if (error) throw new Error(error.message); return count; };
const rq = (p) => import(pathToFileURL(`${TAG}/${p}`).href);

const { quetKhachHang, dungThuVien, LOAI_KET_LUAN, thuocTinhRuleEngine } = await rq("lib/pipeline/ruleEngine.ts");
const { MA_NGAY_THEO_TRUONG } = await rq("lib/tuDienHoSo.ts");
const { HO_SO } = await rq("tests/fixtures/baDoanhNghiep.ts");

const KHACH = "0c883f8b-a228-48a7-bba8-87a4e9249964";
const NGAY = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);

// ---- thư viện: đúng cách nạp của filterDomain / dong-bang.mjs doiChieu
const hv = (await q(db.from("entities")
  .select("id, loai_entity, ten_entity, dieu_khoan, so_dieu, noi_dung_goc, domain, primary_departments, ngay_co_hieu_luc, ngay_het_hieu_luc, pham_vi, chunk:chunk_id!inner (van_ban:van_ban_id!inner (so_hieu, ngay_hieu_luc, trang_thai))")
  .in("loai_entity", [...LOAI_KET_LUAN]).eq("trang_thai_duyet", "da_duyet"))).filter((h) => h.chunk.van_ban.trang_thai === "active");
const rows = await q(db.from("canh_dieu_kien_nghia_vu")
  .select("hanh_vi_id, entity_id, loai_canh, entity_trang_thai_duyet, canh_trang_thai_duyet, chi_mot_phan, entity_loai").in("hanh_vi_id", hv.map((h) => h.id)));
const daDoc = await q(db.from("entities")
  .select("id, ten_entity, loai_entity, trang_thai_duyet, pham_vi, ma_dieu_kien, dieu_kien_may_doc, khong_hinh_thuc_hoa, van_ban_dan_chieu")
  .in("id", [...new Set(rows.map((r) => r.entity_id))]));
const boMa = Object.fromEntries((await q(db.from("bo_ma_dieu_kien").select("ma, nhom, ly_do_mac_dinh"))).map((r) => [r.ma, { nhom: r.nhom, ly_do_mac_dinh: r.ly_do_mac_dinh }]));
const tuDien = Object.fromEntries((await q(db.from("thuoc_tinh_ho_so").select("ma, kieu, lua_chon"))).map((r) => [r.ma, { kieu: r.kieu, lua_chon: r.lua_chon }]));
const { canh, entities } = dungThuVien(rows, daDoc);
const kh = await q(db.from("customers").select("id, nganh, quy_mo, domains, thuoc_tinh, thuoc_tinh_trong").eq("id", KHACH).single());
const ttBan2 = thuocTinhRuleEngine(kh);
const nghiaVu = hv.map((h) => ({ id: h.id, domain: h.domain, ngayHieuLuc: h.ngay_co_hieu_luc ?? h.chunk.van_ban.ngay_hieu_luc, ngayHetHieuLuc: h.ngay_het_hieu_luc, phamVi: h.pham_vi }));
const quet = (thuocTinh, domains = kh.domains) => quetKhachHang({ nghiaVu, canh, entities, thoiHan: new Map(), maNgayTheoTruong: MA_NGAY_THEO_TRUONG,
  customerDomains: domains, thuocTinh, ngayDanhGia: NGAY, boMa, tuDien });
const hvCua = new Map(hv.map((h) => [h.id, h]));
const ten = (id) => { const h = hvCua.get(id); return `${h.chunk.van_ban.so_hieu} ${h.dieu_khoan} — ${h.ten_entity} [${h.loai_entity}]`; };
const kl = (g) => `${{ ap_dung: "AD", sap_ap_dung: "SAD", khong_ap_dung: "KAD", chua_du_thong_tin: "CBS" }[g.trang_thai_ap_dung]}${g.ly_do.length ? ` (${g.ly_do.join(", ")})` : ""}${g.ly_do_khong_ap_dung ? ` [${g.ly_do_khong_ap_dung}]` : ""}${g.thuoc_tinh_thieu.length ? ` thiếu ${g.thuoc_tinh_thieu.join(", ")}` : ""}`;
const dk = (g) => g.dieu_kien.map((d) => ({ entity_id: d.entity_id.slice(0, 8), ten: d.ten_entity, ma: d.ma_dieu_kien, nhom: d.nhom, may_doc: d.dieu_kien_may_doc, gia_tri: d.gia_tri_ho_so ?? null, ket_qua: d.ket_qua, ly_do: d.ly_do }));
const nl = (g) => g.ngoai_le.map((x) => ({ entity_id: x.entity_id.slice(0, 8), la_muc: hvCua.has(x.entity_id) ? ten(x.entity_id) : null, loai: x.loai, chi_mot_phan: x.chi_mot_phan, ket_qua: x.ket_qua, ly_do: x.ly_do }));
const out = { ngay_danh_gia: NGAY, luc: new Date().toISOString(), so_muc_thu_vien: hv.length,
  dem_loai: Object.fromEntries(LOAI_KET_LUAN.map((l) => [l, hv.filter((h) => h.loai_entity === l).length])),
  ho_so_ban2: { domains: kh.domains, thuoc_tinh_rule_engine: ttBan2, thuoc_tinh_trong: kh.thuoc_tinh_trong } };

// ---- T1: chỉ khác doanh thu kỳ trước
const T = "khoang_doanh_thu_ky_truoc";
const r3 = quet({ ...ttBan2, [T]: "den_3_ty" }), r50 = quet({ ...ttBan2, [T]: "tren_3_den_50_ty" });
out.T1 = { truong: T, gia_tri_ban2: ttBan2[T] ?? null,
  khac: hv.filter((h) => kl(r3.get(h.id)) !== kl(r50.get(h.id))).map((h) => ({ id: h.id.slice(0, 8), muc: ten(h.id),
    den_3_ty: kl(r3.get(h.id)), tren_3_den_50_ty: kl(r50.get(h.id)), dieu_kien: dk(r50.get(h.id)), ngoai_le_khi_3_50: nl(r50.get(h.id)), ngoai_le_khi_3: nl(r3.get(h.id)) })),
  tong_ad: { den_3_ty: [...r3.values()].filter((g) => g.trang_thai_ap_dung === "ap_dung").length, tren_3_den_50_ty: [...r50.values()].filter((g) => g.trang_thai_ap_dung === "ap_dung").length } };

// ---- T2: để trống doanh thu
const tt2 = { ...ttBan2 }; delete tt2[T];
const r0 = quet(tt2);
const dungTruong = (g) => g.dieu_kien.some((d) => d.dieu_kien_may_doc?.thuoc_tinh === T) || g.thuoc_tinh_thieu.includes(T);
out.T2 = { muc_dung_truong: hv.filter((h) => dungTruong(r0.get(h.id)) || dungTruong(r50.get(h.id))).map((h) => ({ id: h.id.slice(0, 8), muc: ten(h.id), de_trong: kl(r0.get(h.id)), dieu_kien: dk(r0.get(h.id)) })) };

// ---- T3: nghĩa vụ chưa có điều kiện + chưa xác nhận phạm vi chung
const rb = quet(ttBan2);
const t3 = hv.filter((h) => rb.get(h.id).dieu_kien.length === 0 && h.pham_vi !== "chung");
const khongCanh = hv.filter((h) => !rows.some((r) => r.hanh_vi_id === h.id && (r.loai_canh === "dieu_kien" || r.loai_canh === "ap_dung_cho")));
out.T3 = { dem_pham_vi: Object.fromEntries(["chung", "co_dieu_kien", null].map((p) => [String(p), hv.filter((h) => h.pham_vi === p).length])),
  khong_canh_dieu_kien_chu_the: khongCanh.length,
  muc: t3.map((h) => ({ id: h.id.slice(0, 8), muc: ten(h.id), pham_vi: h.pham_vi, ket_luan_ban2: kl(rb.get(h.id)) })),
  so_ad: t3.filter((h) => ["ap_dung", "sap_ap_dung"].includes(rb.get(h.id).trang_thai_ap_dung)).length };
// tất định câm trên bản 2: AD/KAD (trừ ngoài lĩnh vực / hết hiệu lực) mà không có điều kiện đã xác nhận và phạm vi chưa xác nhận chung
const cam = (g, h) => ["ap_dung", "sap_ap_dung", "khong_ap_dung"].includes(g.trang_thai_ap_dung)
  && !["ngoai_linh_vuc", "het_hieu_luc"].includes(g.ly_do_khong_ap_dung ?? "")
  && h.pham_vi !== "chung" && !g.dieu_kien.some((d) => d.nhom === "chung" || (d.nhom === "may_doc" && d.ket_qua !== null))
  && !g.ngoai_le.some((x) => x.ket_qua === "thoa");
out.T3.tat_dinh_cam_ban2 = hv.filter((h) => cam(rb.get(h.id), h)).map((h) => ten(h.id));

// ---- T4: một dòng diagnostics của bản 2 (ưu tiên mức thuế CBS)
const dg = await q(db.from("diagnostics").select("id, entity_id, department_id, trang_thai_ap_dung, ly_do, thuoc_tinh_thieu, ngay_danh_gia, trang_thai_duyet, filter_run_id, noi_dung_diagnostic, created_at, updated_at").eq("customer_id", KHACH));
const chon = dg.find((d) => d.trang_thai_ap_dung === "chua_du_thong_tin" && hvCua.get(d.entity_id)?.loai_entity === "muc_thue") ?? dg.find((d) => d.trang_thai_ap_dung === "chua_du_thong_tin");
const h4 = hvCua.get(chon.entity_id);
const run4 = await q(db.from("pipeline_runs").select("id, pipeline_name, trang_thai, model, prompt_version, input, completed_at").eq("id", chon.filter_run_id).single());
const k4 = (run4 ? (await q(db.from("pipeline_runs").select("output").eq("id", chon.filter_run_id).single())).output?.ket_qua ?? [] : []).find((x) => (x.diagnostic_ids ?? []).includes(chon.id));
out.T4 = { so_dong_ban2: dg.length, dong: { ...chon, noi_dung_diagnostic: chon.noi_dung_diagnostic ? "(có)" : null },
  can_cu: { van_ban: h4.chunk.van_ban.so_hieu, so_dieu: h4.so_dieu, dieu_khoan: h4.dieu_khoan, ten_entity: h4.ten_entity, loai: h4.loai_entity, nguyen_van: h4.noi_dung_goc },
  luot_filter: { id: run4.id, pipeline_name: run4.pipeline_name, trang_thai: run4.trang_thai, model: run4.model, prompt_version: run4.prompt_version, ngay_danh_gia_input: run4.input?.ngay_danh_gia ?? null, completed_at: run4.completed_at },
  vet_trong_output: k4 ? Object.keys(k4) : null, vet_dieu_kien: k4?.dieu_kien ?? k4?.giai_trinh ?? null,
  tinh_lai_hom_nay: kl(rb.get(chon.entity_id)) };

// ---- T5: pipeline_runs filter_domain
const pr = (f) => dem(f(db.from("pipeline_runs").select("id", { count: "exact", head: true }).eq("pipeline_name", "filter_domain")));
out.T5 = { tong: await pr((x) => x), model_khac_null: await pr((x) => x.not("model", "is", null)), prompt_version_khac_null: await pr((x) => x.not("prompt_version", "is", null)),
  theo_trang_thai: Object.fromEntries(await Promise.all(["hoan_tat", "loi"].map(async (t) => [t, await pr((x) => x.eq("trang_thai", t))]))),
  so_khach: new Set((await q(db.from("pipeline_runs").select("customer_id").eq("pipeline_name", "filter_domain").limit(5000))).map((r) => r.customer_id)).size,
  luot_khac: Object.fromEntries(await Promise.all(["extract_entities", "generate_diagnostic"].map(async (p) => [p, {
    tong: await dem(db.from("pipeline_runs").select("id", { count: "exact", head: true }).eq("pipeline_name", p)),
    model_null: await dem(db.from("pipeline_runs").select("id", { count: "exact", head: true }).eq("pipeline_name", p).is("model", null)) }]))) };

// ---- D: 5 mức thuế × 4 hồ sơ
const muc = hv.filter((h) => h.loai_entity === "muc_thue");
const hoSo = [...HO_SO.map((h) => ({ id: `fixture ${h.id}`, thuocTinh: h.thuocTinh })), { id: "bản 2", thuocTinh: ttBan2 }];
const truongLa = [...new Set(HO_SO.flatMap((h) => Object.keys(h.thuocTinh)))].filter((k) => !tuDien[k]);
const bang = hoSo.map((p) => { const r = quet(p.thuocTinh); return { ho_so: p.id, ket: Object.fromEntries(muc.map((m) => [m.id.slice(0, 8), kl(r.get(m.id))])),
  ad: muc.filter((m) => r.get(m.id).trang_thai_ap_dung === "ap_dung").map((m) => m.id.slice(0, 8)).sort().join(","),
  cam: muc.filter((m) => cam(r.get(m.id), m)).map((m) => m.id.slice(0, 8)) }; });
const o = bang.flatMap((b) => Object.values(b.ket));
out.D = { domains_dung: kh.domains, muc: muc.map((m) => ({ id: m.id.slice(0, 8), muc: ten(m.id), pham_vi: m.pham_vi })), truong_fixture_khong_co_trong_tu_dien: truongLa,
  bang, delta: new Set(bang.map((b) => b.ad)).size, tap_ad: bang.map((b) => [b.ho_so, b.ad || "(rỗng)"]),
  cbs: o.filter((x) => x.startsWith("CBS")).length, tong_o: o.length,
  cbs_theo_ly_do: o.filter((x) => x.startsWith("CBS")).reduce((a, x) => { const k = x.match(/\(([^)]*)\)/)?.[1] ?? "?"; a[k] = (a[k] ?? 0) + 1; return a; }, {}),
  muc_cam: new Set(bang.flatMap((b) => b.cam)).size };

// ---- E1: kiểm câu 6.6
const ent = await q(db.from("entities").select("id, trang_thai_duyet, loai_entity, chunk:chunk_id (van_ban:van_ban_id (so_hieu))").limit(5000));
const ap = await q(db.from("approvals").select("*").limit(10000));
const apCot = ap.length ? Object.keys(ap[0]) : [];
const apTheoEnt = new Map();
for (const a of ap) if (a.entity_id) apTheoEnt.set(a.entity_id, [...(apTheoEnt.get(a.entity_id) ?? []), a].sort((x, y) => x.created_at.localeCompare(y.created_at)));
const daXuLyKhongVet = ent.filter((e) => e.trang_thai_duyet !== "cho_duyet" && !apTheoEnt.has(e.id));
const tuChoiCoDaDuyet = ent.filter((e) => e.trang_thai_duyet === "tu_choi" && (apTheoEnt.get(e.id) ?? []).some((a) => a.quyet_dinh === "da_duyet"));
const lechCuoi = ent.filter((e) => apTheoEnt.has(e.id) && apTheoEnt.get(e.id).at(-1).quyet_dinh !== e.trang_thai_duyet);
const rel = await q(db.from("entity_relationships").select("id, trang_thai_duyet").limit(5000));
const apRel = new Set(ap.filter((a) => a.relationship_id).map((a) => a.relationship_id));
const vb = await q(db.from("van_ban").select("so_hieu, trang_thai, updated_at, created_at"));
out.E1 = { approvals_tong: ap.length, approvals_cot: apCot, approvals_co_cot_van_ban: apCot.some((c) => /van_ban/.test(c)),
  approvals_theo_doi_tuong: { entity: ap.filter((a) => a.entity_id).length, diagnostic: ap.filter((a) => a.diagnostic_id).length, relationship: ap.filter((a) => a.relationship_id).length },
  approvals_khong_nguoi_duyet: ap.filter((a) => !a.nguoi_duyet_id).length,
  entity_tong: ent.length, entity_theo_trang_thai: ent.reduce((a, e) => ((a[e.trang_thai_duyet] = (a[e.trang_thai_duyet] ?? 0) + 1), a), {}),
  entity_da_xu_ly_khong_co_approvals: daXuLyKhongVet.length,
  entity_tu_choi_co_ban_ghi_da_duyet: tuChoiCoDaDuyet.map((e) => ({ id: e.id.slice(0, 8), van_ban: e.chunk?.van_ban?.so_hieu, ban_ghi: apTheoEnt.get(e.id).map((a) => a.quyet_dinh) })),
  entity_quyet_dinh_cuoi_khac_trang_thai: lechCuoi.length,
  canh_theo_trang_thai: rel.reduce((a, r) => ((a[r.trang_thai_duyet] = (a[r.trang_thai_duyet] ?? 0) + 1), a), {}),
  canh_da_xu_ly_co_approvals_rieng: rel.filter((r) => r.trang_thai_duyet !== "cho_duyet" && apRel.has(r.id)).length,
  van_ban: vb };

writeFileSync(RA, JSON.stringify(out, null, 1) + "\n");
console.log("→", RA);
