// Bước 4 (KE_HOACH_9-14_12 §1 dòng 4, §5): hồ sơ doanh nghiệp thật "Doanh nghiệp A" — dự kiến, dấu vân tay thư viện, chụp kết quả.
// CHỈ ĐỌC MIS (REST, khóa service, không in giá trị env). KHÔNG ghi gì lên DB. Không file nào bị ghi đè (đã có → dừng).
// Không ghi tên công ty, mã số thuế, email, tên người vào file nào: hồ sơ chỉ gọi là "Doanh nghiệp A".
//
//   node scripts/research/dong-bang.mjs --du-kien                → research/dong-bang/du-kien-doanh-nghiep-a.json   (TRƯỚC khi nhập; tính bằng ruleEngine.ts)
//   node scripts/research/dong-bang.mjs --liet-ke                → in các khách hàng (id, ngày tạo, lĩnh vực) — không in tên
//   node scripts/research/dong-bang.mjs --chup <customer_id> --nhan <nhãn>
//                                                                → research/dong-bang/ket-qua-<nhãn>.json + so với dự kiến (in bảng)
//                                                                  thêm --khong-ghi để chạy thử (chỉ in)
//                                                                  thêm --den-luot <run_id>: chỉ dùng nhật ký các lượt filter_domain TỚI lượt đó (kết luận
//                                                                  lúc đó, đọc từ pipeline_runs.output — không tính lại); không ghi diagnostics hiện tại
//   node scripts/research/dong-bang.mjs --du-kien-gd3            → research/dong-bang/du-kien-doanh-nghiep-a-gd3.json (TRƯỚC phiên mở rộng 14/12: thư viện
//                                                                  hiện tại + điều kiện GIẢ ĐỊNH trong bộ nhớ, xem GIA_DINH_GD3; không ghi DB)
//   --chup … --so-voi <giai_doan>                                → so với một giai đoạn của dự kiến gd3 (gd3a_… / gd3b_…) thay vì tự chọn gd1/gd2
//   --chup … --kem-nhat-ky                                       → lưu kèm input/output đầy đủ của mọi lượt filter_domain (nhật ký lượt đối chiếu)
//   node scripts/research/dong-bang.mjs --ghi-van-tay            → research/dong-bang/van-tay.json  (lúc đóng băng, sau khi bật 108/113)
//   node scripts/research/dong-bang.mjs --kiem [--khach <id>]    → so dấu vân tay hiện tại với van-tay.json (+ đối chiếu hồ sơ nếu có --khach); lệch → mã thoát 1
//   node scripts/research/dong-bang.mjs --doi-chieu <customer_id> [--ngay YYYY-MM-DD] [--day-du] [--ghi <nhãn>]
//                                                                → KIỂM SOÁT BÙ Q22: tính lại S9 từ hồ sơ đang lưu, so từng dòng diagnostics + vết
//                                                                  lượt chạy; lệch → mã thoát 1. --ghi → research/dong-bang/doi-chieu-<nhãn>.json
//   node scripts/research/dong-bang.mjs --tu-kiem <customer_id>  → tự kiểm bộ so: sửa giả trong bộ nhớ (CBS→KAD, KAD→AD, đổi ngày, xóa dòng), phải bắt đủ
//
// Dấu vân tay (KE_HOACH §5 mục 1, 2, 6): mọi entity + cạnh của mọi văn bản (mọi trạng thái duyệt, kể cả mục đang chờ), chunk, trạng thái văn bản,
// bộ mã C0–C7, từ điển hồ sơ. Cột thời gian không tính (chỉ nội dung). Băm sha256 từng phần để lệch thì biết lệch ở đâu.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const GOC = process.cwd();
const RA = `${GOC}/research/dong-bang`;
const arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1] ?? true; };
const require = createRequire(`${GOC}/package.json`);
const { createClient } = require("@supabase/supabase-js");
const env = Object.fromEntries(readFileSync(`${GOC}/.env.mis.local`, "utf8").split(/\r?\n/)
  .map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim().replace(/^"|"$/g, "")]));
if (!env.MIS_SUPABASE_URL?.includes("sttopelrdxvyszfvvcrn")) throw new Error("không phải MIS — dừng");
const db = createClient(env.MIS_SUPABASE_URL, env.MIS_SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const q = async (p) => { const { data, error } = await p; if (error) throw new Error(error.message); return data; };
const ghiMoi = (file, obj) => {
  if (existsSync(file)) throw new Error(`${file.slice(GOC.length + 1)} đã có — không ghi đè`);
  mkdirSync(RA, { recursive: true });
  writeFileSync(file, JSON.stringify(obj, null, 1) + "\n");
  console.log(`→ ${file.slice(GOC.length + 1)}`);
};
const homNayVN = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);

// Hồ sơ theo câu trả lời doanh nghiệp đã cung cấp (chủ repo, 13/12). Chỉ các trường form HỎI (cau_hoi_ho_so) mới vào thuoc_tinh:
// giai đoạn 1 = sau form onboarding (phần 1: chỉ loai_hinh_kinh_doanh); giai đoạn 2 = sau khi trả lời "Cần bổ sung" (doanh thu, phần 2).
const DOMAINS = ["thue", "ke_toan"];
const GIAI_DOAN = {
  gd1_sau_onboarding: { loai_hinh_kinh_doanh: "doanh_nghiep" },
  gd2_sau_bo_sung_doanh_thu: { loai_hinh_kinh_doanh: "doanh_nghiep", khoang_doanh_thu_ky_truoc: "tren_3_den_50_ty" },
};

