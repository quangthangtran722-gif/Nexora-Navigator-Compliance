"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CAU_HOI } from "@/lib/copy";
import type { CauHoi, LyDoTrong } from "@/lib/hoSoForm";
import { tenLuaChon, type GiaTriThuocTinh } from "@/lib/thuoc-tinh-format";
import { cn } from "@/lib/utils";

/*
 * 1 câu hỏi hồ sơ (từ điển 9 trường), dùng chung cho form đăng ký và "Cần bổ sung thông tin". HE_THONG §9.2:
 *  boolean → Có / Không · text → chọn 1 · text_array → chọn nhiều · date → ngày sự kiện
 *  nguyên tắc 6: hiện điều khoản cần câu này · nguyên tắc 7: "Không chắc" và "Không muốn trả lời", lưu riêng hai lý do.
 */

type Props = {
  cauHoi: CauHoi;
  value: GiaTriThuocTinh | undefined; // undefined = chưa trả lời
  trong: LyDoTrong | undefined;
  onChange: (v: GiaTriThuocTinh, lyDo?: LyDoTrong) => void;
  error?: string;
};

const LY_DO: LyDoTrong[] = ["khong_chac", "khong_muon_tra_loi"];

export function ThuocTinhField({ cauHoi: c, value, trong, onChange, error }: Props) {
  const id = `tt-${c.ma}`;
  const arr = Array.isArray(value) ? value : [];

  return (
    <fieldset className="space-y-2" aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="text-sm font-medium">{c.cau_hoi}</legend>
      {c.can_cu.length > 0 && (
        <p className="text-xs text-muted-foreground">{CAU_HOI.canCu(c.can_cu.map((x) => `${x.dieu_khoan}, ${x.so_hieu}`).join("; "))}</p>
      )}

      {c.kieu === "boolean" && (
        <div className="inline-flex rounded-lg bg-muted p-1" role="radiogroup" aria-label={c.cau_hoi}>
          {[true, false].map((opt) => (
            <button
              key={String(opt)}
              type="button"
              role="radio"
              aria-checked={value === opt}
              onClick={() => onChange(opt)}
              className={cn(
                "rounded-md px-3 py-1 text-sm transition-colors",
                value === opt ? "bg-card font-semibold text-foreground ring-1 ring-gold-edge" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {opt ? CAU_HOI.co : CAU_HOI.khong}
            </button>
          ))}
        </div>
      )}

      {c.kieu === "text" && c.lua_chon && (
        <Select
          items={c.lua_chon.map((o) => ({ value: o, label: tenLuaChon(c, o) }))}
          value={typeof value === "string" ? value : null}
          onValueChange={(v) => v != null && onChange(String(v))}
        >
          <SelectTrigger className="w-full sm:w-96" aria-label={c.cau_hoi} aria-invalid={!!error}>
            <SelectValue placeholder={CAU_HOI.chonMot} />
          </SelectTrigger>
          <SelectContent>
            {c.lua_chon.map((o) => (
              <SelectItem key={o} value={o}>
                {tenLuaChon(c, o)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {c.kieu === "text_array" && c.lua_chon && (
        <div className="space-y-2">
          {c.lua_chon.map((o) => (
            <Label key={o} className="flex items-start gap-2 leading-normal font-normal">
              <Checkbox checked={arr.includes(o)} onCheckedChange={(on) => onChange(on ? [...arr, o] : arr.filter((x) => x !== o))} />
              {tenLuaChon(c, o)}
            </Label>
          ))}
        </div>
      )}

      {c.kieu === "date" && (
        <Input
          id={id}
          type="date"
          className="w-48"
          aria-label={c.cau_hoi}
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
        />
      )}

      <div className="flex flex-wrap gap-x-5 gap-y-1">
        {LY_DO.map((l) => (
          <Label key={l} className="flex items-center gap-2 text-sm font-normal text-muted-foreground">
            <Checkbox checked={trong === l} onCheckedChange={(on) => onChange(null, on ? l : undefined)} /> {CAU_HOI.trong[l]}
          </Label>
        ))}
      </div>

      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
