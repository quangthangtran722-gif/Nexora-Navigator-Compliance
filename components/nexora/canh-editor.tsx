"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { ErrorBlock, LoadingBlock } from "@/components/nexora/data-state";
import { GroupHeader } from "@/components/nexora/group-header";
import { useAuth } from "@/lib/auth/auth-provider";
import { CANH } from "@/lib/copy-canh";
import { combine, describeError, type AppError } from "@/lib/data/errors";
import { suaCanh, themCanh, themDieuKienTay } from "@/lib/data/mutations";
import { getChunks, getEntities, getRelationships, getVanBanList } from "@/lib/data/queries";
import { rpc } from "@/lib/data/rpc";
import { useQuery } from "@/lib/data/use-query";
import { LOAI_KET_LUAN } from "@/lib/pipeline/ruleEngine";
import { normalizeForMatch } from "@/lib/pipeline/grounding";
import type { Entity, EntityRelationship, LoaiRelationship, VanBan, VanBanChunk } from "@/lib/types";

/*
 * Bước 3 (KE_HOACH_9-14_12): màn cạnh của chuyên viên. Chỉ dùng đường ghi CSDL đã có (008): INSERT / UPDATE
 * entity_relationships với session người dùng (trigger ép nguoi_tao_id = auth.uid(), ghi nguoi_sua_cuoi_id) và RPC
 * approve_relationship (người duyệt ≠ người tạo, ≠ người sửa cuối; hai đầu đã xử lý). Không có DELETE, không có script.
 * Mọi chặn quyền ở CSDL; màn chỉ nhắc trước và hiện nguyên câu lỗi của CSDL.
 *   1. Thêm cạnh: ngoại lệ bác bỏ / thay thế / điều kiện → nghĩa vụ hoặc mức thuế. Căn cứ phải khớp nguyên văn chunk của mục nguồn.
 *   2. Cạnh chờ duyệt riêng (người thêm hoặc đã sửa): Duyệt / Từ chối.
 *   3. Cạnh LLM chờ duyệt kèm mục nguồn: Sửa đích / căn cứ → chuyển sang (2). Đây là đường "sửa rồi từ chối" (nhật ký #31 d).
 */

const LOAI_TAO: LoaiRelationship[] = ["ngoai_le_bac_bo", "ngoai_le_thay_the", "dieu_kien"];
const LOAI_DIEU_KIEN = ["chu_the", "dieu_kien", "nguong"];
const selectCls = "h-9 w-full border bg-background px-2 text-sm";

