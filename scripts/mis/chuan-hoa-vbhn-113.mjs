// Đưa VBHN 113/VBHN-VPQH (TNDN, 20/5/2026) về định dạng research/van-ban/luat-108-2025-QH15.txt: mỗi đoạn một dòng, dòng trống giữa các
// đoạn, ba dòng [Nguồn] / [Ngày tải] / [Bản gốc] ở đầu. CHỈ đổi ngắt dòng, không đổi chữ — kiểm: dãy từ trước = dãy từ sau, trừ
// đúng một chỗ SUA_DAU_CACH (PDF Công báo ghi "3. Doanh", bản chuyển mất dấu cách).
// Dùng: node scripts/mis/chuan-hoa-vbhn-113.mjs <file nhận> <bản gốc 67/2025 .md>
//   → research/van-ban/vbhn-113-tndn.txt + research/van-ban/KIEM_TRA_113.json. Thoát mã 2 nếu một bước kiểm không đạt.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const [tepNhan, tepGoc] = process.argv.slice(2);
if (!tepNhan || !tepGoc) throw new Error("cần <file nhận> <bản gốc .md>");
const RA = "research/van-ban/vbhn-113-tndn.txt";
const SUA_DAU_CACH = ["3.Doanh nghiệp thực hiện chuyển giao", "3. Doanh nghiệp thực hiện chuyển giao"];
const NGAN = "=".repeat(60);

const nhan = readFileSync(tepNhan, "utf8").replace(/\r\n/g, "\n").normalize("NFC");
const iThan = nhan.search(/^Độc lập - Tự do/mu);
const iNgan = nhan.indexOf(NGAN);
if (iThan < 0 || iNgan < 0) throw new Error("file nhận không đúng cấu trúc (phần đầu / dòng phân cách chú thích)");
const than0 = nhan.slice(iThan, iNgan);
const chuThich = nhan.slice(iNgan).trim().split("\n").filter(Boolean);

// ---- 1. tách đoạn bị dán
if (than0.split(SUA_DAU_CACH[0]).length !== 2) throw new Error("không thấy đúng một chỗ SUA_DAU_CACH");
let than = than0.replace(...SUA_DAU_CACH);
const daTach = [];
const tach = (truoc, dau) => {
  // chèn ngắt dòng trước `dau` khi nó đứng ngay sau `truoc`; phải đúng một chỗ
  const s = `${truoc} ${dau}`;
  if (than.split(s).length !== 2) throw new Error(`không thấy đúng một chỗ: ${s}`);
  than = than.replace(s, `${truoc}\n${dau}`);
  daTach.push(dau.slice(0, 50));
};
tach("THUẾ THU NHẬP DOANH NGHIỆP", "Luật Thuế thu nhập doanh nghiệp số 67/2025/QH15 ngày 14");
tach("có hiệu lực thi hành kể từ ngày 24 tháng 4 năm 2026.", "Căn cứ Hiến pháp");
tach("Cộng hòa xã hội chủ nghĩa Việt Nam;", "Quốc hội ban hành Luật Thuế thu nhập doanh nghiệp.");
tach("Điều 1. Phạm vi điều chỉnh", "Luật này quy định");
tach("Điều 6. Căn cứ tính thuế", "Căn cứ tính thuế là");
for (const d of ["b10) Một số", "b11) Chi phí", "b12) Một số"]) tach(";", d);
tach("người dân tộc thiểu số.", "3. Doanh nghiệp thực hiện chuyển giao");
for (const [t, d] of [["sau đây:", "- Sản xuất sản phẩm hàng hóa có khả năng"], [";", "- Sử dụng thường xuyên trên 6.000"], [";", "- Dự án đầu tư thuộc lĩnh vực hạ tầng"]]) tach(t, d);
// Đoạn không đánh số mà bản gốc 67/2025 để riêng đoạn (vd Đ10 k3 "Doanh thu làm căn cứ …") → tách theo bản gốc, máy móc
const sach = (s) => s.normalize("NFC").replace(/\\(.)/g, "$1").replace(/\*/g, "").replace(/\s+/g, " ").trim();
for (const doan of readFileSync(tepGoc, "utf8").split(/\r?\n/).map(sach)) {
  if (doan.length < 40 || /^(Điều \d+\.|\d+[a-z]?\.|[a-zđ]{1,2}\d*\)|-|\|)/u.test(doan)) continue;
  const dau = doan.slice(0, 40);
  const i = than.indexOf(` ${dau}`);
  if (i < 0 || than.indexOf(` ${dau}`, i + 1) >= 0 || !/[.;:]$/.test(than.slice(0, i))) continue;
  than = `${than.slice(0, i)}\n${than.slice(i + 1)}`;
  daTach.push(dau);
}

