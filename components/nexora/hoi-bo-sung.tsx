"use client";

import { useState } from "react";
import { MessageCircleQuestion, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ThuocTinhField } from "@/components/nexora/thuoc-tinh-field";
import { CAU_HOI, COPY } from "@/lib/copy";
import { useErrorHandler } from "@/lib/data/errors";
import { luuTraLoi } from "@/lib/data/mutations";
import { filterThenGenerate, PipelineError, toAppError } from "@/lib/data/pipeline";
import { cauHoiBoSung, cauHoiHien, nghiaVuDungTruong, traLoiCau, truongDaDoi, type CauHoi, type TraLoi } from "@/lib/hoSoForm";
import type { Customer, Diagnostic, Entity, EntityGraphRow, LyDoCanBoSung } from "@/lib/types";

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
  onDone: (message: string) => void;
};

const THU_TU: LyDoCanBoSung[] = ["thu_vien_chua_du", "can_chuyen_mon"];

export function HoiBoSung({ customer, diagnostics, entities, graph, cauHoi, onDone }: Props) {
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
          <ul className="mt-2 space-y-1">
            {n.muc.map((e) => (
              <li key={e.id}>
                {e.ten_entity} <span className="text-xs text-muted-foreground">{e.dieu_khoan}</span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
