// Lọc lát TNDN theo tiêu chí DUY NHẤT ở docs/mis/LAT_TNDN.md (commit trước khi chạy). CHỈ ĐỌC file văn bản, không ghi DB.
// Dùng: node scripts/mis/loc-lat-tndn.mjs <file .md|.txt> [tên-ra]  → research/lat-tndn/<tên-ra>.{json,md}
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { normalizeForMatch } from "../../lib/pipeline/grounding.ts";

const BO_DIEU = new Set([1, 6, 19, 20]);
const BANG = {
  khoang_doanh_thu_ky_truoc: ["doanh thu năm không quá", "doanh thu năm từ trên", "doanh thu năm trên", "doanh thu năm từ mức"],
  phuong_phap_tinh_thue_tndn: ["phương pháp kê khai", "tỷ lệ % trên doanh thu", "tỷ lệ phần trăm trên doanh thu"],
  ky_tinh_thue_tndn: ["năm dương lịch", "năm tài chính"],
  nhom_thu_nhap_tndn_d18k3: ["trò chơi điện tử trên mạng", "tiêu thụ đặc biệt", "dầu khí", "tài nguyên quý hiếm", "khai thác khoáng sản",
    "chuyển nhượng bất động sản"],
  chuyen_nhuong_von: ["chuyển nhượng vốn", "chuyển nhượng quyền góp vốn", "chuyển nhượng dự án đầu tư"],
  loai_hinh_doanh_nghiep: ["công ty trách nhiệm hữu hạn", "công ty cổ phần", "công ty hợp danh", "doanh nghiệp tư nhân"],
  niem_yet: ["niêm yết"],
  doi_thong_tin_dang_ky: ["thay đổi nội dung đăng ký doanh nghiệp", "thay đổi ngành, nghề"],
  doi_co_dong_ndt_nuoc_ngoai: ["cổ đông là nhà đầu tư nước ngoài"],
};
const C5 = /(mức do chính phủ quy định|từ mức chính phủ quy định|mức chính phủ quy định|mức quy định của chính phủ)/u;
// Chiều kéo ngược chỉ cho hai mức gốc chủ repo duyệt (LAT_TNDN §7, 2/12)
const KEO_NGUOC = new Set(["10.1", "11.1"]);

const [file, tenRa = "lat-tndn"] = process.argv.slice(2);
if (!file) throw new Error("cần đường dẫn file văn bản");

// ---- tách Điều / khoản / điểm (bỏ markdown, chú thích [n] của VBHN)
const sach = (s) => s.replace(/\*\*|\*|\\(?=[.\-()])/g, "").replace(/\[\d+\]/g, "").trim();
// Thân điều luật dừng ở trang xác thực / dòng phân cách chú thích của VBHN
const dong = readFileSync(file, "utf8").split(/^(?:XÁC THỰC VĂN BẢN HỢP NHẤT|={20,})/mu)[0].split(/\r?\n/).map(sach).filter(Boolean);
const dieu = [];
for (const d of dong) {
  const mDieu = d.match(/^Điều (\d+)\.\s*(.*)$/u);
  if (mDieu) { dieu.push({ so: +mDieu[1], ten: mDieu[2], khoan: [] }); continue; }
  const cur = dieu.at(-1);
  if (!cur || /^(Chương|Mục) [IVXLC\d]+/u.test(d)) continue;
  const mK = d.match(/^(\d+[a-z]?)\.\s+(.*)$/u);
  if (mK) { cur.khoan.push({ so: mK[1], dan: mK[2], diem: [] }); continue; }
  const k = cur.khoan.at(-1);
  if (!k) { cur.khoan.push({ so: "0", dan: d, diem: [] }); continue; }
  // "b1)" sau điểm có câu dẫn ("b) …, bao gồm:") là TIỂU điểm của điểm đó; "e1)" sau điểm đã kết thúc là điểm chèn thêm (VBHN)
  const mD = d.match(/^([a-zđ]\d{0,2})\)\s+(.*)$/u);
  const tieuDiem = mD && /\d/.test(mD[1]) && k.diem.at(-1)?.so === mD[1][0] && k.diem.at(-1).coDan;
  if (mD && !tieuDiem) k.diem.push({ so: mD[1], text: mD[2], coDan: mD[2].endsWith(":") });
  else if (k.diem.length) k.diem.at(-1).text += " " + d;
  else k.dan += " " + d;
}

// ---- đơn vị
const donVi = [];
for (const d of dieu) {
  if (BO_DIEU.has(d.so)) continue;
  for (const k of d.khoan) {
    const base = { dieu: d.so, ten_dieu: d.ten, khoan: k.so };
    if (!k.diem.length) donVi.push({ ...base, diem: null, text: k.dan });
    else for (const p of k.diem) donVi.push({ ...base, diem: p.so, text: `${k.dan} … ${p.so}) ${p.text}` });
  }
}

