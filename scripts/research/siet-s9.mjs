// Bước 2 (KE_HOACH_9-14_12 §1): chụp kết luận S9 TRƯỚC / SAU khi siết điều kiện "rỗng nghĩa" (nhận mọi lựa chọn của từ điển).
// CHỈ ĐỌC MIS (REST, khóa service, không in giá trị env), tính trong bộ nhớ bằng đúng ruleEngine.ts, KHÔNG ghi gì lên DB.
// Giả định duy nhất: coi như 108 và 113 đã `active` (hiện cả hai còn draft) — mọi mục kết luận đã duyệt của hai văn bản được quét.
//
//   node scripts/research/siet-s9.mjs --nhan truoc   → research/s9-siet/truoc.json   (chạy với engine TRƯỚC khi siết)
//   node scripts/research/siet-s9.mjs --nhan sau     → research/s9-siet/sau.json     (chạy với engine SAU khi siết)
//   node scripts/research/siet-s9.mjs --so-sanh      → in bảng trước / sau (markdown) từ hai file trên
//
// Cần `.env.mis.local` (MIS_SUPABASE_URL, MIS_SUPABASE_SERVICE_ROLE_KEY) ở gốc repo.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const GOC = process.cwd();
const RA = `${GOC}/research/s9-siet`;
const arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1] ?? true; };

// Hồ sơ mẫu. H1/H2 chỉ khác doanh thu; H3 để trống mọi trường (mọi câu "Không chắc").
const HO_SO = {
  H1_dn_2ty: { loai_hinh_kinh_doanh: "doanh_nghiep", khoang_doanh_thu_ky_truoc: "den_3_ty", phuong_phap_tinh_thue_tndn: "ke_khai", ky_tinh_thue_tndn: "nam_duong_lich" },
  H2_dn_80ty: { loai_hinh_kinh_doanh: "doanh_nghiep", khoang_doanh_thu_ky_truoc: "tren_50_ty", phuong_phap_tinh_thue_tndn: "ke_khai", ky_tinh_thue_tndn: "nam_duong_lich" },
  H3_trong: {},
};
const NGAY = "2026-12-09";

if (arg("--so-sanh")) soSanh();
else await chup(arg("--nhan"));

