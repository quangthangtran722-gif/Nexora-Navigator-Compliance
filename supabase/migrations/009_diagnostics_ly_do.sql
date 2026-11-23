-- 009_diagnostics_ly_do.sql — ba lý do "cần bổ sung", dòng chưa gắn phòng, ngày đánh giá, loại entity trong view cạnh (M9).
-- Thiết kế: docs/mis/HE_THONG_DA_CHOT.md §8, §12 #5, #6; PLAN.md §2 M9. S9 mới: lib/pipeline/ruleEngine.ts.
-- Áp sau 008a, trên project MIS. KHÔNG áp lên prod. Idempotent. Chạy bằng `psql -f` KHÔNG kèm --single-transaction (phần 0
-- tạo enum tự commit).
--
-- Nội dung:
--   0. Enum `ly_do_can_bo_sung` ('thu_vien_chua_du', 'ho_so_thieu', 'can_chuyen_mon').
--   1. `diagnostics.ly_do ly_do_can_bo_sung[]`: khác rỗng ⇔ `chua_du_thong_tin`. CHECK cũ "chua_du ⇔ có trường thiếu" bỏ (S9
--      mới có `chua_du` vì thư viện chưa đủ / cần chuyên môn mà không thiếu trường nào); thay bằng: có trường thiếu ⇒ lý do có
--      `ho_so_thieu`.
--   2. `diagnostics.department_id` bỏ NOT NULL (R1: "áp dụng" mà DN không có phòng khớp và không có Ban giám đốc → dòng chưa gắn
--      phòng, người đầu mối chọn khi duyệt). UNIQUE dựng lại `nulls not distinct` (một dòng chưa gắn phòng / nghĩa vụ).
--      FK ghép (department_id, customer_id) MATCH SIMPLE bỏ qua khi null.
--   3. `diagnostics.ngay_danh_gia date` (S10: kết luận gắn với ngày đánh giá).
--   4. `approve_diagnostic`: duyệt (`da_duyet`) bắt buộc có phòng — `coalesce(p_department_id, department_id)`.
--   5. `thong_bao_diagnostic`: nội dung hỏi bổ sung ghi lý do (+ trường thiếu); kích hoạt cả khi `ly_do` đổi.
--   6. View `canh_dieu_kien_nghia_vu` thêm `entity_loai` (loại entity đầu kia). Lý do: khách hàng không thấy entity chưa duyệt
--      (RLS) nên không biết đó là thời hạn hay điều kiện; thiếu cột này thì cùng thư viện, khách hàng và chuyên viên ra kết luận
--      khác nhau (PLAN S9 test #5). Chỉ thêm loại — vẫn không lộ nội dung.
--
-- Dữ liệu cũ: dòng `chua_du_thong_tin` hiện có (đều có trường thiếu, theo CHECK cũ) nhận `ly_do = {ho_so_thieu}`.
-- `ngay_danh_gia` của dòng cũ lấy `pipeline_runs.input->>'hom_nay'` của `filter_run_id`.

-- ---------------------------------------------------------------- 0. enum (tự commit)

do $$ begin
  create type public.ly_do_can_bo_sung as enum ('thu_vien_chua_du', 'ho_so_thieu', 'can_chuyen_mon');
exception when duplicate_object then null;
end $$;

begin;

-- ---------------------------------------------------------------- 1. lý do

alter table public.diagnostics add column if not exists ly_do public.ly_do_can_bo_sung[] not null default '{}';
update public.diagnostics set ly_do = '{ho_so_thieu}'
 where trang_thai_ap_dung = 'chua_du_thong_tin' and cardinality(ly_do) = 0;

alter table public.diagnostics drop constraint if exists diagnostics_thieu_khi_chua_du;
alter table public.diagnostics drop constraint if exists diagnostics_ly_do_khi_chua_du;
alter table public.diagnostics add constraint diagnostics_ly_do_khi_chua_du
  check ((trang_thai_ap_dung = 'chua_du_thong_tin') = (cardinality(ly_do) > 0));
alter table public.diagnostics drop constraint if exists diagnostics_thieu_la_ho_so_thieu;
alter table public.diagnostics add constraint diagnostics_thieu_la_ho_so_thieu
  check (cardinality(thuoc_tinh_thieu) = 0 or 'ho_so_thieu' = any (ly_do));
comment on column public.diagnostics.ly_do is
  'Lý do "cần bổ sung" (§8): thu_vien_chua_du (chuyên viên, Vòng 1) · ho_so_thieu (người đầu mối) · can_chuyen_mon (chuyên gia ngoài hệ).';

-- ---------------------------------------------------------------- 2. dòng chưa gắn phòng

alter table public.diagnostics alter column department_id drop not null;
alter table public.diagnostics drop constraint if exists diagnostics_unique;
alter table public.diagnostics add constraint diagnostics_unique unique nulls not distinct (customer_id, entity_id, department_id);

-- ---------------------------------------------------------------- 3. ngày đánh giá

alter table public.diagnostics add column if not exists ngay_danh_gia date;
update public.diagnostics d set ngay_danh_gia = (r.input ->> 'hom_nay')::date
  from public.pipeline_runs r
 where r.id = d.filter_run_id and d.ngay_danh_gia is null and (r.input ->> 'hom_nay') ~ '^\d{4}-\d{2}-\d{2}$';

-- ---------------------------------------------------------------- 4. approve_diagnostic: duyệt phải có phòng

create or replace function public.approve_diagnostic(
  p_diagnostic_id uuid,
  p_quyet_dinh    public.trang_thai_duyet,
  p_department_id uuid default null,  -- đổi phòng / chọn phòng cho dòng chưa gắn phòng
  p_ghi_chu       text default null
)
returns public.diagnostics
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_customer_id uuid := public.current_customer_id();
  v_diag        public.diagnostics;
begin
  if auth.uid() is null then
    raise exception 'Cần người đầu mối đăng nhập để duyệt' using errcode = 'PT401';
  end if;
  if v_customer_id is null then
    raise exception 'Chỉ người đầu mối của khách hàng được duyệt' using errcode = 'PT403';
  end if;
  if p_quyet_dinh = 'cho_duyet' then
    raise exception 'Quyết định phải là da_duyet hoặc tu_choi' using errcode = 'PT400';
  end if;
  select * into v_diag from public.diagnostics where id = p_diagnostic_id and customer_id = v_customer_id;
  if not found then
    raise exception 'Không tìm thấy diagnostic' using errcode = 'PT404';
  end if;
  if p_quyet_dinh = 'da_duyet' and (
       v_diag.trang_thai_ap_dung not in ('ap_dung', 'sap_ap_dung') or v_diag.noi_dung_diagnostic is null) then
    raise exception 'Chỉ duyệt được mục ap_dung/sap_ap_dung đã có nội dung' using errcode = 'PT400';
  end if;
  if p_quyet_dinh = 'da_duyet' and coalesce(p_department_id, v_diag.department_id) is null then
    raise exception 'Chọn phòng ban nhận việc trước khi duyệt' using errcode = 'PT400';
  end if;
  if p_department_id is not null and not exists (
       select 1 from public.departments where id = p_department_id and customer_id = v_customer_id) then
    raise exception 'Phòng ban không thuộc doanh nghiệp' using errcode = 'PT400';
  end if;

  perform set_config('nexora.duyet_boi_nguoi', 'on', true);

  update public.diagnostics
     set trang_thai_duyet = p_quyet_dinh,
         nguoi_duyet_id   = auth.uid(),
         ghi_chu_duyet    = p_ghi_chu,
         department_id    = coalesce(p_department_id, department_id)
   where id = p_diagnostic_id
     and customer_id = v_customer_id
     and trang_thai_duyet = 'cho_duyet'
  returning * into v_diag;

  perform set_config('nexora.duyet_boi_nguoi', 'off', true);

  if v_diag.id is null then
    raise exception 'Diagnostic không còn ở trạng thái cho_duyet' using errcode = 'PT409';
  end if;

  insert into public.approvals (diagnostic_id, customer_id, nguoi_duyet_id, quyet_dinh, ghi_chu)
  values (v_diag.id, v_diag.customer_id, auth.uid(), p_quyet_dinh, p_ghi_chu);

  if p_quyet_dinh = 'da_duyet' then
    insert into public.notifications (customer_id, diagnostic_id, department_id, giai_doan, tieu_de, noi_dung)
    values (v_diag.customer_id, v_diag.id, v_diag.department_id, 'da_giao',
            'Phòng ban có nghĩa vụ mới được giao', left(v_diag.noi_dung_diagnostic, 200));
  end if;

  return v_diag;
end;
$$;
revoke all on function public.approve_diagnostic(uuid, public.trang_thai_duyet, uuid, text) from public, anon;
grant execute on function public.approve_diagnostic(uuid, public.trang_thai_duyet, uuid, text) to authenticated;

-- ---------------------------------------------------------------- 5. thông báo hỏi bổ sung ghi lý do

create or replace function public.thong_bao_diagnostic()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.trang_thai_duyet <> 'cho_duyet' then
    return null;
  end if;
  if new.trang_thai_ap_dung = 'chua_du_thong_tin'
     and (tg_op = 'INSERT' or old.trang_thai_ap_dung <> 'chua_du_thong_tin'
          or old.thuoc_tinh_thieu is distinct from new.thuoc_tinh_thieu or old.ly_do is distinct from new.ly_do) then
    insert into public.notifications (customer_id, diagnostic_id, giai_doan, tieu_de, noi_dung)
    values (new.customer_id, new.id, 'hoi_bo_sung', 'Cần bổ sung thông tin để xác định nghĩa vụ',
            'Lý do: ' || array_to_string(new.ly_do::text[], ', ')
            || case when cardinality(new.thuoc_tinh_thieu) > 0
                    then '. Trường cần trả lời: ' || array_to_string(new.thuoc_tinh_thieu, ', ') else '' end);
  end if;
  if new.noi_dung_diagnostic is not null and (tg_op = 'INSERT' or old.noi_dung_diagnostic is null) then
    insert into public.notifications (customer_id, diagnostic_id, giai_doan, tieu_de, noi_dung)
    values (new.customer_id, new.id, 'cho_duyet', 'Có nghĩa vụ mới chờ bạn duyệt', left(new.noi_dung_diagnostic, 200));
  end if;
  return null;
end;
$$;

drop trigger if exists diagnostics_thong_bao on public.diagnostics;
create trigger diagnostics_thong_bao after insert or update of trang_thai_ap_dung, thuoc_tinh_thieu, ly_do, noi_dung_diagnostic
  on public.diagnostics for each row execute function public.thong_bao_diagnostic();

-- ---------------------------------------------------------------- 6. view cạnh: thêm loại entity đầu kia

-- SECURITY DEFINER CÓ CHỦ ĐÍCH — lý do xem 007. Chỉ id + loại + trạng thái + cờ, không nội dung.
drop view if exists public.canh_dieu_kien_nghia_vu;
create view public.canh_dieu_kien_nghia_vu
with (security_invoker = false) as
  select r.target_entity_id   as hanh_vi_id,
         r.source_entity_id   as entity_id,
         r.loai_relationship  as loai_canh,
         e.trang_thai_duyet   as entity_trang_thai_duyet,
         r.id                 as canh_id,
         r.trang_thai_duyet   as canh_trang_thai_duyet,
         r.chi_mot_phan,
         e.loai_entity        as entity_loai
    from public.entity_relationships r
    join public.entities hv on hv.id = r.target_entity_id
    join public.entities e  on e.id = r.source_entity_id
   where r.loai_relationship::text in ('dieu_kien', 'ngoai_le_bac_bo', 'ngoai_le_thay_the')
     and hv.loai_entity = 'hanh_vi' and hv.trang_thai_duyet = 'da_duyet'
  union all
  select r.source_entity_id, r.target_entity_id, r.loai_relationship, e.trang_thai_duyet,
         r.id, r.trang_thai_duyet, r.chi_mot_phan, e.loai_entity
    from public.entity_relationships r
    join public.entities hv on hv.id = r.source_entity_id
    join public.entities e  on e.id = r.target_entity_id
   where r.loai_relationship = 'ap_dung_cho'
     and hv.loai_entity = 'hanh_vi' and hv.trang_thai_duyet = 'da_duyet';

comment on view public.canh_dieu_kien_nghia_vu is
  'SECURITY DEFINER có chủ đích: S9 thấy cùng tập cạnh bất kể ai gọi. Chỉ id + loại + trạng thái + cờ, không nội dung. 007, 008, 009.';

revoke all on table public.canh_dieu_kien_nghia_vu from anon, authenticated;
grant select on table public.canh_dieu_kien_nghia_vu to authenticated, service_role;

commit;
