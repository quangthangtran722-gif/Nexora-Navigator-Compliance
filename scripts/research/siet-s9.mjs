// Bước 2 (KE_HOACH_9-14_12 §1): chụp kết luận S9 TRƯỚC / SAU khi siết điều kiện "rỗng nghĩa" (nhận mọi lựa chọn của từ điển).
// CHỈ ĐỌC MIS (REST, khóa service, không in giá trị env), tính trong bộ nhớ bằng đúng ruleEngine.ts, KHÔNG ghi gì lên DB.
// Giả định duy nhất: coi như 108 và 113 đã `active` (hiện cả hai còn draft) — mọi mục kết luận đã duyệt của hai văn bản được quét.
//
//   node scripts/research/siet-s9.mjs --nhan truoc   → research/s9-siet/truoc.json   (chạy với engine TRƯỚC khi siết)
//   node scripts/research/siet-s9.mjs --nhan sau     → research/s9-siet/sau.json     (chạy với engine SAU khi siết)
//   node scripts/research/siet-s9.mjs --so-sanh      → in bảng trước / sau (markdown) từ hai file trên
//
// Phiên bước 3 (11/12, PHIEN_BUOC_3.md mục D) — chụp với nhãn và thư mục riêng, KHÔNG đè truoc / sau ở trên:
//   node scripts/research/siet-s9.mjs --nhan buoc3-truoc --ra research/s9-buoc3   → TRƯỚC khi chủ repo bấm thao tác 1a
//   node scripts/research/siet-s9.mjs --nhan buoc3-giua  --ra research/s9-buoc3   → (tùy) sau bước 1, trước khi HA duyệt
//   node scripts/research/siet-s9.mjs --nhan buoc3-sau   --ra research/s9-buoc3   → sau bước 3
//   node scripts/research/siet-s9.mjs --so-sanh buoc3-truoc buoc3-sau --ra research/s9-buoc3 --chi buoc3
// Phiên mở rộng 14/12: --nhan mo-rong-truoc / mo-rong-sau --ra research/s9-mo-rong; --so-sanh mo-rong-truoc mo-rong-sau --ra research/s9-mo-rong --chi mo_rong
// Mỗi mục lưu kèm các cạnh nối vào (tên đầu kia, loại cạnh, trạng thái cạnh / đầu kia, mã) và kết quả từng điều kiện / ngoại lệ,
// để bảng trước / sau cho thấy VÌ SAO kết luận đổi. Ngày đánh giá giữ 2026-12-09 cho mọi lần chụp: chỉ thư viện thay đổi.
//
// Cần `.env.mis.local` (MIS_SUPABASE_URL, MIS_SUPABASE_SERVICE_ROLE_KEY) ở gốc repo.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const GOC = process.cwd();
const arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1] ?? true; };
const RA = `${GOC}/${arg("--ra") ?? "research/s9-siet"}`;
if (!/^research\/[a-z0-9-]+$/.test(arg("--ra") ?? "research/s9-siet")) throw new Error("--ra phải dạng research/<tên>");

// Hồ sơ mẫu. H1/H2 chỉ khác doanh thu; H3 để trống mọi trường (mọi câu "Không chắc").
const HO_SO = {
  H1_dn_2ty: { loai_hinh_kinh_doanh: "doanh_nghiep", khoang_doanh_thu_ky_truoc: "den_3_ty", phuong_phap_tinh_thue_tndn: "ke_khai", ky_tinh_thue_tndn: "nam_duong_lich" },
  H2_dn_80ty: { loai_hinh_kinh_doanh: "doanh_nghiep", khoang_doanh_thu_ky_truoc: "tren_50_ty", phuong_phap_tinh_thue_tndn: "ke_khai", ky_tinh_thue_tndn: "nam_duong_lich" },
  H3_trong: {},
  // H4 (thêm 10/12): doanh thu > 3–50 tỷ — hồ sơ duy nhất mà điều kiện gốc của mức 17% thỏa, nên chỉ ở đây ngoại lệ Đ18 k4 được xét
  // (S9 bước 6: ngoại lệ chỉ xét khi điều kiện gốc thỏa). Chỉ có trong bộ nhớ, không ghi DB. Không có trong truoc / sau 9/12.
  H4_dn_20ty: { loai_hinh_kinh_doanh: "doanh_nghiep", khoang_doanh_thu_ky_truoc: "tren_3_den_50_ty", phuong_phap_tinh_thue_tndn: "ke_khai", ky_tinh_thue_tndn: "nam_duong_lich" },
};
// Mục theo dõi của phiên bước 3: mức 15% (113 Đ10 k2), 17% (113 Đ10 k3), Nộp dần tiền thuế nợ (108 Đ48 k6)
const CHI = { buoc3: (m) => (m.so_hieu === "113/VBHN-VPQH" && /^Điều 10, khoản [23]$/.test(m.dieu_khoan)) || (m.so_hieu === "108/2025/QH15" && m.dieu_khoan === "Điều 48, khoản 6"),
  // Phiên mở rộng 14/12 (PHIEN_MO_RONG_14_12.md): hai mục của 113 Đ5 k1 (chỉ "Thông báo… trước khi thực hiện" được nối điều kiện mới)
  mo_rong: (m) => m.so_hieu === "113/VBHN-VPQH" && m.dieu_khoan === "Điều 5, khoản 1" };
const NGAY = "2026-12-09";

if (arg("--so-sanh")) soSanh(arg("--so-sanh") === true ? "truoc" : arg("--so-sanh"), process.argv[process.argv.indexOf("--so-sanh") + 2]);
else await chup(arg("--nhan"));