// Phiên mở rộng 14/12 (docs/mis/PHIEN_MO_RONG_14_12.md): MỘT điều kiện thêm tay qua 012, nguyên văn 113 Đ5 k1 câu 2, gán C2
// ky_tinh_thue_tndn = nam_tai_chinh_khac, nối cạnh dieu_kien → 47f76e01 "Thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện".
// Dự kiến tính trong BỘ NHỚ (entity + cạnh giả, id giả); thư viện thật không đổi.
const GIA_DINH_GD3 = {
  nghia_vu_id: "47f76e01-6571-4c72-8a21-b08a5a20a621",
  dieu_kien: { id: "00000000-0000-4000-8000-00000000d501", ten_entity: "giả định: điều kiện thêm tay 113 Đ5 k1", loai_entity: "dieu_kien", pham_vi: "co_dieu_kien",
    ma_dieu_kien: "C2", dieu_kien_may_doc: { thuoc_tinh: "ky_tinh_thue_tndn", toan_tu: "eq", gia_tri: "nam_tai_chinh_khac" }, khong_hinh_thuc_hoa: false, van_ban_dan_chieu: null },
  nguyen_van: "Trường hợp doanh nghiệp lựa chọn năm tài chính khác với năm dương lịch thì thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện.",
};
const GIAI_DOAN_GD3 = {
  // trạng thái duyệt của entity + cạnh giả, hồ sơ
  gd3_giua_phien_cho_duyet: { duyet: "cho_duyet", thuocTinh: GIAI_DOAN.gd2_sau_bo_sung_doanh_thu },
  gd3a_sau_phien_truoc_tra_loi: { duyet: "da_duyet", thuocTinh: GIAI_DOAN.gd2_sau_bo_sung_doanh_thu },
  gd3b_sau_tra_loi_nam_duong_lich: { duyet: "da_duyet", thuocTinh: { ...GIAI_DOAN.gd2_sau_bo_sung_doanh_thu, ky_tinh_thue_tndn: "nam_duong_lich" } },
};

async function thuVien() {
  const { quetKhachHang, dungThuVien, LOAI_KET_LUAN } = await import(pathToFileURL(`${GOC}/lib/pipeline/ruleEngine.ts`).href);
  const hv = await q(db.from("entities")
    .select("id, loai_entity, ten_entity, dieu_khoan, domain, ngay_co_hieu_luc, ngay_het_hieu_luc, pham_vi, chunk:chunk_id!inner (van_ban:van_ban_id!inner (so_hieu, ngay_hieu_luc, trang_thai))")
    .in("loai_entity", [...LOAI_KET_LUAN]).eq("trang_thai_duyet", "da_duyet"));
  const rows = await q(db.from("canh_dieu_kien_nghia_vu")
    .select("hanh_vi_id, entity_id, loai_canh, entity_trang_thai_duyet, canh_trang_thai_duyet, chi_mot_phan, entity_loai")
    .in("hanh_vi_id", hv.map((h) => h.id)));
  const daDoc = await q(db.from("entities")
    .select("id, ten_entity, loai_entity, trang_thai_duyet, pham_vi, ma_dieu_kien, dieu_kien_may_doc, khong_hinh_thuc_hoa, van_ban_dan_chieu")
    .in("id", [...new Set(rows.map((r) => r.entity_id))]));
  const boMa = Object.fromEntries((await q(db.from("bo_ma_dieu_kien").select("ma, nhom, ly_do_mac_dinh"))).map((r) => [r.ma, { nhom: r.nhom, ly_do_mac_dinh: r.ly_do_mac_dinh }]));
  const tuDien = Object.fromEntries((await q(db.from("thuoc_tinh_ho_so").select("ma, kieu, lua_chon"))).map((r) => [r.ma, { kieu: r.kieu, lua_chon: r.lua_chon }]));
  return { hv, rows, daDoc, dungThuVien, ...dungThuVien(rows, daDoc), boMa, tuDien, quetKhachHang };
}

async function vanTay() {
  const bam = (rows) => createHash("sha256").update(JSON.stringify(rows)).digest("hex");
  const sx = (rows) => [...rows].sort((a, b) => String(a.id ?? a.ma ?? a.so_hieu).localeCompare(String(b.id ?? b.ma ?? b.so_hieu)));
  const phan = {
    van_ban: sx((await q(db.from("van_ban").select("*"))).map(({ created_at, updated_at, ...r }) => r)),
    chunks: sx(await q(db.from("van_ban_chunks").select("id, van_ban_id, thu_tu, tieu_de, dieu_khoan_range, noi_dung, trang_thai"))),
    entities: sx(await q(db.from("entities").select("id, chunk_id, loai_entity, ten_entity, mo_ta, noi_dung_goc, dieu_khoan, so_dieu, domain, primary_departments, secondary_departments, trang_thai_duyet, pham_vi, ma_dieu_kien, dieu_kien_may_doc, khong_hinh_thuc_hoa, van_ban_dan_chieu, truong_ngoai_tu_dien, ngay_co_hieu_luc, ngay_het_hieu_luc").limit(5000))),
    canh: sx(await q(db.from("entity_relationships").select("id, chunk_id, source_entity_id, target_entity_id, target_ref_text, loai_relationship, can_cu, chi_mot_phan, trang_thai_duyet").limit(5000))),
    bo_ma_dieu_kien: sx(await q(db.from("bo_ma_dieu_kien").select("*"))),
    tu_dien: sx((await q(db.from("thuoc_tinh_ho_so").select("*"))).map(({ created_at, ...r }) => r)),
  };
  const dem = Object.fromEntries(Object.entries(phan).map(([k, v]) => [k, v.length]));
  const trangThai = Object.fromEntries(phan.van_ban.map((v) => [v.so_hieu, v.trang_thai]));
  const duyet = {};
  for (const e of phan.entities) duyet[`entity ${e.trang_thai_duyet}`] = (duyet[`entity ${e.trang_thai_duyet}`] ?? 0) + 1;
  for (const r of phan.canh) duyet[`canh ${r.trang_thai_duyet}`] = (duyet[`canh ${r.trang_thai_duyet}`] ?? 0) + 1;
  return { luc: new Date().toISOString(), van_ban_trang_thai: trangThai, dem, dem_trang_thai_duyet: duyet, bam: Object.fromEntries(Object.entries(phan).map(([k, v]) => [k, bam(v)])) };
}

