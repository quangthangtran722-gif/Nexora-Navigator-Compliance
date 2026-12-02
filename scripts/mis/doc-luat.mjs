// Đọc file luật (.txt / .md) thành Điều → khoản → điểm. Dùng chung cho bộ lọc lát (loc-lat-tndn.mjs) và script nạp lát (nap-lat-tndn.mjs)
// để "đơn vị" ở hai nơi là một. `dong` giữ nguyên văn từng đoạn để ghép chunk.
import { readFileSync } from "node:fs";

const sach = (s) => s.replace(/\*\*|\*|\\(?=[.\-()])/g, "").replace(/\[\d+\]/g, "").trim();

export function docLuat(file) {
  // Thân điều luật dừng ở trang xác thực / dòng phân cách chú thích của VBHN
  const dong = readFileSync(file, "utf8").split(/^(?:XÁC THỰC VĂN BẢN HỢP NHẤT|={20,})/mu)[0].split(/\r?\n/).map(sach).filter(Boolean);
  const dieu = [];
  for (const d of dong) {
    const mDieu = d.match(/^Điều (\d+)\.\s*(.*)$/u);
    if (mDieu) { dieu.push({ so: +mDieu[1], ten: mDieu[2], dong: d, khoan: [] }); continue; }
    const cur = dieu.at(-1);
    // Tên chương là dòng in hoa sau "Chương N" — không thuộc khoản nào
    if (!cur || /^(Chương|Mục) [IVXLC\d]+/u.test(d) || (d.length > 5 && d === d.toLocaleUpperCase("vi") && /\p{L}/u.test(d))) continue;
    const mK = d.match(/^(\d+[a-z]?)\.\s+(.*)$/u);
    if (mK) { cur.khoan.push({ so: mK[1], dan: mK[2], dong: [d], diem: [] }); continue; }
    const k = cur.khoan.at(-1);
    if (!k) { cur.khoan.push({ so: "0", dan: d, dong: [d], diem: [] }); continue; }
    // "b1)" sau điểm có câu dẫn ("b) …, bao gồm:") là TIỂU điểm của điểm đó; "e1)" sau điểm đã kết thúc là điểm chèn thêm (VBHN)
    const mD = d.match(/^([a-zđ]\d{0,2})\)\s+(.*)$/u);
    const p = k.diem.at(-1);
    const tieuDiem = mD && /\d/.test(mD[1]) && p?.so === mD[1][0] && p.coDan;
    if (mD && !tieuDiem) k.diem.push({ so: mD[1], text: mD[2], dong: [d], coDan: mD[2].endsWith(":") });
    else if (p) { p.text += " " + d; p.dong.push(d); }
    else { k.dan += " " + d; k.dong.push(d); }
  }
  return dieu;
}

export const maDonVi = (u) => `Đ${u.dieu} k${u.khoan}${u.diem ? ` ${u.diem}` : ""}`;
