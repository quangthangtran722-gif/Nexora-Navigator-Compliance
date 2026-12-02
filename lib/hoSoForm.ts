// Form hồ sơ 9 trường (HS1 đăng ký, HS2 hỏi bổ sung) — phần code thuần, không DB, không LLM (tests/hoSoForm.test.ts).
// Danh sách câu hỏi đến từ RPC cau_hoi_ho_so() (trường mà quy định đã duyệt của văn bản active dùng tới), không giữ danh sách
// cứng ở đây. HE_THONG §9.2: lọc theo hien_khi, hai lựa chọn để trống, gom câu hỏi theo trường.
import { evaluateCondition, LOAI_KET_LUAN, type DieuKienMayDoc, type GiaTriThuocTinh, type ThuocTinhKhachHang } from "./pipeline/ruleEngine.ts";
import { TU_DIEN_HO_SO_V1, type KieuTruong } from "./tuDienHoSo.ts";

export type LyDoTrong = "khong_chac" | "khong_muon_tra_loi";
export type CauHoi = {
  ma: string;
  cau_hoi: string;
  kieu: KieuTruong;
  lua_chon: string[] | null;
  phan: 1 | 2;
  tang: string;
  hien_khi: DieuKienMayDoc | null;
  ma_ngay: string | null;
  can_cu: { dieu_khoan: string; so_hieu: string }[]; // điều khoản đã duyệt cần trường này
};
// Hai cột của customers: thuoc_tinh[ma] = null đi kèm lý do ở thuoc_tinh_trong[ma]
export type TraLoi = { thuoc_tinh: ThuocTinhKhachHang; thuoc_tinh_trong: Record<string, LyDoTrong> };

const KHONG_CO = "khong_co"; // lựa chọn loại trừ các lựa chọn khác của câu chọn nhiều

// Trường ngày chỉ hỏi khi câu sự kiện trả lời "Có"
function ngayDuocHoi(maNgay: string, thuocTinh: ThuocTinhKhachHang): boolean | null {
  const chu = TU_DIEN_HO_SO_V1.find((t) => t.ma_ngay === maNgay);
  return chu ? thuocTinh[chu.ma] === true : null; // null = không phải trường ngày
}

export function cauHoiHien(ds: readonly CauHoi[], thuocTinh: ThuocTinhKhachHang): CauHoi[] {
  const hien = ds.filter((c) => ngayDuocHoi(c.ma, thuocTinh) ?? (c.hien_khi === null || evaluateCondition(c.hien_khi, thuocTinh[c.hien_khi.thuoc_tinh]) === true));
  // Câu ngày đứng ngay sau câu sự kiện của nó
  const laNgay = new Set(hien.filter((c) => ngayDuocHoi(c.ma, thuocTinh) !== null).map((c) => c.ma));
  return hien.filter((c) => !laNgay.has(c.ma)).flatMap((c) => [c, ...hien.filter((n) => laNgay.has(n.ma) && n.ma === c.ma_ngay)]);
}

// Ghi một câu trả lời. Có giá trị → bỏ lý do để trống; để trống → null + lý do (DB chặn trường hợp có cả hai).
export function traLoiCau(tl: TraLoi, ma: string, giaTri: GiaTriThuocTinh, lyDo?: LyDoTrong): TraLoi {
  const trong = { ...tl.thuoc_tinh_trong };
  delete trong[ma];
  // Chọn nhiều: "Không có" loại trừ các nhóm khác, theo lựa chọn vừa bấm. Không còn ô nào = chưa trả lời, không phải "không có".
  let v = giaTri;
  if (Array.isArray(v) && v.length > 1 && v.includes(KHONG_CO)) v = v.at(-1) === KHONG_CO ? [KHONG_CO] : v.filter((x) => x !== KHONG_CO);
  const chuaTraLoi = !lyDo && (v === null || v === "" || (Array.isArray(v) && v.length === 0));
  const thuocTinh = { ...tl.thuoc_tinh };
  if (chuaTraLoi) delete thuocTinh[ma];
  else thuocTinh[ma] = lyDo ? null : v;
  if (lyDo) trong[ma] = lyDo;
  return { thuoc_tinh: thuocTinh, thuoc_tinh_trong: trong };
}

