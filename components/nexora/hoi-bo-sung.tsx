"use client";

import { useState } from "react";
import { MessageCircleQuestion, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { InsetBlock } from "@/components/nexora/inset-block";
import { ToanVanDieu } from "@/components/nexora/toan-van-dieu";
import { ThuocTinhField } from "@/components/nexora/thuoc-tinh-field";
import { CAU_HOI, COPY } from "@/lib/copy";
import { useErrorHandler } from "@/lib/data/errors";
import { luuTraLoi } from "@/lib/data/mutations";
import { filterThenGenerate, PipelineError, toAppError } from "@/lib/data/pipeline";
import type { LyDoDoiChieu } from "@/lib/data/queries";
import { giaiThichKetLuan } from "@/lib/pipeline/giaiThich";
import { cauHoiBoSung, cauHoiHien, nghiaVuDungTruong, traLoiCau, truongDaDoi, type CauHoi, type TraLoi } from "@/lib/hoSoForm";
import type { Customer, Diagnostic, Entity, EntityGraphRow, LyDoCanBoSung, VanBanChunk } from "@/lib/types";

/*
 * "Cần bổ sung thông tin" (HS2, HE_THONG §9.2 phần 2, §11): câu hỏi gom theo TRƯỜNG — một câu doanh thu cho mọi nghĩa vụ dùng nó.
 * Trả lời → ghi customers → chạy lại S9 cho ĐÚNG các nghĩa vụ dùng trường vừa đổi (backend, không LLM) → áp dụng thì soạn việc
 * → màn cha đọc lại diagnostics. Nghĩa vụ thiếu vì lý do khác hồ sơ vẫn liệt kê kèm lý do: người đầu mối phải thấy chúng.
 */

type Props = {
  customer: Customer;
  diagnostics: Diagnostic[]; // chỉ dòng chua_du_thong_tin
  entities: Entity[];
  graph: EntityGraphRow[];
  cauHoi: CauHoi[];
  lyDo: Record<string, LyDoDoiChieu>; // dấu vết S9 theo entity_id (cùng nguồn với "Vì sao áp dụng")
  chunks: VanBanChunk[]; // toàn văn Điều (nút "Xem toàn văn Điều N")
  onDone: (message: string) => void;
};

type DongGayRa = { id: string; dieuKhoan: string | undefined; nguyenVan: string; lyDo: LyDoCanBoSung[] };

const THU_TU: LyDoCanBoSung[] = ["thu_vien_chua_du", "can_chuyen_mon"];

export function HoiBoSung({ customer, diagnostics, entities, graph, cauHoi, lyDo, chunks, onDone }: Props) {
  const [traLoi, setTraLoi] = useState<TraLoi>({ thuoc_tinh: customer.thuoc_tinh, thuoc_tinh_trong: customer.thuoc_tinh_trong });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const handleError = useErrorHandler();

  const { hoi, khongHoi } = cauHoiBoSung(cauHoi, diagnostics.flatMap((d) => d.thuoc_tinh_thieu));
  const hien = cauHoiHien(hoi, traLoi.thuoc_tinh);
  const coDoi = JSON.stringify(traLoi) !== JSON.stringify({ thuoc_tinh: customer.thuoc_tinh, thuoc_tinh_trong: customer.thuoc_tinh_trong });

  const tenNghiaVu = (ds: Diagnostic[]) => [...new Set(ds.map((d) => d.entity_id))].map((id) => entities.find((e) => e.id === id)).filter((e): e is Entity => !!e);
  const khac = [
    ...THU_TU.map((l) => ({ khoa: l as string, tieuDe: CAU_HOI.lyDo[l], muc: tenNghiaVu(diagnostics.filter((d) => d.ly_do.includes(l))) })),
    { khoa: "khong_hoi", tieuDe: CAU_HOI.khongHoi, muc: tenNghiaVu(diagnostics.filter((d) => d.thuoc_tinh_thieu.some((m) => khongHoi.includes(m)))) },
  ].filter((n) => n.muc.length > 0);

  /*
   * Dòng gây ra "cần bổ sung" của một mục, đọc từ dấu vết S9 (không tính lại):
   * - điều kiện chưa xác định mà không phải do hồ sơ thiếu (C4–C7, chưa phân loại) — hồ sơ thiếu đã có câu hỏi phía trên;
   * - ngoại lệ chưa xác định.
   * Mỗi dòng: điều khoản + nguyên văn (can_cu của cạnh trỏ vào mục → noi_dung_goc → bỏ dòng). Không lấy ten_entity
   * làm dòng chính: tên do máy đặt, có thể sai nghĩa. Không có dấu vết / dạng cũ → không có dòng nào, giữ như cũ.
   */
  function dongGayRa(mucId: string): DongGayRa[] {
    const { cau, dieuKien, ngoaiLe } = giaiThichKetLuan("chua_du_thong_tin", lyDo[mucId]);
    if (cau.kieu === "khong_co_dau_vet") return [];
    const nguon = [
      ...dieuKien.filter((d) => d.ketQua === null && d.lyDo !== "ho_so_thieu").map((d) => ({ id: d.entityId, lyDo: d.lyDo ? [d.lyDo] : [] })),
      ...ngoaiLe.filter((n) => n.ket_qua === "chua_xac_dinh").map((n) => ({ id: n.entity_id, lyDo: n.ly_do })),
    ];
    return nguon.flatMap(({ id, lyDo: ld }) => {
      const e = entities.find((x) => x.id === id);
      const canh = graph.find((g) => g.source_id === id && g.target_id === mucId);
      const nguyenVan = canh?.can_cu || e?.noi_dung_goc;
      return nguyenVan ? [{ id, dieuKhoan: e?.dieu_khoan, nguyenVan, lyDo: [...new Set(ld)] }] : [];
    });
  }

  async function submit() {
    setBusy(true);
    setError(null);
    const { data, error: err } = await luuTraLoi(customer.id, traLoi);
    if (err) {
      setBusy(false);
      return setError(handleError(err)); // PT400: giá trị sai kiểu / ngoài lựa chọn — message từ DB
    }
    const ids = nghiaVuDungTruong(truongDaDoi(customer.thuoc_tinh, data.thuoc_tinh), entities, graph);
    try {
      if (ids.length > 0) {
        const { filter } = await filterThenGenerate({ customer_id: customer.id, entity_ids: ids });
        onDone(CAU_HOI.daCapNhat(filter.ket_qua.length, filter.ket_qua.filter((k) => k.trang_thai_ap_dung === "chua_du_thong_tin").length));
      } else onDone(CAU_HOI.daLuu);
    } catch (e) {
      // Câu trả lời đã lưu; chỉ bước đối chiếu lại hỏng
      const chiTiet = (e instanceof PipelineError ? handleError(toAppError(e)) : null) ?? COPY.state.saveError;
      setError(`${CAU_HOI.luuNhungChuaDoiChieu} ${chiTiet}`);
    }
    setBusy(false);
  }

  return (
    <div className="space-y-3">
      {hien.length > 0 && (
        <Card className="ring-1 ring-status-chua-du-tt/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircleQuestion className="size-4 text-status-chua-du-tt" aria-hidden /> {CAU_HOI.tieuDe}
            </CardTitle>
            <CardDescription>{CAU_HOI.moTa}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {hien.map((c) => (
              <ThuocTinhField
                key={c.ma}
                cauHoi={c}
                value={traLoi.thuoc_tinh[c.ma]}
                trong={traLoi.thuoc_tinh_trong[c.ma]}
                onChange={(v, l) => setTraLoi((t) => traLoiCau(t, c.ma, v, l))}
              />
            ))}
            {error && (
              <p className="bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">
                {error}
              </p>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={submit} disabled={busy || !coDoi}>
              <Send /> {CAU_HOI.luu}
            </Button>
          </CardFooter>
        </Card>
      )}

      {khac.map((n) => (
        <details key={n.khoa} className="border bg-card px-4 py-3 text-sm">
          <summary className="cursor-pointer">
            {n.tieuDe} ({n.muc.length})
          </summary>
          <ul className="mt-2 space-y-3">
            {n.muc.map((e) => {
              const gayRa = dongGayRa(e.id);
              return (
                <li key={e.id} className="space-y-2">
                  <p>
                    {e.ten_entity} <span className="text-xs text-muted-foreground">{e.dieu_khoan}</span>
                  </p>
                  {gayRa.length > 0 && (
                    <ul className="space-y-2.5 border-l pl-3">
                      {gayRa.map((g) => (
                        <li key={g.id} className="space-y-1.5">
                          {g.dieuKhoan && <p className="font-medium">{g.dieuKhoan}</p>}
                          <InsetBlock as="blockquote" className="text-muted-foreground">
                            {g.nguyenVan}
                          </InsetBlock>
                          <ToanVanDieu entity={entities.find((x) => x.id === g.id)} chunks={chunks} trich={g.nguyenVan} />
                          {g.lyDo.length > 0 && <p className="text-xs text-muted-foreground">{g.lyDo.map((l) => CAU_HOI.lyDo[l]).join(" · ")}</p>}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </details>
      ))}
    </div>
  );
}