export function CanhEditor() {
  const { session } = useAuth();
  const toi = session?.user.id ?? null;
  const q = useQuery(
    () => combine({ entities: getEntities(), rels: getRelationships(), chunks: getChunks(), vanBan: getVanBanList() }),
    [],
  );
  const [vbLoc, setVbLoc] = useState<string>("");

  const ctx = useMemo(() => {
    if (!q.data) return null;
    const { entities, rels, chunks, vanBan } = q.data;
    const chunkById = new Map(chunks.map((c) => [c.id, c]));
    const soHieu = (e: Entity) => vanBan.find((v) => v.id === chunkById.get(e.chunk_id)?.van_ban_id)?.so_hieu ?? "";
    const entById = new Map(entities.map((e) => [e.id, e]));
    const nhan = (e: Entity | undefined) =>
      e ? `${soHieu(e)} · ${e.dieu_khoan} · ${e.ten_entity} (${CANH.trangThai[e.trang_thai_duyet]})` : "—";
    const theoVb = (e: Entity | undefined) => !vbLoc || (e && chunkById.get(e.chunk_id)?.van_ban_id === vbLoc);
    return { entities, rels, chunks, vanBan, chunkById, entById, nhan, theoVb };
  }, [q.data, vbLoc]);

  if (q.loading) return <LoadingBlock />;
  if (q.error || !ctx) return <ErrorBlock error={q.error!} onRetry={q.reload} />;
  const { rels, vanBan, entById, theoVb } = ctx;

  const rieng = rels.filter(
    (r) => r.trang_thai_duyet === "cho_duyet" && (r.pipeline_run_id === null || r.nguoi_sua_cuoi_id !== null) && theoVb(entById.get(r.source_entity_id)),
  );
  const llm = rels.filter(
    (r) =>
      r.trang_thai_duyet === "cho_duyet" && r.pipeline_run_id !== null && r.nguoi_sua_cuoi_id === null && r.target_entity_id !== null &&
      ["dieu_kien", "ap_dung_cho", "ngoai_le_bac_bo", "ngoai_le_thay_the"].includes(r.loai_relationship) && theoVb(entById.get(r.source_entity_id)),
  );

  return (
    <div className="space-y-8">
      <label className="flex max-w-sm items-center gap-2 text-sm">
        <span className="shrink-0">{CANH.locVanBan}</span>
        <select className={selectCls} value={vbLoc} onChange={(e) => setVbLoc(e.target.value)}>
          <option value="">{CANH.tatCa}</option>
          {vanBan.map((v) => <option key={v.id} value={v.id}>{v.so_hieu}</option>)}
        </select>
      </label>
      <ThemDieuKienTay ctx={ctx} onDone={q.reload} />
      <ThemCanh ctx={ctx} onDone={q.reload} />
      <section className="space-y-3">
        <GroupHeader title={CANH.rieng.title} counts={[{ label: "chờ duyệt", n: rieng.length, tone: "action" }]} />
        {rieng.length === 0 ? <p className="text-sm text-muted-foreground">{CANH.rieng.rong}</p> : (
          <ul className="space-y-3">{rieng.map((r) => <CanhRieng key={r.id} r={r} toi={toi} ctx={ctx} onDone={q.reload} />)}</ul>
        )}
      </section>
      <section className="space-y-3">
        <GroupHeader title={CANH.llm.title} subtitle={CANH.llm.moTa} counts={[{ label: "cạnh", n: llm.length }]} />
        {llm.length === 0 ? <p className="text-sm text-muted-foreground">{CANH.llm.rong}</p> : (
          <ul className="space-y-3">{llm.map((r) => <CanhLlm key={r.id} r={r} ctx={ctx} onDone={q.reload} />)}</ul>
        )}
      </section>
    </div>
  );
}

type Ctx = {
  entities: Entity[];
  chunks: VanBanChunk[];
  vanBan: VanBan[];
  chunkById: Map<string, VanBanChunk>;
  entById: Map<string, Entity>;
  nhan: (e: Entity | undefined) => string;
  theoVb: (e: Entity | undefined) => boolean | undefined | "";
};

// Căn cứ phải là chuỗi con (đã chuẩn hóa khoảng trắng, dấu nháy, gạch nối) của chunk chứa mục nguồn — cùng chuẩn với grounding.ts
function khopNguyenVan(canCu: string, chunk: VanBanChunk | undefined): boolean {
  const c = normalizeForMatch(canCu);
  return c.length >= 10 && !!chunk && normalizeForMatch(chunk.noi_dung).includes(c);
}

function loiCsdl(err: AppError): string {
  return err.message ? `${describeError(err)} (${err.message})` : describeError(err);
}