const khop = (t) => {
  const g = normalizeForMatch(t);
  const out = [];
  for (const [truong, cum] of Object.entries(BANG)) for (const c of cum) if (g.includes(c)) out.push({ truong, cum: c });
  if (g.includes("doanh thu") && /\d+ tỷ đồng/u.test(g)) out.push({ truong: "khoang_doanh_thu_ky_truoc", cum: "tỷ đồng" });
  return out;
};
for (const u of donVi) {
  u.khop = khop(u.text);
  const chiDoanhThu = u.khop.length > 0 && u.khop.every((x) => x.truong === "khoang_doanh_thu_ky_truoc");
  u.loai = !u.khop.length ? null : chiDoanhThu && C5.test(normalizeForMatch(u.text)) ? "loai_C5" : "PB";
}

// ---- kéo theo (KT)
const pb = donVi.filter((u) => u.loai === "PB");
const laPB = (dieuSo, khoanSo) => pb.some((u) => u.dieu === dieuSo && u.khoan === khoanSo);
for (const u of pb) {
  const m = normalizeForMatch(u.text).match(/trừ trường hợp quy định tại (?:các )?khoản ([\d, và]+)(?: điều này)?/u);
  if (!m) continue;
  for (const so of m[1].match(/\d+/g)) for (const v of donVi) if (v.dieu === u.dieu && v.khoan === so && !v.loai) { v.loai = "KT"; v.keo_boi = `Đ${u.dieu} k${u.khoan}`; }
}
// chiều ngược (LAT_TNDN §7, duyệt SAU khi xem kết quả chạy thử): mức gốc "trừ trường hợp quy định tại khoản <PB>" → KT, một bước
for (const v of donVi) {
  if (v.loai || !KEO_NGUOC.has(`${v.dieu}.${v.khoan}`)) continue;
  const m = normalizeForMatch(v.text).match(/trừ trường hợp quy định tại (?:các )?khoản ([\d, và]+)(?: điều này)?/u);
  const so = m?.[1].match(/\d+/g)?.filter((ks) => laPB(v.dieu, ks)) ?? [];
  if (so.length) { v.loai = "KT"; v.keo_boi = `Đ${v.dieu} k${so.join(", k")} (mức gốc)`; }
}
for (const v of donVi) {
  if (v.loai) continue;
  const g = normalizeForMatch(v.text);
  if (!g.includes("không áp dụng")) continue;
  for (const m of g.matchAll(/khoản (\d+)(?:, khoản (\d+))? điều (\d+)/gu)) {
    const ds = +m[3];
    for (const ks of [m[1], m[2]].filter(Boolean)) if (laPB(ds, ks)) { v.loai = "KT"; v.keo_boi = `Đ${ds} k${ks}`; }
  }
}

const ma = (u) => `Đ${u.dieu} k${u.khoan}${u.diem ? ` ${u.diem}` : ""}`;
const lat = donVi.filter((u) => u.loai === "PB" || u.loai === "KT");
const out = {
  chay_luc: new Date().toISOString(), file, so_dieu: dieu.length, so_don_vi_xet: donVi.length,
  PB: pb.length, KT: lat.length - pb.length, so_loai_C5: donVi.filter((u) => u.loai === "loai_C5").length,
  lat: lat.map((u) => ({ ma: ma(u), loai: u.loai, truong: [...new Set(u.khop.map((x) => x.truong))], cum: u.khop.map((x) => x.cum), keo_boi: u.keo_boi ?? null, ten_dieu: u.ten_dieu, text: u.text })),
  loai_C5: donVi.filter((u) => u.loai === "loai_C5").map((u) => ({ ma: ma(u), text: u.text })),
};
mkdirSync("research/lat-tndn", { recursive: true });
writeFileSync(`research/lat-tndn/${tenRa}.json`, JSON.stringify(out, null, 1));
const md = [`# Lọc lát TNDN — ${tenRa}`, "", `Chạy ${out.chay_luc} trên \`${file}\`. Tiêu chí: \`docs/mis/LAT_TNDN.md\`.`, "",
  `Số Điều đọc được: ${out.so_dieu}. Đơn vị xét (sau khi bỏ Đ1, Đ6, Đ19, Đ20): ${out.so_don_vi_xet}. **PB ${out.PB}**, KT ${out.KT}, loại C5 ${out.so_loai_C5}.`, "",
  "| Đơn vị | Loại | Trường | Cụm khớp / kéo bởi | Nguyên văn (cắt 160 ký tự) |", "|---|---|---|---|---|",
  ...out.lat.map((u) => `| ${u.ma} | ${u.loai} | ${u.truong.join(", ")} | ${u.keo_boi ?? [...new Set(u.cum)].join("; ")} | ${u.text.slice(0, 160).replace(/\|/g, "/")} |`),
  "", "### Loại vì C5", "", ...out.loai_C5.map((u) => `- ${u.ma}: ${u.text.slice(0, 200)}`), ""].join("\n");
writeFileSync(`research/lat-tndn/${tenRa}.md`, md);
console.log(md);
