import { Check, CircleHelp, X } from "lucide-react";

import { CAU_HOI, COPY, VI_SAO } from "@/lib/copy";
import type { LyDoDoiChieu } from "@/lib/data/queries";
import { domainLabel, formatDate } from "@/lib/labels";
import { giaiThichKetLuan } from "@/lib/pipeline/giaiThich";
import { formatGiaTri } from "@/lib/thuoc-tinh-format";
import type { Entity, ThuocTinhHoSo, TrangThaiApDung } from "@/lib/types";

/*
 * "Vì sao áp dụng cho công ty bạn" (buổi mentoring): đọc dấu vết lần đối chiếu gần nhất (pipeline_runs.output — cùng
 * nguồn với trang Cập nhật khách hàng) qua giaiThichKetLuan, nói bằng lời của doanh nghiệp, không nhắc cách hệ thống chạy.
 * Dấu vết không có / dạng cũ / lệch trạng thái: áp dụng thì chỉ nói lĩnh vực + ngày hiệu lực; không áp dụng thì không nói gì
 * (dòng "không còn áp dụng" ở màn cha đã đủ). Không tự suy lý do.
 * Không hiện cho "cần bổ sung": lý do nằm ở khối Cần bổ sung thông tin đầu trang.
 */
export function ViSaoApDung({
  trangThai,
  lyDo,
  entity,
  ngayHieuLucVanBan,
  dict,
  entities = [],
}: {
  trangThai: TrangThaiApDung;
  lyDo?: LyDoDoiChieu;
  entity?: Entity;
  ngayHieuLucVanBan?: string | null;
  dict: ThuocTinhHoSo[];
  entities?: Entity[]; // để nêu tên + điều khoản của ngoại lệ / nghĩa vụ thay thế
}) {
  if (trangThai === "chua_du_thong_tin") return null;
  const { cau, dieuKien } = giaiThichKetLuan(trangThai, lyDo);
  if (cau.kieu === "khong_co_dau_vet" && trangThai === "khong_ap_dung") return null;

  const linhVuc = entity ? domainLabel(entity.domain) : null;
  const ten = (id: string) => entities.find((e) => e.id === id);
  const coMayDoc = dieuKien.some((d) => d.hienGiaTri);

  let doan: string;
  let lienQuan: string[] = []; // ngoại lệ đã thỏa / nghĩa vụ thay thế
  let nhanLienQuan = "";
  switch (cau.kieu) {
    case "ap_dung":
    case "sap_ap_dung":
    case "khong_co_dau_vet": {
      const ngay = (cau.kieu === "khong_co_dau_vet" ? null : cau.ngayHieuLuc) ?? entity?.ngay_co_hieu_luc ?? ngayHieuLucVanBan ?? null;
      const dau =
        (linhVuc ? VI_SAO.theoDoi(linhVuc) : VI_SAO.theoDoiChung) + (cau.kieu !== "khong_co_dau_vet" && coMayDoc ? VI_SAO.dapUng : "") + ".";
      const sau = ngay ? " " + (trangThai === "sap_ap_dung" ? VI_SAO.seCoHieuLucTu(formatDate(ngay)) : VI_SAO.coHieuLucTu(formatDate(ngay))) : "";
      doan = dau + sau;
      break;
    }
    case "ngoai_linh_vuc":
      doan = VI_SAO.ngoaiLinhVuc(linhVuc ?? VI_SAO.linhVucKhac);
      break;
    case "het_hieu_luc":
      doan = VI_SAO.hetHieuLuc;
      break;
    case "dieu_kien_khong_thoa":
      doan = VI_SAO.dieuKienKhongThoa;
      break;
    case "bi_ngoai_le_bac_bo":
      doan = VI_SAO.biNgoaiLeBacBo;
      lienQuan = cau.ngoaiLe;
      nhanLienQuan = VI_SAO.ngoaiLe;
      break;
    case "bi_thay_the":
      doan = VI_SAO.biThayThe;
      lienQuan = cau.thayBang ? [cau.thayBang] : cau.ngoaiLe;
      nhanLienQuan = cau.thayBang ? VI_SAO.thayBang : VI_SAO.ngoaiLe;
      break;
    case "can_bo_sung":
      return null;
  }

  // Lý do ngoài lĩnh vực / hết hiệu lực không dựa vào điều kiện → không liệt kê
  const hienDieuKien = cau.kieu !== "khong_co_dau_vet" && cau.kieu !== "ngoai_linh_vuc" && cau.kieu !== "het_hieu_luc";

  return (
    <section className="max-w-[70ch] space-y-3" aria-label={trangThai === "khong_ap_dung" ? VI_SAO.tieuDeKhong : COPY.term.viSao}>
      <h3 className="eyebrow">{trangThai === "khong_ap_dung" ? VI_SAO.tieuDeKhong : COPY.term.viSao}</h3>
      <p className="text-[15px]">{doan}</p>
      {hienDieuKien && dieuKien.length > 0 && (
        <ul className="space-y-2 text-sm">
          {dieuKien.map((dk) => {
            const tt = dk.thuocTinh ? dict.find((t) => t.ma === dk.thuocTinh) : undefined;
            const Icon = dk.ketQua === true ? Check : dk.ketQua === false ? X : CircleHelp;
            const nhanKetQua = dk.ketQua === true ? VI_SAO.ketQua.dat : dk.ketQua === false ? VI_SAO.ketQua.khongDat : VI_SAO.ketQua.chuaXacDinh;
            return (
              <li key={dk.entityId} className="flex gap-2">
                <Icon className="mt-0.5 size-4 shrink-0 text-gold-text" aria-label={nhanKetQua} />
                <span>
                  {dk.hienGiaTri ? (
                    <>
                      {tt?.cau_hoi ?? dk.ten}: <b>{formatGiaTri(tt, dk.giaTri)}</b>
                    </>
                  ) : dk.nhom === "chung" ? (
                    VI_SAO.doiTuong(dk.ten)
                  ) : (
                    dk.ten
                  )}
                  {dk.ketQua === null && dk.lyDo && <span className="block text-xs text-muted-foreground">{CAU_HOI.lyDo[dk.lyDo]}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      )}
      {lienQuan.length > 0 && (
        <div className="space-y-1 text-sm">
          <p className="text-xs font-semibold text-muted-foreground">{nhanLienQuan}</p>
          <ul className="space-y-1">
            {/* Không tìm thấy mục (vd chưa tải) thì bỏ, không hiện mã nội bộ */}
            {lienQuan.flatMap((id) => {
              const e = ten(id);
              return e
                ? [
                    <li key={id}>
                      {e.ten_entity} {e.dieu_khoan && <span className="text-xs text-muted-foreground">{e.dieu_khoan}</span>}
                    </li>,
                  ]
                : [];
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