function ThemDieuKienTay({ ctx, onDone }: { ctx: Ctx & { vbLoc?: string }; onDone: () => void }) {
  const [chunkId, setChunkId] = useState("");
  const [dieuKhoan, setDieuKhoan] = useState("");
  const [ten, setTen] = useState("");
  const [trich, setTrich] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const chunk = ctx.chunks.find((c) => c.id === chunkId);
  const vb = ctx.vanBan.find((v) => v.id === chunk?.van_ban_id);
  const soDieu = Number(dieuKhoan.trim().match(/^Điều (\d+)(?!\d)/)?.[1] ?? NaN);
  const khop = trich.trim().length >= 20 && khopNguyenVan(trich, chunk);
  const hopLe = !!chunk && !!vb && Number.isInteger(soDieu) && ten.trim().length > 0 && khop;

  async function gui() {
    if (!hopLe || !chunk || !vb) return;
    setBusy(true);
    setMsg(null);
    const res = await themDieuKienTay({
      chunk_id: chunk.id, ten_entity: ten.trim(), mo_ta: ten.trim(), so_dieu: soDieu, dieu_khoan: dieuKhoan.trim(),
      noi_dung_goc: trich.trim(), domain: vb.domains[0],
    });
    setBusy(false);
    if (res.error) return setMsg({ ok: false, text: loiCsdl(res.error) });
    setMsg({ ok: true, text: CANH.tay.daThem });
    setTen("");
    setTrich("");
    onDone();
  }

  return (
    <section className="space-y-3 border bg-card p-4">
      <h2 className="text-[15px] font-semibold">{CANH.tay.title}</h2>
      <p className="text-sm text-muted-foreground">{CANH.tay.moTa}</p>
      <label className="block space-y-1 text-sm">
        <span>{CANH.tay.phan}</span>
        <select className={selectCls} value={chunkId} onChange={(e) => setChunkId(e.target.value)}>
          <option value="">{CANH.tao.chon}</option>
          {ctx.chunks.filter((c) => ctx.theoVb(ctx.entities.find((e) => e.chunk_id === c.id)) !== false).map((c) => (
            <option key={c.id} value={c.id}>
              {ctx.vanBan.find((v) => v.id === c.van_ban_id)?.so_hieu} · {c.dieu_khoan_range ?? c.thu_tu}{c.tieu_de ? ` · ${c.tieu_de}` : ""}
            </option>
          ))}
        </select>
      </label>
      <label className="block space-y-1 text-sm">
        <span>{CANH.tay.dieuKhoan}</span>
        <input className={selectCls} value={dieuKhoan} onChange={(e) => setDieuKhoan(e.target.value)} />
        {dieuKhoan.trim() && !Number.isInteger(soDieu) && <span className="text-xs text-destructive">{CANH.tay.dieuKhoanSai}</span>}
      </label>
      <label className="block space-y-1 text-sm">
        <span>{CANH.tay.ten}</span>
        <input className={selectCls} value={ten} onChange={(e) => setTen(e.target.value)} />
      </label>
      <label className="block space-y-1 text-sm">
        <span>{CANH.tay.trich}</span>
        <Textarea value={trich} onChange={(e) => setTrich(e.target.value)} rows={3} />
        {trich.trim() && (
          <span className={khop ? "text-xs text-muted-foreground" : "text-xs text-destructive"}>
            {trich.trim().length < 20 ? CANH.tay.trichNgan : khop ? CANH.tao.canCuKhop : CANH.tao.canCuKhongKhop}
          </span>
        )}
      </label>
      <div className="flex items-center justify-end gap-3">
        {msg && <span role={msg.ok ? "status" : "alert"} className={msg.ok ? "text-sm" : "text-sm text-destructive"}>{msg.text}</span>}
        <Button onClick={gui} disabled={busy || !hopLe}>{CANH.tay.gui}</Button>
      </div>
    </section>
  );
}

