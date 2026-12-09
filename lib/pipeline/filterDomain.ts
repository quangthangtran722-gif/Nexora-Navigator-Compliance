// S9 + S10 phía DB — đọc thư viện đã duyệt + hồ sơ, gọi ruleEngine.ts (code thuần, KHÔNG LLM), ghi diagnostics.
// Log vào pipeline_runs với model / prompt_version = null (CHECK pipeline_runs_rule_engine_khong_ai). Viết lại 23/11 cho S9 mới:
// đọc cạnh từ view canh_dieu_kien_nghia_vu (mọi trạng thái duyệt), KHÔNG lọc điều kiện có dieu_kien_may_doc null, có ngoại lệ,
// quét một phần kèm bao đóng, ngày đánh giá truyền được, ghi ly_do + ngay_danh_gia (migration 009).

import type { SupabaseClient } from "@supabase/supabase-js";
import { ApiError, fromDb } from "@/lib/api/http";
import { MA_NGAY_THEO_TRUONG } from "@/lib/tuDienHoSo";
import {
  baoDongQuet,
  dungThuVien,
  LOAI_KET_LUAN,
  quetKhachHang,
  thuocTinhRuleEngine,
  todayInVietnam,
  type BoMa,
  type DanhGia,
  type DongCanhView,
  type EntityThuVien,
  type LyDoCanBoSung,
  type ThuocTinhKhachHang,
  type TuDienHoSo,
  type TrangThaiApDung,
} from "./ruleEngine";
import { CHUA_GAN_PHONG, phanBoDiagnostic, phongBanNhan } from "./phanBoDiagnostic";
import { failRun, finishRun, startRun } from "./runs";

export type FilterKetQua = {
  entity_id: string;
  trang_thai_ap_dung: TrangThaiApDung;
  ly_do?: LyDoCanBoSung[]; // vắng ở lượt quét trước S9 mới (đọc lại từ pipeline_runs)
  thuoc_tinh_thieu: string[];
  diagnostic_ids: string[];
};

// ten_entity / dieu_khoan / van_ban: cho /api/onboard hiển thị
export type FilterKetQuaDayDu = FilterKetQua & {
  loai_entity?: string; // vắng ở lượt quét trước 011 = hanh_vi
  ten_entity: string;
  dieu_khoan: string;
  van_ban: { so_hieu: string; ten_van_ban: string };
};

export type FilterResult = { run_id: string; ngay_danh_gia: string; ket_qua: FilterKetQuaDayDu[] };

// Mục được kết luận: nghĩa vụ hoặc mức thuế (LOAI_KET_LUAN)
type HanhViRow = {
  id: string;
  loai_entity: string;
  ten_entity: string;
  dieu_khoan: string;
  domain: string;
  primary_departments: string[];
  ngay_co_hieu_luc: string | null;
  ngay_het_hieu_luc: string | null;
  pham_vi: "chung" | "co_dieu_kien" | null;
  chunk: { van_ban: { so_hieu: string; ten_van_ban: string; ngay_hieu_luc: string; trang_thai: string } };
};

type DiagnosticRow = {
  id: string;
  entity_id: string;
  department_id: string | null;
  trang_thai_ap_dung: TrangThaiApDung;
  thuoc_tinh_thieu: string[];
  trang_thai_duyet: string;
};

const COT_ENTITY = "id, ten_entity, loai_entity, trang_thai_duyet, pham_vi, ma_dieu_kien, dieu_kien_may_doc, khong_hinh_thuc_hoa, van_ban_dan_chieu";