const tu = (s) => s.split(/\s+/).filter(Boolean).join(" ");
const giuChu = tu(than) === tu(than0.replace(...SUA_DAU_CACH));
const doan = than.split("\n").map((l) => l.trim()).filter(Boolean);

// ---- 2. ba bước kiểm của chủ repo (2/12)
const dieu = doan.map((l) => l.match(/^Điều (\d+)\. /u)?.[1]).filter(Boolean).map(Number);
const chuong = doan.map((l) => l.match(/^Chương ([IVXLC]+)$/u)?.[1]).filter(Boolean);
const demDong = (nhanMuc) => doan.filter((l) => l.startsWith(`${nhanMuc} `)).length;
const MUC = ["1a.", "11a.", "11b.", "14a.", "a1)", "a2)", ..."123456789".split("").map((n) => `b${n})`), "c1)", "c2)", "e1)", "e2)", "g1)", "g2)"];
const THEM = ["b10)", "b11)", "b12)"]; // ngoài danh sách 21 mục nhưng cũng bị dán trong file nhận
const muc = Object.fromEntries([...MUC, ...THEM].map((m) => [m, demDong(m)]));
const conDan = [...than.matchAll(/[;.:] ((?:[a-zđ]{1,2}\d{0,2}\)|\d{1,2}[a-z]?\.) ?\p{Lu}.{0,40})/gu)].map((m) => m[1]);
const ro = ["có căn cứ ban hành như sau", "CÔNG BÁO", "Nghị quyết số 203/2025"].map((c) => [c, than.split(c).length - 1]);

const kiem = [
  ["Không đổi chữ (dãy từ trước = sau, trừ dấu cách '3. Doanh')", giuChu, `${tu(than).split(" ").length} từ; ${daTach.length} chỗ tách đoạn`],
  ["20 điều liên tục, 4 chương", dieu.length === 20 && dieu.every((n, i) => n === i + 1) && chuong.join() === "I,II,III,IV", `${dieu.length} điều; chương ${chuong.join(", ")}`],
  ["21 nhãn khoản / điểm chèn đứng riêng đoạn (+ b10–b12)", Object.entries(muc).every(([m, n]) => n === (m === "1a." ? 2 : 1)), JSON.stringify(muc)],
  ["Không còn nhãn khoản / điểm nằm giữa đoạn", conDan.length === 0, conDan.join(" | ") || "0 chỗ"],
  ["Chú thích không rò vào thân", ro.every(([, n]) => n === 0), JSON.stringify(Object.fromEntries(ro))],
];

const sha = (b) => createHash("sha256").update(b).digest("hex");
const dauTep = [
  "[Nguồn] Công báo nước CHXHCN Việt Nam số 303 ngày 02/6/2026 (Văn phòng Chính phủ) — https://xdcs.cdnchinhphu.vn/446259493575335936/2026/6/4/2026-303-113-vbhn-vpqh-17805650488621806185580.pdf",
  "[Ngày tải] 02/12/2026",
  "[Bản gốc] Văn bản hợp nhất số 113/VBHN-VPQH, Hà Nội ngày 20/5/2026 (hợp nhất Luật 67/2025/QH15; sửa bởi 116/2025, 127/2025, 133/2025, 141/2025, 143/2025/QH15, 09/2026/QH16) — chủ repo chuyển PDF sang .txt, tách chú thích (font 12) khỏi thân (font 14) theo cỡ chữ; chuẩn hóa ngắt đoạn bằng scripts/mis/chuan-hoa-vbhn-113.mjs, không sửa chữ",
];
const ra = [dauTep.join("\n"), ...doan, chuThich.join("\n")].join("\n\n") + "\n";
for (const [ten, dat, ct] of kiem) console.log(`${dat ? "ĐẠT " : "LỆCH"} ${ten} — ${ct}`);
if (kiem.some(([, dat]) => !dat)) process.exit(2);
writeFileSync(RA, ra);
writeFileSync("research/van-ban/KIEM_TRA_113.json", JSON.stringify({
  tep: RA, sha256_file_nhan: sha(readFileSync(tepNhan)), sha256_file_ra: sha(ra), da_tach: daTach,
  ket_qua: kiem.map(([buoc, dat, chi_tiet]) => ({ buoc, dat, chi_tiet })),
}, null, 1) + "\n");
console.log(`→ ${RA}`);