async function chup(nhan) {
  if (typeof nhan !== "string" || !/^[a-z0-9-]+$/.test(nhan)) throw new Error("--nhan <tên>: chữ thường, số, gạch nối");
  if (existsSync(`${RA}/${nhan}.json`)) throw new Error(`${RA}/${nhan}.json đã có — không chụp đè; đổi nhãn hoặc xóa file có chủ ý`);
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
    ket[ma] = Object.fromEntries([...m].map(([id, g]) => [id, { trang_thai: g.trang_thai_ap_dung, ly_do: g.ly_do, thieu: g.thuoc_tinh_thieu,
      ly_do_khong_ap_dung: g.ly_do_khong_ap_dung ?? null,
      dieu_kien: (g.dieu_kien ?? []).map((d) => ({ entity_id: d.entity_id, ket_qua: d.ket_qua, ly_do: d.ly_do ?? null, rong_nghia: !!d.rong_nghia })),
      ngoai_le: (g.ngoai_le ?? []).map((x) => ({ entity_id: x.entity_id, loai: x.loai, ket_qua: x.ket_qua, ly_do: x.ly_do })) }]));
  }
  const ten = Object.fromEntries(daDoc.map((e) => [e.id, e]));
  const muc = hv.map((h) => ({ id: h.id, so_hieu: h.chunk.van_ban.so_hieu, van_ban_trang_thai: h.chunk.van_ban.trang_thai, loai: h.loai_entity, dieu_khoan: h.dieu_khoan, ten: h.ten_entity, pham_vi: h.pham_vi,
    canh: rows.filter((r) => r.hanh_vi_id === h.id).map((r) => ({ entity_id: r.entity_id, ten: ten[r.entity_id]?.ten_entity ?? null, loai_canh: r.loai_canh,
      canh_trang_thai: r.canh_trang_thai_duyet, entity_trang_thai: r.entity_trang_thai_duyet, ma: ten[r.entity_id]?.ma_dieu_kien ?? null, pham_vi: ten[r.entity_id]?.pham_vi ?? null,
      dieu_kien_may_doc: ten[r.entity_id]?.dieu_kien_may_doc ?? null })) }))
    .sort((a, b) => (a.so_hieu + a.dieu_khoan + a.ten).localeCompare(b.so_hieu + b.dieu_khoan + b.ten, "vi"));
  mkdirSync(RA, { recursive: true });
  writeFileSync(`${RA}/${nhan}.json`, JSON.stringify({ nhan, chay_luc: new Date().toISOString(), ngay_danh_gia: NGAY, gia_dinh: "108 và 113 coi như active", ho_so: HO_SO, muc, ket }, null, 1) + "\n");
  console.log(`${nhan}: ${muc.length} mục kết luận đã duyệt → ${RA.slice(GOC.length + 1)}/${nhan}.json`);
}

function soSanh(nhanA = "truoc", nhanB = "sau") {
  const [t, s] = [nhanA, nhanB].map((n) => JSON.parse(readFileSync(`${RA}/${n}.json`, "utf8")));
  const loc = arg("--chi") ? CHI[arg("--chi")] : () => true;
  if (!loc) throw new Error(`--chi: ${Object.keys(CHI).join(", ")}`);
  const nhan = (k) => !k ? "—" : k.trang_thai === "chua_du_thong_tin" ? `CBS (${k.ly_do.join(", ")})` : { ap_dung: "AD", sap_ap_dung: "SAD", khong_ap_dung: "KAD" }[k.trang_thai];
  const hs = Object.keys(t.ho_so);
  console.log(`| Văn bản | Điều khoản | Mục | ${hs.map((h) => `${h} trước → sau`).join(" | ")} |`);
  console.log(`|---|---|---|${hs.map(() => "---").join("|")}|`);
  let doi = 0;
  for (const m of t.muc.filter(loc)) {
    const cot = hs.map((h) => [nhan(t.ket[h][m.id]), nhan(s.ket[h]?.[m.id])]);
    const khac = cot.some(([a, b]) => a !== b);
    if (khac) doi++;
    console.log(`| ${m.so_hieu} | ${m.dieu_khoan} | ${khac ? "**" : ""}${m.ten}${khac ? "**" : ""} | ${cot.map(([a, b]) => a === b ? a : `**${a} → ${b}**`).join(" | ")} |`);
  }
  const dem = (f, h) => Object.values(f.ket[h]).reduce((c, k) => ({ ...c, [k.trang_thai]: (c[k.trang_thai] ?? 0) + 1 }), {});
  console.log(`\nMục đổi kết luận ở ít nhất một hồ sơ: ${doi}/${t.muc.filter(loc).length}`);
  if (arg("--chi")) {
    // Vì sao: các cạnh nối vào từng mục theo dõi, hai lần chụp
    const dongCanh = (c) => `${c.loai_canh} ← "${c.ten}" [cạnh ${c.canh_trang_thai}, đầu kia ${c.entity_trang_thai}${c.ma ? `, ${c.ma}` : ""}${c.dieu_kien_may_doc ? `, ${JSON.stringify(c.dieu_kien_may_doc)}` : ""}]`;
    for (const m of t.muc.filter(loc)) {
      const mS = s.muc.find((x) => x.id === m.id);
      console.log(`\n### ${m.so_hieu} ${m.dieu_khoan} — ${m.ten}`);
      for (const [n, mm] of [[nhanA, m], [nhanB, mS]]) {
        console.log(`- ${n}:`);
        for (const c of mm?.canh ?? []) console.log(`  - ${dongCanh(c)}`);
        if (!mm?.canh?.length) console.log("  - (không có cạnh)");
      }
    }
  }
  for (const h of hs) console.log(`${h}: trước ${JSON.stringify(dem(t, h))} · sau ${JSON.stringify(dem(s, h))}`);
}