async function chup(nhan) {
  if (nhan !== "truoc" && nhan !== "sau") throw new Error("--nhan truoc | sau");
  const require = createRequire(`${GOC}/package.json`);
  const { createClient } = require("@supabase/supabase-js");
  const { quetKhachHang, dungThuVien, LOAI_KET_LUAN } = await import(pathToFileURL(`${GOC}/lib/pipeline/ruleEngine.ts`).href);
  const env = Object.fromEntries(readFileSync(`${GOC}/.env.mis.local`, "utf8").split(/\r?\n/)
    .map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim().replace(/^"|"$/g, "")]));
  if (!env.MIS_SUPABASE_URL?.includes("sttopelrdxvyszfvvcrn")) throw new Error("không phải MIS");
  const db = createClient(env.MIS_SUPABASE_URL, env.MIS_SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
  const q = async (p) => { const { data, error } = await p; if (error) throw new Error(error.message); return data; };

  const hv = await q(db.from("entities")
    .select("id, loai_entity, ten_entity, dieu_khoan, domain, ngay_co_hieu_luc, ngay_het_hieu_luc, pham_vi, chunk:chunk_id!inner (van_ban:van_ban_id!inner (so_hieu, ngay_hieu_luc, trang_thai))")
    .in("loai_entity", [...LOAI_KET_LUAN]).eq("trang_thai_duyet", "da_duyet"));
  const rows = await q(db.from("canh_dieu_kien_nghia_vu")
    .select("hanh_vi_id, entity_id, loai_canh, entity_trang_thai_duyet, canh_trang_thai_duyet, chi_mot_phan, entity_loai")
    .in("hanh_vi_id", hv.map((h) => h.id)));
  const daDoc = await q(db.from("entities")
    .select("id, ten_entity, loai_entity, trang_thai_duyet, pham_vi, ma_dieu_kien, dieu_kien_may_doc, khong_hinh_thuc_hoa, van_ban_dan_chieu")
    .in("id", [...new Set(rows.map((r) => r.entity_id))]));
  const boMa = Object.fromEntries((await q(db.from("bo_ma_dieu_kien").select("ma, nhom, ly_do_mac_dinh")))
    .map((r) => [r.ma, { nhom: r.nhom, ly_do_mac_dinh: r.ly_do_mac_dinh }]));
  const tuDien = Object.fromEntries((await q(db.from("thuoc_tinh_ho_so").select("ma, kieu, lua_chon")))
    .map((r) => [r.ma, { kieu: r.kieu, lua_chon: r.lua_chon }]));
  const { canh, entities } = dungThuVien(rows, daDoc);
  const domains = [...new Set(hv.map((h) => h.domain))];

  const ket = {};
  for (const [ma, thuocTinh] of Object.entries(HO_SO)) {
    const m = quetKhachHang({
      nghiaVu: hv.map((h) => ({ id: h.id, domain: h.domain, ngayHieuLuc: h.ngay_co_hieu_luc ?? h.chunk.van_ban.ngay_hieu_luc, ngayHetHieuLuc: h.ngay_het_hieu_luc, phamVi: h.pham_vi })),
      canh, entities, customerDomains: domains, thuocTinh, ngayDanhGia: NGAY, boMa, tuDien,
    });
    ket[ma] = Object.fromEntries([...m].map(([id, g]) => [id, { trang_thai: g.trang_thai_ap_dung, ly_do: g.ly_do, thieu: g.thuoc_tinh_thieu }]));
  }
  const muc = hv.map((h) => ({ id: h.id, so_hieu: h.chunk.van_ban.so_hieu, van_ban_trang_thai: h.chunk.van_ban.trang_thai, loai: h.loai_entity, dieu_khoan: h.dieu_khoan, ten: h.ten_entity, pham_vi: h.pham_vi }))
    .sort((a, b) => (a.so_hieu + a.dieu_khoan + a.ten).localeCompare(b.so_hieu + b.dieu_khoan + b.ten, "vi"));
  mkdirSync(RA, { recursive: true });
  writeFileSync(`${RA}/${nhan}.json`, JSON.stringify({ nhan, chay_luc: new Date().toISOString(), ngay_danh_gia: NGAY, gia_dinh: "108 và 113 coi như active", ho_so: HO_SO, muc, ket }, null, 1) + "\n");
  console.log(`${nhan}: ${muc.length} mục kết luận đã duyệt → research/s9-siet/${nhan}.json`);
}

function soSanh() {
  const [t, s] = ["truoc", "sau"].map((n) => JSON.parse(readFileSync(`${RA}/${n}.json`, "utf8")));
  const nhan = (k) => !k ? "—" : k.trang_thai === "chua_du_thong_tin" ? `CBS (${k.ly_do.join(", ")})` : { ap_dung: "AD", sap_ap_dung: "SAD", khong_ap_dung: "KAD" }[k.trang_thai];
  const hs = Object.keys(t.ho_so);
  console.log(`| Văn bản | Điều khoản | Mục | ${hs.map((h) => `${h} trước → sau`).join(" | ")} |`);
  console.log(`|---|---|---|${hs.map(() => "---").join("|")}|`);
  let doi = 0;
  for (const m of t.muc) {
    const cot = hs.map((h) => [nhan(t.ket[h][m.id]), nhan(s.ket[h]?.[m.id])]);
    const khac = cot.some(([a, b]) => a !== b);
    if (khac) doi++;
    console.log(`| ${m.so_hieu} | ${m.dieu_khoan} | ${khac ? "**" : ""}${m.ten}${khac ? "**" : ""} | ${cot.map(([a, b]) => a === b ? a : `**${a} → ${b}**`).join(" | ")} |`);
  }
  const dem = (f, h) => Object.values(f.ket[h]).reduce((c, k) => ({ ...c, [k.trang_thai]: (c[k.trang_thai] ?? 0) + 1 }), {});
  console.log(`\nMục đổi kết luận ở ít nhất một hồ sơ: ${doi}/${t.muc.length}`);
  for (const h of hs) console.log(`${h}: trước ${JSON.stringify(dem(t, h))} · sau ${JSON.stringify(dem(s, h))}`);
}