// KIỂM SOÁT BÙ cho Q22 (khách hàng tự sửa được kết luận qua PostgREST; không sửa trước 23/12). Tính lại S9 từ hồ sơ ĐANG LƯU của một
// khách hàng, cùng thư viện và cùng cách nạp như lib/pipeline/filterDomain.ts (nghĩa vụ + mức thuế đã duyệt của văn bản active, view
// cạnh mọi trạng thái, thuocTinhRuleEngine, MA_NGAY_THEO_TRUONG), rồi so với từng dòng diagnostics đang lưu:
//   (1) kết luận: trạng thái + lý do + trường thiếu của dòng = kết quả tính lại;
//   (2) vết: filter_run_id là lượt filter_domain hoan_tat của chính khách hàng, và output của lượt đó (pipeline_runs khóa sau khi
//       kết thúc — trigger khoa_pipeline_run) ghi dòng này với cùng kết luận; ngay_danh_gia của dòng = ngày của lượt đó.
// Không ghi gì lên DB. Phòng ban chỉ in để xem (người đầu mối được chọn phòng khi duyệt), không tính là lệch.
async function doiChieu(customerId, ngay, gia = null) {
  const rq = (p) => import(pathToFileURL(`${GOC}/${p}`).href);
  const { quetKhachHang, dungThuVien, LOAI_KET_LUAN, thuocTinhRuleEngine } = await rq("lib/pipeline/ruleEngine.ts");
  const { MA_NGAY_THEO_TRUONG } = await rq("lib/tuDienHoSo.ts");
  const { phongBanNhan } = await rq("lib/pipeline/phanBoDiagnostic.ts");
  const kh = await q(db.from("customers").select("id, nganh, quy_mo, domains, thuoc_tinh").eq("id", customerId).single());
  const hv = (await q(db.from("entities")
    .select("id, loai_entity, dieu_khoan, domain, primary_departments, ngay_co_hieu_luc, ngay_het_hieu_luc, pham_vi, chunk:chunk_id!inner (van_ban:van_ban_id!inner (so_hieu, ngay_hieu_luc, trang_thai))")
    .in("loai_entity", [...LOAI_KET_LUAN]).eq("trang_thai_duyet", "da_duyet"))).filter((h) => h.chunk.van_ban.trang_thai === "active");
  const rows = hv.length ? await q(db.from("canh_dieu_kien_nghia_vu")
    .select("hanh_vi_id, entity_id, loai_canh, entity_trang_thai_duyet, canh_trang_thai_duyet, chi_mot_phan, entity_loai").in("hanh_vi_id", hv.map((h) => h.id))) : [];
  const daDoc = rows.length ? await q(db.from("entities")
    .select("id, ten_entity, loai_entity, trang_thai_duyet, pham_vi, ma_dieu_kien, dieu_kien_may_doc, khong_hinh_thuc_hoa, van_ban_dan_chieu")
    .in("id", [...new Set(rows.map((r) => r.entity_id))])) : [];
  const boMa = Object.fromEntries((await q(db.from("bo_ma_dieu_kien").select("ma, nhom, ly_do_mac_dinh"))).map((r) => [r.ma, { nhom: r.nhom, ly_do_mac_dinh: r.ly_do_mac_dinh }]));
  const tuDien = Object.fromEntries((await q(db.from("thuoc_tinh_ho_so").select("ma, kieu, lua_chon"))).map((r) => [r.ma, { kieu: r.kieu, lua_chon: r.lua_chon }]));
  const { canh, entities } = dungThuVien(rows, daDoc);
  const tinhLai = quetKhachHang({
    nghiaVu: hv.map((h) => ({ id: h.id, domain: h.domain, ngayHieuLuc: h.ngay_co_hieu_luc ?? h.chunk.van_ban.ngay_hieu_luc, ngayHetHieuLuc: h.ngay_het_hieu_luc, phamVi: h.pham_vi })),
    canh, entities, thoiHan: new Map(), maNgayTheoTruong: MA_NGAY_THEO_TRUONG,
    customerDomains: kh.domains, thuocTinh: thuocTinhRuleEngine(kh), ngayDanhGia: ngay, boMa, tuDien,
  });
  const pb = await q(db.from("departments").select("id, slug_phong_ban").eq("customer_id", customerId));
  const slug = Object.fromEntries(pb.map((p) => [p.id, p.slug_phong_ban]));
  const runs = await q(db.from("pipeline_runs").select("id, trang_thai, input, output").eq("customer_id", customerId).eq("pipeline_name", "filter_domain"));
  const runCua = new Map(runs.map((r) => [r.id, r]));
  const dg = await q(db.from("diagnostics").select("id, entity_id, department_id, trang_thai_ap_dung, ly_do, thuoc_tinh_thieu, ngay_danh_gia, trang_thai_duyet, filter_run_id").eq("customer_id", customerId));
  if (gia) gia(dg); // --tu-kiem: sửa giả trong BỘ NHỚ để chứng minh bộ so bắt được; không ghi DB

  const sx = (a) => [...(a ?? [])].sort();
  const kl = (t, l, k) => `${{ ap_dung: "AD", sap_ap_dung: "SAD", khong_ap_dung: "KAD", chua_du_thong_tin: "CBS" }[t] ?? t}${l?.length ? ` (${sx(l).join(", ")})` : ""}${k?.length ? ` thiếu ${sx(k).join(", ")}` : ""}`;
  const hvCua = new Map(hv.map((h) => [h.id, h]));
  const ketQua = [];
  const vet = (d) => {
    const r = runCua.get(d.filter_run_id);
    if (!r) return "filter_run_id không phải lượt filter_domain của khách hàng này";
    if (r.trang_thai !== "hoan_tat") return `lượt ${d.filter_run_id.slice(0, 8)} ${r.trang_thai}`;
    if ((r.input?.ngay_danh_gia ?? null) !== d.ngay_danh_gia) return `ngay_danh_gia dòng ${d.ngay_danh_gia} ≠ lượt ${r.input?.ngay_danh_gia}`;
    const mc = (r.output?.diagnostic_mo_coi ?? []).find((x) => x.diagnostic_id === d.id);
    if (mc) return d.trang_thai_ap_dung === "khong_ap_dung" ? null : "lượt ghi mồ côi → KAD, dòng không phải KAD";
    const k = (r.output?.ket_qua ?? []).find((x) => x.entity_id === d.entity_id && (x.diagnostic_ids ?? []).includes(d.id));
    if (!k) return `lượt ${d.filter_run_id.slice(0, 8)} không ghi dòng này`;
    return kl(k.trang_thai_ap_dung, k.ly_do, k.thuoc_tinh_thieu) === kl(d.trang_thai_ap_dung, d.ly_do, d.thuoc_tinh_thieu) ? null
      : `lượt ghi ${kl(k.trang_thai_ap_dung, k.ly_do, k.thuoc_tinh_thieu)}`;
  };
  for (const h of hv) {
    const g = tinhLai.get(h.id);
    const mong = kl(g.trang_thai_ap_dung, g.ly_do, g.thuoc_tinh_thieu);
    const cua = dg.filter((d) => d.entity_id === h.id);
    const phongDuKien = ["ap_dung", "sap_ap_dung"].includes(g.trang_thai_ap_dung)
      ? phongBanNhan(h.primary_departments ?? [], pb, h.loai_entity).phong.map((p) => p.slug_phong_ban).sort() : [];
    if (!cua.length) {
      ketQua.push({ entity_id: h.id, dieu_khoan: `${h.chunk.van_ban.so_hieu} ${h.dieu_khoan}`, tinh_lai: mong, luu: "—",
        lech: g.trang_thai_ap_dung === "khong_ap_dung" ? null : "không có dòng nào", vet: null });
      continue;
    }
    for (const d of cua) {
      const luu = kl(d.trang_thai_ap_dung, d.ly_do, d.thuoc_tinh_thieu);
      ketQua.push({ entity_id: h.id, dieu_khoan: `${h.chunk.van_ban.so_hieu} ${h.dieu_khoan}`, tinh_lai: mong, luu, trang_thai_duyet: d.trang_thai_duyet,
        phong: d.department_id ? slug[d.department_id] ?? "?" : null, phong_du_kien: phongDuKien,
        lech: luu === mong ? null : d.trang_thai_duyet === "cho_duyet" ? "kết luận khác tính lại" : "kết luận khác tính lại (dòng đã xử lý — có thể do hồ sơ / thư viện đổi sau khi duyệt)",
        vet: vet(d) });
    }
  }
  for (const d of dg.filter((x) => !hvCua.has(x.entity_id))) {
    const luu = kl(d.trang_thai_ap_dung, d.ly_do, d.thuoc_tinh_thieu);
    ketQua.push({ entity_id: d.entity_id, dieu_khoan: "(ngoài thư viện đang hiệu lực)", tinh_lai: "KAD", luu, trang_thai_duyet: d.trang_thai_duyet,
      lech: d.trang_thai_ap_dung === "khong_ap_dung" || d.trang_thai_duyet !== "cho_duyet" ? null : "dòng chờ duyệt ngoài thư viện mà không phải KAD", vet: vet(d) });
  }
  const soLech = ketQua.filter((k) => k.lech).length, soVet = ketQua.filter((k) => k.vet).length;
  return { customer_id: customerId, ngay_tinh_lai: ngay, luc: new Date().toISOString(), so_muc_thu_vien: hv.length, so_dong_diagnostics: dg.length,
    so_lech_ket_luan: soLech, so_lech_vet: soVet, ket_qua: ketQua };
}