export async function filterDomain(
  supabase: SupabaseClient,
  customerId: string,
  // kichHoat: điểm kích hoạt, chỉ để ghi log — logic không rẽ nhánh theo nó (2 chiều dùng chung 1 hàm)
  options: {
    entityId?: string;
    entityIds?: string[]; // hỏi bổ sung: mọi nghĩa vụ dùng một trường
    ngayDanhGia?: string; // "YYYY-MM-DD"; mặc định hôm nay giờ Việt Nam
    parentRunId?: string | null;
    kichHoat?: "filter" | "rescan" | "onboard";
    nguoiKichHoat?: string;
  } = {},
): Promise<FilterResult> {
  const { data: customer, error } = await supabase
    .from("customers")
    .select("id, nganh, quy_mo, domains, thuoc_tinh")
    .eq("id", customerId)
    .maybeSingle<{ id: string; nganh: string | null; quy_mo: string | null; domains: string[]; thuoc_tinh: ThuocTinhKhachHang }>();
  if (error) throw fromDb(error);
  if (!customer) throw new ApiError(404, "Không tìm thấy khách hàng", "PT404");

  const ngayDanhGia = options.ngayDanhGia ?? todayInVietnam();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ngayDanhGia)) throw new ApiError(400, "ngay_danh_gia phải có dạng YYYY-MM-DD", "PT400");
  const canQuet = options.entityIds ?? (options.entityId ? [options.entityId] : null);
  const thuocTinh = thuocTinhRuleEngine(customer);
  const runId = await startRun(
    supabase,
    { pipeline_name: "filter_domain", customer_id: customerId, parent_run_id: options.parentRunId ?? null },
    {
      customer_id: customerId,
      entity_id: options.entityId ?? null,
      entity_ids: canQuet,
      kich_hoat: options.kichHoat ?? "filter",
      ...(options.nguoiKichHoat ? { nguoi_kich_hoat: options.nguoiKichHoat } : {}),
      hom_nay: ngayDanhGia, // giữ tên khóa cũ: migration 009 đọc khóa này cho ngay_danh_gia dòng cũ
      ngay_danh_gia: ngayDanhGia,
      customer_domains: customer.domains,
      thuoc_tinh: thuocTinh,
    },
  );

  const trace: Record<string, unknown>[] = [];
  try {
    // Nạp toàn bộ nghĩa vụ đã duyệt của văn bản active (thư viện MVP nhỏ), tính trên bao đóng, ghi tập cần ghi
    const tatCa = await loadHanhVi(supabase);
    if (canQuet) {
      const thieu = canQuet.filter((id) => !tatCa.some((h) => h.id === id));
      if (thieu.length) throw new ApiError(404, "Không tìm thấy nghĩa vụ đã duyệt thuộc văn bản đang hiệu lực", "PT404");
    }
    const viewRows = await loadCanh(supabase, tatCa.map((h) => h.id));
    const { ghi, tinh } = canQuet ? baoDongQuet(canQuet, viewRows as never) : { ghi: null, tinh: null };
    const hanhVi = tinh ? tatCa.filter((h) => tinh.has(h.id)) : tatCa;
    const rows = viewRows.filter((r) => hanhVi.some((h) => h.id === r.hanh_vi_id));
    const [daDoc, boMa, tuDien, thoiHan, departments] = await Promise.all([
      loadEntities(supabase, [...new Set(rows.map((r) => r.entity_id))]),
      loadBoMa(supabase),
      loadTuDien(supabase),
      loadThoiHan(supabase, hanhVi.map((h) => h.id), rows),
      loadDepartments(supabase, customerId),
    ]);
    const { canh, entities } = dungThuVien(rows, daDoc);

    const danhGiaTheoHanhVi = quetKhachHang({
      nghiaVu: hanhVi.map((h) => ({
        id: h.id, domain: h.domain, ngayHieuLuc: h.ngay_co_hieu_luc ?? h.chunk.van_ban.ngay_hieu_luc,
        ngayHetHieuLuc: h.ngay_het_hieu_luc, phamVi: h.pham_vi,
      })),
      canh, entities, thoiHan, maNgayTheoTruong: MA_NGAY_THEO_TRUONG,
      customerDomains: customer.domains, thuocTinh, ngayDanhGia, boMa, tuDien,
    });

    const ghiHanhVi = ghi ? hanhVi.filter((h) => ghi.has(h.id)) : hanhVi;
    const existing = await loadDiagnostics(supabase, customerId, ghi ? ghiHanhVi.map((h) => h.id) : null);
    const ketQua: FilterKetQuaDayDu[] = [];
    for (const h of ghiHanhVi) {
      const danhGia = danhGiaTheoHanhVi.get(h.id)!;
      const { ids, ghiChu } = await syncDiagnostics(supabase, {
        customerId, runId, ngayDanhGia, hanhVi: h, danhGia, departments,
        existing: existing.filter((d) => d.entity_id === h.id),
      });
      ketQua.push({
        entity_id: h.id,
        trang_thai_ap_dung: danhGia.trang_thai_ap_dung,
        ly_do: danhGia.ly_do,
        thuoc_tinh_thieu: danhGia.thuoc_tinh_thieu,
        diagnostic_ids: ids,
        loai_entity: h.loai_entity,
        ten_entity: h.ten_entity,
        dieu_khoan: h.dieu_khoan,
        van_ban: { so_hieu: h.chunk.van_ban.so_hieu, ten_van_ban: h.chunk.van_ban.ten_van_ban },
      });
      // S10: căn cứ, trường + giá trị hồ sơ đã dùng (trong dieu_kien), lý do, ngày đánh giá
      trace.push({
        entity_id: h.id, loai_entity: h.loai_entity, ten_entity: h.ten_entity, dieu_khoan: h.dieu_khoan, so_hieu: h.chunk.van_ban.so_hieu,
        ten_van_ban: h.chunk.van_ban.ten_van_ban, ...danhGia, diagnostic_ids: ids, ghi_chu: ghiChu,
      });
    }

    // Quét toàn bộ: diagnostic của entity không còn là nghĩa vụ đã duyệt thuộc văn bản active mà còn cho_duyet → khong_ap_dung
    const moCoi = canQuet ? [] : await donMoCoi(supabase, runId, existing, new Set(hanhVi.map((h) => h.id)));

    await finishRun(supabase, runId, { ket_qua: trace, diagnostic_mo_coi: moCoi });
    return { run_id: runId, ngay_danh_gia: ngayDanhGia, ket_qua: ketQua };
  } catch (err) {
    await failRun(supabase, runId, err, { ket_qua: trace });
    throw err;
  }
}