function ThemCanh({ ctx, onDone }: { ctx: Ctx; onDone: () => void }) {
  const [loai, setLoai] = useState<LoaiRelationship>("ngoai_le_bac_bo");
  const [dich, setDich] = useState("");
  const [nguon, setNguon] = useState("");
  const [motPhan, setMotPhan] = useState(false);
  const [canCu, setCanCu] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const conSong = ctx.entities.filter((e) => e.trang_thai_duyet !== "tu_choi" && ctx.theoVb(e));
  const dsDich = conSong.filter((e) => LOAI_KET_LUAN.includes(e.loai_entity));
  const dsNguon = conSong.filter((e) => e.id !== dich && (loai === "dieu_kien" ? LOAI_DIEU_KIEN.includes(e.loai_entity) : true));
  const eNguon = ctx.entById.get(nguon);
  const khop = khopNguyenVan(canCu, eNguon ? ctx.chunkById.get(eNguon.chunk_id) : undefined);
  const laNgoaiLe = loai !== "dieu_kien";

  async function gui() {
    if (!eNguon || !dich || !khop) return;
    setBusy(true);
    setMsg(null);
    const res = await themCanh({
      chunk_id: eNguon.chunk_id, source_entity_id: eNguon.id, target_entity_id: dich, loai_relationship: loai,
      can_cu: canCu.trim(), chi_mot_phan: laNgoaiLe && motPhan,
    });
    setBusy(false);
    if (res.error) return setMsg({ ok: false, text: loiCsdl(res.error) });
    setMsg({ ok: true, text: CANH.tao.daThem });
    setNguon("");
    setCanCu("");
    setMotPhan(false);
    onDone();
  }

  return (
    <section className="space-y-3 border bg-card p-4">
      <h2 className="text-[15px] font-semibold">{CANH.tao.title}</h2>
      <label className="block space-y-1 text-sm">
        <span>{CANH.tao.loai}</span>
        <select className={selectCls} value={loai} onChange={(e) => { setLoai(e.target.value as LoaiRelationship); setNguon(""); }}>
          {LOAI_TAO.map((l) => <option key={l} value={l}>{CANH.loai[l as keyof typeof CANH.loai]}</option>)}
        </select>
      </label>
      <label className="block space-y-1 text-sm">
        <span>{CANH.tao.dich}</span>
        <select className={selectCls} value={dich} onChange={(e) => setDich(e.target.value)}>
          <option value="">{CANH.tao.chon}</option>
          {dsDich.map((e) => <option key={e.id} value={e.id}>{ctx.nhan(e)}</option>)}
        </select>
      </label>
      <label className="block space-y-1 text-sm">
        <span>{CANH.tao.nguon}</span>
        <select className={selectCls} value={nguon} onChange={(e) => setNguon(e.target.value)}>
          <option value="">{CANH.tao.chon}</option>
          {dsNguon.map((e) => <option key={e.id} value={e.id}>{ctx.nhan(e)}</option>)}
        </select>
      </label>
      {laNgoaiLe && (
        <label className="flex items-center gap-2 text-sm">
          <Checkbox checked={motPhan} onCheckedChange={(v) => setMotPhan(v === true)} />
          {CANH.tao.chiMotPhan}
        </label>
      )}
      <label className="block space-y-1 text-sm">
        <span>{CANH.tao.canCu}</span>
        <Textarea value={canCu} onChange={(e) => setCanCu(e.target.value)} rows={3} />
        {canCu.trim() && (
          <span className={khop ? "text-xs text-muted-foreground" : "text-xs text-destructive"}>{khop ? CANH.tao.canCuKhop : CANH.tao.canCuKhongKhop}</span>
        )}
      </label>
      <div className="flex items-center justify-end gap-3">
        {msg && <span role={msg.ok ? "status" : "alert"} className={msg.ok ? "text-sm" : "text-sm text-destructive"}>{msg.text}</span>}
        <Button onClick={gui} disabled={busy || !eNguon || !dich || !khop}>{CANH.tao.gui}</Button>
      </div>
    </section>
  );
}

function CanhRieng({ r, toi, ctx, onDone }: { r: EntityRelationship; toi: string | null; ctx: Ctx; onDone: () => void }) {
  const [ghiChu, setGhiChu] = useState("");
  const [busy, setBusy] = useState(false);
  const [loi, setLoi] = useState<string | null>(null);
  const src = ctx.entById.get(r.source_entity_id);
  const dst = r.target_entity_id ? ctx.entById.get(r.target_entity_id) : undefined;
  const ai = (id: string | null, laLlm = false) => (id === null ? (laLlm ? CANH.rieng.llm : "—") : id === toi ? CANH.rieng.ban : CANH.rieng.khac);
  const cuaToi = (r.pipeline_run_id === null && r.nguoi_tao_id === toi) || r.nguoi_sua_cuoi_id === toi;
  const dauCho = src?.trang_thai_duyet === "cho_duyet" || dst?.trang_thai_duyet === "cho_duyet";

  async function quyet(qd: "da_duyet" | "tu_choi") {
    setBusy(true);
    setLoi(null);
    const res = await rpc("approve_relationship", { p_relationship_id: r.id, p_quyet_dinh: qd, p_ghi_chu: ghiChu.trim() || undefined });
    setBusy(false);
    if (res.error) return setLoi(loiCsdl(res.error));
    onDone();
  }

  return (
    <li className="space-y-2 border bg-card p-4 text-sm">
      <p>
        <span className="font-medium">{ctx.nhan(src)}</span>
        <span className="text-muted-foreground"> — {CANH.loai[r.loai_relationship as keyof typeof CANH.loai] ?? r.loai_relationship}{r.chi_mot_phan ? `, ${CANH.tao.chiMotPhan.toLowerCase()}` : ""} → </span>
        <span className="font-medium">{dst ? ctx.nhan(dst) : r.target_ref_text}</span>
      </p>
      <p className="border-l-2 pl-2 text-xs italic text-muted-foreground">“{r.can_cu}”</p>
      <p className="text-xs text-muted-foreground">
        {CANH.rieng.nguoiTao}: {ai(r.nguoi_tao_id, r.pipeline_run_id !== null)}
        {r.nguoi_sua_cuoi_id && ` · ${CANH.rieng.nguoiSua}: ${ai(r.nguoi_sua_cuoi_id)}`}
      </p>
      {cuaToi && <p className="text-xs">{CANH.rieng.canNguoiKhac}</p>}
      {dauCho && <p className="text-xs">{CANH.rieng.dauChuaDuyet}</p>}
      <Textarea value={ghiChu} onChange={(e) => setGhiChu(e.target.value)} rows={2} placeholder={CANH.rieng.ghiChu} />
      <div className="flex items-center justify-end gap-2">
        {loi && <span role="alert" className="text-sm text-destructive">{loi}</span>}
        <Button variant="outline" disabled={busy || !ghiChu.trim()} onClick={() => quyet("tu_choi")}>{CANH.rieng.tuChoi}</Button>
        <Button disabled={busy} onClick={() => quyet("da_duyet")}>{CANH.rieng.duyet}</Button>
      </div>
    </li>
  );
}