function inDoiChieu(r, dayDu) {
  console.log(`Đối chiếu khách hàng ${r.customer_id.slice(0, 8)} — tính lại S9 ngày ${r.ngay_tinh_lai}: ${r.so_muc_thu_vien} mục thư viện, ${r.so_dong_diagnostics} dòng diagnostics`);
  console.log("| Điều khoản | entity | Tính lại | Đang lưu | Duyệt | Phòng (dự kiến) | Kết luận | Vết |\n|---|---|---|---|---|---|---|---|");
  for (const k of r.ket_qua.filter((x) => dayDu || x.lech || x.vet))
    console.log(`| ${k.dieu_khoan} | ${k.entity_id.slice(0, 8)} | ${k.tinh_lai} | ${k.luu} | ${k.trang_thai_duyet ?? ""} | ${k.phong ?? "—"}${k.phong_du_kien?.length ? ` (${k.phong_du_kien.join(", ")})` : ""} | ${k.lech ? `**LỆCH** ${k.lech}` : "khớp"} | ${k.vet ? `**LỆCH** ${k.vet}` : "khớp"} |`);
  console.log(`Kết luận lệch: ${r.so_lech_ket_luan} · vết lệch: ${r.so_lech_vet} / ${r.ket_qua.length} dòng so sánh${dayDu ? "" : " (chỉ in dòng lệch; --day-du để in hết)"}`);
  return r.so_lech_ket_luan + r.so_lech_vet === 0;
}