// Nghĩa vụ, mức thuế đã duyệt (RLS: khách hàng chỉ thấy da_duyet) thuộc văn bản đang hiệu lực
async function loadHanhVi(supabase: SupabaseClient): Promise<HanhViRow[]> {
  const { data, error } = await supabase
    .from("entities")
    .select(
      "id, loai_entity, ten_entity, dieu_khoan, domain, primary_departments, ngay_co_hieu_luc, ngay_het_hieu_luc, pham_vi, " +
        "chunk:chunk_id!inner (van_ban:van_ban_id!inner (so_hieu, ten_van_ban, ngay_hieu_luc, trang_thai))",
    )
    .in("loai_entity", [...LOAI_KET_LUAN])
    .eq("trang_thai_duyet", "da_duyet")
    .eq("chunk.van_ban.trang_thai", "active")
    .returns<HanhViRow[]>();
  if (error) throw fromDb(error);
  return data;
}

// Mọi cạnh nối với nghĩa vụ, MỌI trạng thái duyệt (view SECURITY DEFINER — cùng tập cho mọi người gọi)
async function loadCanh(supabase: SupabaseClient, hanhViIds: string[]): Promise<DongCanhView[]> {
  if (!hanhViIds.length) return [];
  const { data, error } = await supabase
    .from("canh_dieu_kien_nghia_vu")
    .select("hanh_vi_id, entity_id, loai_canh, entity_trang_thai_duyet, canh_trang_thai_duyet, chi_mot_phan, entity_loai")
    .in("hanh_vi_id", hanhViIds)
    .returns<DongCanhView[]>();
  if (error) throw fromDb(error);
  return data;
}

// Nội dung entity đầu kia — KHÔNG lọc dieu_kien_may_doc null (lỗi cũ: null bị bỏ → coi như áp dụng mọi DN)
async function loadEntities(supabase: SupabaseClient, ids: string[]): Promise<EntityThuVien[]> {
  if (!ids.length) return [];
  const { data, error } = await supabase.from("entities").select(COT_ENTITY).in("id", ids).returns<EntityThuVien[]>();
  if (error) throw fromDb(error);
  return data;
}