// Bỏ câu trả lời của câu không còn được hiện (đổi CTCP → TNHH thì "niêm yết" cũ không được lọt vào S9). Lặp tới khi ổn định vì
// câu bị bỏ có thể là điều kiện hiện của câu khác. Trường ngoài từ điển v1 (hồ sơ cũ) giữ nguyên.
export function donTraLoi(tl: TraLoi): TraLoi {
  const thuocTinh = { ...tl.thuoc_tinh };
  const trong = { ...tl.thuoc_tinh_trong };
  for (let doi = true; doi; ) {
    doi = false;
    for (const t of TU_DIEN_HO_SO_V1) {
      const an = t.hien_khi !== null && evaluateCondition(t.hien_khi, thuocTinh[t.hien_khi.thuoc_tinh]) !== true;
      const bo = [...(an ? [t.ma] : []), ...(t.ma_ngay && (an || thuocTinh[t.ma] !== true) ? [t.ma_ngay] : [])];
      for (const ma of bo) {
        if (!(ma in thuocTinh) && !(ma in trong)) continue;
        delete thuocTinh[ma];
        delete trong[ma];
        doi = true;
      }
    }
  }
  return { thuoc_tinh: thuocTinh, thuoc_tinh_trong: trong };
}

// Trường có giá trị khác nhau giữa hai lần trả lời (kể cả trường bị donTraLoi bỏ) — để biết nghĩa vụ nào phải chạy lại S9.
// null và vắng là một: S9 đọc như nhau.
export function truongDaDoi(truoc: ThuocTinhKhachHang, sau: ThuocTinhKhachHang): string[] {
  return [...new Set([...Object.keys(truoc), ...Object.keys(sau)])].filter((ma) => JSON.stringify(truoc[ma] ?? null) !== JSON.stringify(sau[ma] ?? null));
}

// Câu hỏi bổ sung, gom theo trường: trường S9 báo thiếu + trường điều kiện hiện của chúng + trường ngày đi kèm.
// `khongHoi`: trường S9 báo thiếu mà form không hỏi (không có trong cau_hoi_ho_so, vd loai_hinh_kinh_doanh cũ) — phải hiện ra,
// không được nuốt.
export function cauHoiBoSung(ds: readonly CauHoi[], thieu: readonly string[]): { hoi: CauHoi[]; khongHoi: string[] } {
  const can = new Set(thieu);
  for (const ma of can) {
    const c = ds.find((x) => x.ma === ma);
    if (c?.hien_khi) can.add(c.hien_khi.thuoc_tinh); // Set duyệt cả phần tử vừa thêm
    if (c?.ma_ngay) can.add(c.ma_ngay);
  }
  return { hoi: ds.filter((c) => can.has(c.ma)), khongHoi: [...new Set(thieu)].filter((ma) => !ds.some((c) => c.ma === ma)) };
}

type MucDieuKien = { id: string; loai_entity: string; dieu_kien_may_doc: { thuoc_tinh: string } | null };
type Canh = { source_id: string; target_id: string | null };

// Nghĩa vụ / mức thuế phải chạy lại khi các trường này đổi: nối trực tiếp với một điều kiện dùng trường (cả hai chiều cạnh). Bao đóng ngoại lệ
// do filterDomain lo. Trường ngày kéo theo điều kiện của câu sự kiện (thời hạn dùng ngày sự kiện).
export function nghiaVuDungTruong(truong: readonly string[], entities: readonly MucDieuKien[], canh: readonly Canh[]): string[] {
  const ma = new Set([...truong, ...TU_DIEN_HO_SO_V1.filter((t) => t.ma_ngay && truong.includes(t.ma_ngay)).map((t) => t.ma)]);
  const dung = new Set(entities.filter((e) => e.dieu_kien_may_doc && ma.has(e.dieu_kien_may_doc.thuoc_tinh)).map((e) => e.id));
  const noi = new Set(dung);
  for (const c of canh) {
    if (c.target_id && dung.has(c.source_id)) noi.add(c.target_id);
    if (c.target_id && dung.has(c.target_id)) noi.add(c.source_id);
  }
  return entities.filter((e) => LOAI_KET_LUAN.includes(e.loai_entity) && noi.has(e.id)).map((e) => e.id);
}