const tomTat = (g) => ({ trang_thai: g.trang_thai_ap_dung, ly_do: g.ly_do ?? [], thieu: g.thuoc_tinh_thieu ?? [], ly_do_khong_ap_dung: g.ly_do_khong_ap_dung ?? null,
  dieu_kien: (g.dieu_kien ?? []).map((d) => ({ entity_id: d.entity_id, ket_qua: d.ket_qua, ly_do: d.ly_do ?? null })),
  ngoai_le: (g.ngoai_le ?? []).map((x) => ({ entity_id: x.entity_id, loai: x.loai, ket_qua: x.ket_qua, ly_do: x.ly_do })) });
const nhan = (k) => (k ? `${{ ap_dung: "AD", sap_ap_dung: "SAD", khong_ap_dung: "KAD", chua_du_thong_tin: "CBS" }[k.trang_thai] ?? k.trang_thai}${k.ly_do?.length ? ` (${k.ly_do.join(", ")})` : ""}` : "—");

if (arg("--du-kien")) {
  const NGAY = typeof arg("--ngay") === "string" ? arg("--ngay") : homNayVN();
  const tv = await thuVien();
  const ket = {};
  for (const [gd, thuocTinh] of Object.entries(GIAI_DOAN)) {
    const m = tv.quetKhachHang({
      nghiaVu: tv.hv.map((h) => ({ id: h.id, domain: h.domain, ngayHieuLuc: h.ngay_co_hieu_luc ?? h.chunk.van_ban.ngay_hieu_luc, ngayHetHieuLuc: h.ngay_het_hieu_luc, phamVi: h.pham_vi })),
      canh: tv.canh, entities: tv.entities, customerDomains: DOMAINS, thuocTinh, ngayDanhGia: NGAY, boMa: tv.boMa, tuDien: tv.tuDien,
    });
    ket[gd] = Object.fromEntries([...m].map(([id, g]) => [id, tomTat(g)]));
  }
  // Ngày hiệu lực / hết hiệu lực rơi vào 13/12–31/12 thì kết luận phụ thuộc ngày nhập — liệt kê để biết
  const moc = tv.hv.flatMap((h) => [h.ngay_co_hieu_luc ?? h.chunk.van_ban.ngay_hieu_luc, h.ngay_het_hieu_luc].filter((d) => d && d >= NGAY && d <= "2026-12-31").map((d) => `${h.dieu_khoan}: ${d}`));
  const muc = tv.hv.map((h) => ({ id: h.id, so_hieu: h.chunk.van_ban.so_hieu, van_ban_trang_thai: h.chunk.van_ban.trang_thai, loai: h.loai_entity, dieu_khoan: h.dieu_khoan, ten: h.ten_entity }))
    .sort((a, b) => (a.so_hieu + a.dieu_khoan + a.ten).localeCompare(b.so_hieu + b.dieu_khoan + b.ten, "vi"));
  ghiMoi(`${RA}/du-kien-doanh-nghiep-a.json`, {
    ho_so: "Doanh nghiệp A", tinh_luc: new Date().toISOString(), ngay_danh_gia: NGAY, domains: DOMAINS, giai_doan: GIAI_DOAN,
    gia_dinh: "108 và 113 coi như active (quét mọi mục kết luận đã duyệt của hai văn bản); thư viện không đổi giữa lúc tính và lúc nhập (so van_tay)",
    moc_ngay_trong_thang_12: moc, van_tay: await vanTay(), muc, ket,
  });
  console.log(`| Văn bản | Điều khoản | Mục | ${Object.keys(GIAI_DOAN).join(" | ")} |\n|---|---|---|${Object.keys(GIAI_DOAN).map(() => "---|").join("")}`);
  for (const m of muc) console.log(`| ${m.so_hieu} | ${m.dieu_khoan} | ${m.ten} | ${Object.keys(GIAI_DOAN).map((gd) => nhan(ket[gd][m.id])).join(" | ")} |`);
  for (const gd of Object.keys(GIAI_DOAN)) {
    const d = {};
    for (const k of Object.values(ket[gd])) d[k.trang_thai] = (d[k.trang_thai] ?? 0) + 1;
    console.log(gd, JSON.stringify(d));
  }
  if (moc.length) console.log("CHÚ Ý — mốc ngày trong tháng 12:", moc);
} else if (arg("--du-kien-gd3")) {
  const NGAY = typeof arg("--ngay") === "string" ? arg("--ngay") : "2026-12-14";
  const tv = await thuVien();
  const { MA_NGAY_THEO_TRUONG } = await import(pathToFileURL(`${GOC}/lib/tuDienHoSo.ts`).href);
  const { thuocTinhRuleEngine } = await import(pathToFileURL(`${GOC}/lib/pipeline/ruleEngine.ts`).href);
  if (Object.values((await vanTay()).van_ban_trang_thai).some((t) => t !== "active")) throw new Error("108 / 113 chưa active — dự kiến gd3 giả định hai văn bản đang bật");
  const g = GIA_DINH_GD3;
  if (!tv.hv.some((h) => h.id === g.nghia_vu_id)) throw new Error("không thấy nghĩa vụ 47f76e01 đã duyệt");
  const ket = {};
  for (const [gd, { duyet, thuocTinh }] of Object.entries(GIAI_DOAN_GD3)) {
    const rows = [...tv.rows, { hanh_vi_id: g.nghia_vu_id, entity_id: g.dieu_kien.id, loai_canh: "dieu_kien", entity_trang_thai_duyet: duyet, canh_trang_thai_duyet: duyet, chi_mot_phan: false, entity_loai: "dieu_kien" }];
    const daDoc = [...tv.daDoc, { ...g.dieu_kien, trang_thai_duyet: duyet }];
    const { canh, entities } = tv.dungThuVien(rows, daDoc);
    const m = tv.quetKhachHang({
      nghiaVu: tv.hv.map((h) => ({ id: h.id, domain: h.domain, ngayHieuLuc: h.ngay_co_hieu_luc ?? h.chunk.van_ban.ngay_hieu_luc, ngayHetHieuLuc: h.ngay_het_hieu_luc, phamVi: h.pham_vi })),
      canh, entities, thoiHan: new Map(), maNgayTheoTruong: MA_NGAY_THEO_TRUONG, customerDomains: DOMAINS,
      thuocTinh: thuocTinhRuleEngine({ nganh: null, quy_mo: null, thuoc_tinh: thuocTinh }), ngayDanhGia: NGAY, boMa: tv.boMa, tuDien: tv.tuDien,
    });
    ket[gd] = Object.fromEntries([...m].map(([id, x]) => [id, tomTat(x)]));
  }
  const muc = tv.hv.map((h) => ({ id: h.id, so_hieu: h.chunk.van_ban.so_hieu, van_ban_trang_thai: h.chunk.van_ban.trang_thai, loai: h.loai_entity, dieu_khoan: h.dieu_khoan, ten: h.ten_entity }))
    .sort((a, b) => (a.so_hieu + a.dieu_khoan + a.ten).localeCompare(b.so_hieu + b.dieu_khoan + b.ten, "vi"));
  ghiMoi(`${RA}/du-kien-doanh-nghiep-a-gd3.json`, {
    ho_so: "Doanh nghiệp A", tinh_luc: new Date().toISOString(), ngay_danh_gia: NGAY, domains: DOMAINS,
    gia_dinh: { ...g, giai_doan: GIAI_DOAN_GD3, ghi_chu: "Điều kiện + cạnh giả trong bộ nhớ; ngoài ra thư viện như lúc tính (van_tay). Sau phiên, entities và canh PHẢI đổi (thêm 1 entity, 1 cạnh); phần khác không đổi." },
    van_tay: await vanTay(), muc, ket,
  });
  console.log(`| Văn bản | Điều khoản | Mục | ${Object.keys(GIAI_DOAN_GD3).join(" | ")} |\n|---|---|---|${Object.keys(GIAI_DOAN_GD3).map(() => "---|").join("")}`);
  for (const m of muc) console.log(`| ${m.so_hieu} | ${m.dieu_khoan} | ${m.ten} | ${Object.keys(GIAI_DOAN_GD3).map((gd) => nhan(ket[gd][m.id])).join(" | ")} |`);
  for (const gd of Object.keys(GIAI_DOAN_GD3)) {
    const d = {};
    for (const k of Object.values(ket[gd])) d[k.trang_thai] = (d[k.trang_thai] ?? 0) + 1;
    console.log(gd, JSON.stringify(d), "| Đ5 k1 thông báo:", nhan(ket[gd][g.nghia_vu_id]), JSON.stringify(ket[gd][g.nghia_vu_id].thieu));
  }
} else if (arg("--liet-ke")) {
  for (const c of await q(db.from("customers").select("id, created_at, domains").order("created_at"))) console.log(JSON.stringify(c));
} else if (arg("--chup")) {
  const id = arg("--chup"), ten = arg("--nhan");
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/.test(id)) throw new Error("--chup <customer_id>");
  if (typeof ten !== "string" || !/^[a-z0-9-]+$/.test(ten)) throw new Error("--nhan <tên>: chữ thường, số, gạch nối");
  const kh = await q(db.from("customers").select("id, created_at, updated_at, domains, thuoc_tinh, thuoc_tinh_trong").eq("id", id).single());
  const pb = await q(db.from("departments").select("id, slug_phong_ban").eq("customer_id", id));
  const runs = await q(db.from("pipeline_runs").select("id, pipeline_name, trang_thai, created_at, completed_at, input, output, model, parent_run_id").eq("customer_id", id).order("created_at"));
  const dg = await q(db.from("diagnostics").select("entity_id, department_id, trang_thai_ap_dung, ly_do, thuoc_tinh_thieu, trang_thai_duyet, filter_run_id, generate_run_id, noi_dung_diagnostic").eq("customer_id", id));
  // Kết luận hiện hành mỗi mục = lượt filter_domain thành công gần nhất có mục đó (onboard quét hết; trả lời bổ sung chỉ quét lại mục dùng trường vừa đổi)
  const denLuot = arg("--den-luot");
  let moc = null;
  if (denLuot) {
    moc = runs.find((x) => x.id === denLuot || (typeof denLuot === "string" && denLuot.length >= 8 && x.id.startsWith(denLuot)));
    if (!moc || moc.pipeline_name !== "filter_domain" || moc.trang_thai !== "hoan_tat") throw new Error("--den-luot: không phải lượt filter_domain hoan_tat của khách hàng này");
  }
  const hienHanh = {};
  for (const r of runs.filter((x) => x.pipeline_name === "filter_domain" && x.trang_thai === "hoan_tat" && (!moc || x.created_at <= moc.created_at)))
    for (const k of r.output?.ket_qua ?? []) hienHanh[k.entity_id] = { run_id: r.id, ngay_danh_gia: r.input?.ngay_danh_gia ?? null, ...tomTat(k) };
  const slug = Object.fromEntries(pb.map((p) => [p.id, p.slug_phong_ban]));
  const ra = {
    ho_so: "Doanh nghiệp A", nhan: ten, chup_luc: new Date().toISOString(),
    ...(moc ? { nguon: `nhật ký lượt đối chiếu của hệ (pipeline_runs.output) tới lượt ${moc.id} (${moc.created_at}, kich_hoat ${moc.input?.kich_hoat}), hồ sơ lúc đó: ${JSON.stringify(moc.input?.thuoc_tinh)}`,
      thuoc_tinh_luc_do: moc.input?.thuoc_tinh ?? null } : {}),
    customer: { id: kh.id, created_at: kh.created_at, updated_at: kh.updated_at, domains: kh.domains, thuoc_tinh: kh.thuoc_tinh, thuoc_tinh_trong: kh.thuoc_tinh_trong },
    phong_ban: pb.map((p) => p.slug_phong_ban).sort(),
    luot_chay: runs.map((r) => ({ id: r.id, pipeline_name: r.pipeline_name, trang_thai: r.trang_thai, created_at: r.created_at, model: r.model, parent_run_id: r.parent_run_id,
      so_muc: r.output?.ket_qua?.length ?? null, ngay_danh_gia: r.input?.ngay_danh_gia ?? null })),
    ket_luan: hienHanh,
    diagnostics: moc ? "không ghi: diagnostics là trạng thái HIỆN TẠI, không phải lúc lượt mốc" : dg.map((d) => ({ entity_id: d.entity_id, phong_ban: d.department_id ? slug[d.department_id] ?? "?" : null, trang_thai: d.trang_thai_ap_dung, ly_do: d.ly_do,
      thieu: d.thuoc_tinh_thieu, trang_thai_duyet: d.trang_thai_duyet, filter_run_id: d.filter_run_id, co_noi_dung: d.noi_dung_diagnostic !== null }))
      .sort((a, b) => (a.entity_id + (a.phong_ban ?? "")).localeCompare(b.entity_id + (b.phong_ban ?? ""))),
    ...(arg("--kem-nhat-ky") ? { nhat_ky_luot_filter: runs.filter((r) => r.pipeline_name === "filter_domain" && (!moc || r.created_at <= moc.created_at))
      .map((r) => ({ id: r.id, trang_thai: r.trang_thai, created_at: r.created_at, completed_at: r.completed_at, model: r.model, input: r.input, output: r.output })) } : {}),
    van_tay: await vanTay(),
  };
  if (arg("--khong-ghi")) console.log("(--khong-ghi: chỉ in, không ghi file)");
  else ghiMoi(`${RA}/ket-qua-${ten}.json`, ra);
  // So với dự kiến: chọn giai đoạn theo hồ sơ đã có doanh thu hay chưa
  const soVoi = arg("--so-voi");
  if (soVoi && !(typeof soVoi === "string" && soVoi in GIAI_DOAN_GD3)) throw new Error(`--so-voi phải là một trong: ${Object.keys(GIAI_DOAN_GD3).join(", ")}`);
  const dk = JSON.parse(readFileSync(`${RA}/${soVoi ? "du-kien-doanh-nghiep-a-gd3.json" : "du-kien-doanh-nghiep-a.json"}`, "utf8"));
  const ttSo = moc ? moc.input?.thuoc_tinh ?? {} : kh.thuoc_tinh ?? {};
  const gd = soVoi || (ttSo.khoang_doanh_thu_ky_truoc ? "gd2_sau_bo_sung_doanh_thu" : "gd1_sau_onboarding");
  if (soVoi && JSON.stringify(ttSo) !== JSON.stringify(GIAI_DOAN_GD3[soVoi].thuocTinh)) console.log(`CHÚ Ý: hồ sơ thực ${JSON.stringify(ttSo)} ≠ hồ sơ của giai đoạn ${soVoi} ${JSON.stringify(GIAI_DOAN_GD3[soVoi].thuocTinh)}`);
  if (moc) console.log(`NGUỒN: ${ra.nguon}`);
  console.log(`So với dự kiến ${gd} (thuoc_tinh ${moc ? "lúc lượt mốc" : "thực"}: ${JSON.stringify(ttSo)}${moc ? "" : `; trống: ${JSON.stringify(kh.thuoc_tinh_trong)}`})`);
  let lech = 0;
  for (const m of dk.muc) {
    const a = dk.ket[gd][m.id], b = hienHanh[m.id];
    const khop = JSON.stringify({ t: a?.trang_thai, l: a?.ly_do, k: a?.ly_do_khong_ap_dung }) === JSON.stringify({ t: b?.trang_thai, l: b?.ly_do, k: b?.ly_do_khong_ap_dung });
    if (!khop) lech++;
    console.log(`| ${m.dieu_khoan} | ${m.ten} | dự kiến ${nhan(a)} | thực ${nhan(b)} | ${khop ? "khớp" : "**LỆCH**"} |`);
  }
  const ngoai = Object.keys(hienHanh).filter((id) => !dk.muc.some((m) => m.id === id));
  console.log(`Lệch: ${lech}/${dk.muc.length}. Mục có kết luận mà dự kiến không có: ${ngoai.length}`);
  const vt = ra.van_tay.bam, vd = dk.van_tay.bam;
  const doi = Object.keys(vt).filter((k) => vt[k] !== vd[k]);
  console.log(`Thư viện so với lúc tính dự kiến: ${doi.length ? `ĐỔI ở ${doi.join(", ")}` : "không đổi"} (van_ban đổi là do bật văn bản — xem trạng thái)`);
  console.log("Trạng thái văn bản lúc dự kiến:", JSON.stringify(dk.van_tay.van_ban_trang_thai), "· lúc chụp:", JSON.stringify(ra.van_tay.van_ban_trang_thai));
} else if (arg("--ghi-van-tay")) {
  const vt = await vanTay();
  if (Object.values(vt.van_ban_trang_thai).some((t) => t !== "active")) throw new Error(`chưa bật đủ văn bản: ${JSON.stringify(vt.van_ban_trang_thai)} — đóng băng sau khi bật`);
  ghiMoi(`${RA}/van-tay.json`, vt);
  console.log(JSON.stringify(vt, null, 1));
} else if (arg("--doi-chieu")) {
  const id = arg("--doi-chieu");
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/.test(id)) throw new Error("--doi-chieu <customer_id>");
  const ngay = typeof arg("--ngay") === "string" ? arg("--ngay") : homNayVN();
  const r = await doiChieu(id, ngay);
  const ok = inDoiChieu(r, !!arg("--day-du"));
  const ten = arg("--ghi");
  if (typeof ten === "string") {
    if (!/^[a-z0-9-]+$/.test(ten)) throw new Error("--ghi <nhãn>: chữ thường, số, gạch nối");
    ghiMoi(`${RA}/doi-chieu-${ten}.json`, r);
  }
  console.log(ok ? "KHỚP: kết luận đang lưu = tính lại từ hồ sơ, vết đủ" : "CÓ LỆCH — không tập / demo trên hồ sơ này cho tới khi chủ repo xem");
  if (!ok) process.exit(1);
} else if (arg("--tu-kiem")) {
  // Tự kiểm bộ phát hiện Q22 trên một khách hàng đang khớp: giả khách tự sửa (như ca GHI NHẬN Q22a/b/d của 013_kiem_thu.sql) trong bộ nhớ.
  const id = arg("--tu-kiem");
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/.test(id)) throw new Error("--tu-kiem <customer_id>");
  const goc = await doiChieu(id, homNayVN());
  if (goc.so_lech_ket_luan + goc.so_lech_vet) throw new Error("hồ sơ đang lệch — tự kiểm cần một hồ sơ khớp");
  const ca = {
    "Q22a CBS → KAD": (dg) => { const d = dg.find((x) => x.trang_thai_ap_dung === "chua_du_thong_tin" && x.trang_thai_duyet === "cho_duyet"); Object.assign(d, { trang_thai_ap_dung: "khong_ap_dung", ly_do: [], thuoc_tinh_thieu: [] }); },
    "Q22b KAD → AD": (dg) => { const d = dg.find((x) => x.trang_thai_ap_dung === "khong_ap_dung" && x.trang_thai_duyet === "cho_duyet"); Object.assign(d, { trang_thai_ap_dung: "ap_dung" }); },
    "Q22d đổi ngay_danh_gia": (dg) => { dg[0].ngay_danh_gia = "2020-01-01"; },
    "xóa một dòng AD": (dg) => { dg.splice(dg.findIndex((x) => x.trang_thai_ap_dung === "ap_dung"), 1); },
  };
  let hong = 0;
  for (const [ten, sua] of Object.entries(ca)) {
    let r;
    try { r = await doiChieu(id, homNayVN(), sua); } catch (e) { console.log(`  BỎ QUA ${ten}: hồ sơ không có dòng phù hợp (${e.message})`); continue; }
    const bat = r.so_lech_ket_luan + r.so_lech_vet > 0;
    if (!bat) hong++;
    console.log(`  ${bat ? "BẮT ĐƯỢC" : "**LỌT**"}  ${ten} — kết luận lệch ${r.so_lech_ket_luan}, vết lệch ${r.so_lech_vet}`);
  }
  console.log(hong ? "BỘ SO CÓ CA LỌT" : "Bộ so bắt đủ các ca giả");
  if (hong) process.exit(1);
} else if (arg("--kiem")) {
  const khach = arg("--khach");
  if (typeof khach === "string") {
    const ok = inDoiChieu(await doiChieu(khach, homNayVN()), false);
    console.log(ok ? "Hồ sơ: KHỚP" : "Hồ sơ: CÓ LỆCH");
    if (!ok) process.exitCode = 1;
  }
  const goc = JSON.parse(readFileSync(`${RA}/van-tay.json`, "utf8"));
  const nay = await vanTay();
  const doi = Object.keys(goc.bam).filter((k) => goc.bam[k] !== nay.bam[k]);
  console.log(`Đóng băng lúc ${goc.luc}; kiểm lúc ${nay.luc}`);
  for (const k of Object.keys(goc.bam)) console.log(`  ${goc.bam[k] === nay.bam[k] ? "khớp" : "LỆCH"}  ${k} (${goc.dem[k]} → ${nay.dem[k]})`);
  if (doi.length) {
    console.log("TRẠNG THÁI DUYỆT lúc đóng băng:", JSON.stringify(goc.dem_trang_thai_duyet), "· bây giờ:", JSON.stringify(nay.dem_trang_thai_duyet));
    console.log("KHÔNG CÒN ĐÓNG BĂNG — không tập / demo trên hồ sơ này cho tới khi chủ repo quyết.");
    process.exit(1);
  }
  console.log("ĐÓNG BĂNG NGUYÊN VẸN");
} else {
  console.log("Dùng: --du-kien | --du-kien-gd3 | --liet-ke | --chup <customer_id> --nhan <tên> | --ghi-van-tay | --kiem [--khach <id>] | --doi-chieu <customer_id>");
}