async function loadBoMa(supabase: SupabaseClient): Promise<BoMa> {
  const { data, error } = await supabase.from("bo_ma_dieu_kien").select("ma, nhom, ly_do_mac_dinh");
  if (error) throw fromDb(error);
  return Object.fromEntries((data as { ma: string; nhom: BoMa[string]["nhom"]; ly_do_mac_dinh: LyDoCanBoSung | null }[])
    .map((r) => [r.ma, { nhom: r.nhom, ly_do_mac_dinh: r.ly_do_mac_dinh }]));
}

// Từ điển hồ sơ: kiểu + tập lựa chọn, để S9 nhận ra điều kiện rỗng nghĩa (đúng với mọi lựa chọn)
async function loadTuDien(supabase: SupabaseClient): Promise<TuDienHoSo> {
  const { data, error } = await supabase.from("thuoc_tinh_ho_so").select("ma, kieu, lua_chon");
  if (error) throw fromDb(error);
  return Object.fromEntries((data as { ma: string; kieu: string; lua_chon: string[] | null }[]).map((r) => [r.ma, { kieu: r.kieu, lua_chon: r.lua_chon }]));
}

// Thời hạn: entity thoi_han đã duyệt nối với nghĩa vụ (thoi_han → nghĩa vụ, hoặc nghĩa vụ → thoi_han qua view). Nguyên văn
// lấy từ ten_entity (cụm trích từ câu luật); không tính ngày hạn.
async function loadThoiHan(supabase: SupabaseClient, hanhViIds: string[], rows: DongCanhView[]): Promise<Map<string, string[]>> {
  const out = new Map<string, string[]>();
  if (!hanhViIds.length) return out;
  const them = (hv: string, s: string) => out.set(hv, [...new Set([...(out.get(hv) ?? []), s])]);
  const { data, error } = await supabase
    .from("entity_relationships")
    .select("target_entity_id, trang_thai_duyet, nguon:source_entity_id!inner (ten_entity, loai_entity, trang_thai_duyet)")
    .in("target_entity_id", hanhViIds)
    .eq("trang_thai_duyet", "da_duyet")
    .eq("nguon.loai_entity", "thoi_han")
    .eq("nguon.trang_thai_duyet", "da_duyet")
    .returns<{ target_entity_id: string; nguon: { ten_entity: string } }[]>();
  if (error) throw fromDb(error);
  for (const r of data) them(r.target_entity_id, r.nguon.ten_entity);
  const thView = rows.filter((r) => r.entity_loai === "thoi_han" && r.entity_trang_thai_duyet === "da_duyet" && r.canh_trang_thai_duyet === "da_duyet");
  if (thView.length) {
    const ten = new Map((await loadEntities(supabase, thView.map((r) => r.entity_id))).map((e) => [e.id, e.ten_entity]));
    for (const r of thView) if (ten.get(r.entity_id)) them(r.hanh_vi_id, ten.get(r.entity_id)!);
  }
  return out;
}

async function loadDepartments(supabase: SupabaseClient, customerId: string) {
  const { data, error } = await supabase
    .from("departments")
    .select("id, slug_phong_ban")
    .eq("customer_id", customerId)
    .order("created_at");
  if (error) throw fromDb(error);
  return data as { id: string; slug_phong_ban: string }[];
}

// entityIds = null → mọi diagnostic của khách hàng
async function loadDiagnostics(supabase: SupabaseClient, customerId: string, entityIds: string[] | null): Promise<DiagnosticRow[]> {
  let query = supabase
    .from("diagnostics")
    .select("id, entity_id, department_id, trang_thai_ap_dung, thuoc_tinh_thieu, trang_thai_duyet")
    .eq("customer_id", customerId);
  if (entityIds) query = query.in("entity_id", entityIds);
  const { data, error } = await query;
  if (error) throw fromDb(error);
  return data as DiagnosticRow[];
}