function CanhLlm({ r, ctx, onDone }: { r: EntityRelationship; ctx: Ctx; onDone: () => void }) {
  const [mo, setMo] = useState(false);
  const [dich, setDich] = useState(r.target_entity_id ?? "");
  const [canCu, setCanCu] = useState(r.can_cu);
  const [busy, setBusy] = useState(false);
  const [loi, setLoi] = useState<string | null>(null);
  const src = ctx.entById.get(r.source_entity_id);
  const dst = r.target_entity_id ? ctx.entById.get(r.target_entity_id) : undefined;
  const khop = khopNguyenVan(canCu, src ? ctx.chunkById.get(r.chunk_id) : undefined);
  const doi = dich !== r.target_entity_id || canCu.trim() !== r.can_cu;

  async function luu() {
    setBusy(true);
    setLoi(null);
    const res = await suaCanh(r.id, { target_entity_id: dich, can_cu: canCu.trim() });
    setBusy(false);
    if (res.error) return setLoi(loiCsdl(res.error));
    setMo(false);
    onDone();
  }

  return (
    <li className="space-y-2 border bg-card p-4 text-sm">
      <p>
        <span className="font-medium">{ctx.nhan(src)}</span>
        <span className="text-muted-foreground"> — {r.loai_relationship} → </span>
        <span className="font-medium">{ctx.nhan(dst)}</span>
      </p>
      <p className="border-l-2 pl-2 text-xs italic text-muted-foreground">“{r.can_cu}”</p>
      {!mo ? (
        <div className="flex justify-end"><Button variant="outline" onClick={() => setMo(true)}>{CANH.llm.sua}</Button></div>
      ) : (
        <div className="space-y-2">
          <label className="block space-y-1">
            <span>{CANH.llm.dichMoi}</span>
            <select className={selectCls} value={dich} onChange={(e) => setDich(e.target.value)}>
              {ctx.entities.filter((e) => e.id !== r.source_entity_id && e.trang_thai_duyet !== "tu_choi" && ctx.theoVb(e)).map((e) => (
                <option key={e.id} value={e.id}>{ctx.nhan(e)}</option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span>{CANH.tao.canCu}</span>
            <Textarea value={canCu} onChange={(e) => setCanCu(e.target.value)} rows={3} />
            <span className={khop ? "text-xs text-muted-foreground" : "text-xs text-destructive"}>{khop ? CANH.tao.canCuKhop : CANH.tao.canCuKhongKhop}</span>
          </label>
          <div className="flex items-center justify-end gap-2">
            {loi && <span role="alert" className="text-sm text-destructive">{loi}</span>}
            <Button variant="outline" onClick={() => { setMo(false); setDich(r.target_entity_id ?? ""); setCanCu(r.can_cu); }}>{CANH.llm.huy}</Button>
            <Button disabled={busy || !doi || !khop} onClick={luu}>{CANH.llm.luu}</Button>
          </div>
        </div>
      )}
    </li>
  );
}