async function datKhongApDung(supabase: SupabaseClient, runId: string, ids: string[]): Promise<void> {
  if (!ids.length) return;
  const { error } = await supabase
    .from("diagnostics")
    .update({ trang_thai_ap_dung: "khong_ap_dung", thuoc_tinh_thieu: [], ly_do: [], filter_run_id: runId })
    .in("id", ids)
    .eq("trang_thai_duyet", "cho_duyet");
  if (error) throw fromDb(error);
}

async function donMoCoi(supabase: SupabaseClient, runId: string, existing: DiagnosticRow[], hanhViIds: Set<string>) {
  const moCoi = existing.filter(
    (d) => !hanhViIds.has(d.entity_id) && d.trang_thai_duyet === "cho_duyet" && d.trang_thai_ap_dung !== "khong_ap_dung",
  );
  await datKhongApDung(supabase, runId, moCoi.map((d) => d.id));
  return moCoi.map((d) => ({ diagnostic_id: d.id, entity_id: d.entity_id, ly_do: "entity_khong_con_hieu_luc" }));
}

// Vòng đời diagnostic:
//   - khong_ap_dung: không tạo mới; dòng cũ còn cho_duyet → đổi sang khong_ap_dung (giữ lịch sử).
//   - còn lại: 1 dòng / phòng nhận (phongBanNhan); không có phòng nào, hoặc là mức thuế → một dòng chưa gắn phòng.
//   - dòng đã duyệt / từ chối bị DB khóa → giữ nguyên, chỉ báo lại id.
async function syncDiagnostics(
  supabase: SupabaseClient,
  ctx: {
    customerId: string;
    runId: string;
    ngayDanhGia: string;
    hanhVi: HanhViRow;
    danhGia: DanhGia;
    departments: { id: string; slug_phong_ban: string }[];
    existing: DiagnosticRow[];
  },
): Promise<{ ids: string[]; ghiChu: string | null }> {
  const { danhGia, existing } = ctx;
  const ids = new Set<string>();
  const giaTri = {
    trang_thai_ap_dung: danhGia.trang_thai_ap_dung,
    thuoc_tinh_thieu: danhGia.thuoc_tinh_thieu,
    ly_do: danhGia.ly_do,
    ngay_danh_gia: ctx.ngayDanhGia,
    filter_run_id: ctx.runId,
  };

  const capNhat = async (d: DiagnosticRow, departmentId = d.department_id) => {
    ids.add(d.id);
    if (d.trang_thai_duyet !== "cho_duyet") return;
    const { error } = await supabase
      .from("diagnostics")
      .update({ ...giaTri, ...(departmentId !== d.department_id ? { department_id: departmentId } : {}) })
      .eq("id", d.id)
      .eq("trang_thai_duyet", "cho_duyet");
    if (error) throw fromDb(error);
  };

  if (danhGia.trang_thai_ap_dung === "khong_ap_dung") {
    for (const d of existing) await capNhat(d);
    return { ids: [...ids], ghiChu: null };
  }

  const { phong, ghiChu } = phongBanNhan(ctx.hanhVi.primary_departments, ctx.departments, ctx.hanhVi.loai_entity);
  const keHoach = phanBoDiagnostic(
    existing.map((d) => ({ ...d, department_id: d.department_id ?? CHUA_GAN_PHONG })),
    phong.length ? phong.map((t) => t.id) : [CHUA_GAN_PHONG],
  );
  for (const { id, department_id } of keHoach.capNhat) await capNhat(existing.find((d) => d.id === id)!, department_id || null);
  await datKhongApDung(supabase, ctx.runId, keHoach.thua);
  for (const d of existing) if (!keHoach.capNhat.some((c) => c.id === d.id) && !keHoach.thua.includes(d.id)) ids.add(d.id);

  const moi = keHoach.taoMoi.map((departmentId) => ({
    customer_id: ctx.customerId, entity_id: ctx.hanhVi.id, department_id: departmentId || null, ...giaTri,
  }));
  if (moi.length) {
    const { data, error } = await supabase.from("diagnostics").insert(moi).select("id");
    if (error) throw fromDb(error);
    for (const row of data) ids.add(row.id as string);
  }
  return { ids: [...ids], ghiChu };
}
