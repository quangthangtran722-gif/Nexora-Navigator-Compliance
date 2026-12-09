-- 012_dieu_kien_them_tay.sql — chuyên viên thêm MỘT điều kiện bằng tay, đi trọn qua màn duyệt (chủ repo duyệt 9/12).
-- Lý do: Luật 108 Đ48 k6 "Nộp dần tiền thuế nợ" (đã duyệt, phạm vi chung, khóa) là dương tính giả; điều kiện có trong nguyên văn
-- ("trên cơ sở đề nghị của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng") nhưng LLM không đề xuất thành entity, 5 điều
-- kiện Đ48 khác đã bị từ chối, và API không cho trích xuất lại chunk. Phân tích: docs/mis/PHIEN_BUOC_3.md mục A.
-- Áp sau 011, trên project MIS. KHÔNG áp lên prod. Idempotent.
--
-- Bốn bước chủ repo duyệt, ép ở CSDL:
--   1. Thêm tay: `entities.pipeline_run_id` null (không giả làm đề xuất LLM), `nguoi_tao_id = auth.uid()` (client không ghi đè),
--      chỉ loại `dieu_kien`, chỉ chuyên viên đăng nhập (khóa quản trị / script → auth.uid() null → chặn), `trang_thai_duyet` =
--      cho_duyet (guard 002 sẵn có). `noi_dung_goc` phải là chuỗi con NGUYÊN VĂN của chunk đã chọn (chuẩn hóa như grounding.ts:
--      NFC, chữ thường, dấu nháy, gạch nối, khoảng trắng), dài ≥ 20 ký tự; chunk phải chứa "Điều <so_dieu>."; `dieu_khoan` bắt đầu
--      bằng "Điều <so_dieu>".
--   2. Người duyệt ≠ người tạo: đổi trạng thái của entity thêm tay (duyệt HOẶC từ chối, qua approve_entity / approve_chunk) bởi
--      chính người tạo → PT403. `nguoi_tao_id` không sửa được.
--   3–4. Cạnh điều kiện → nghĩa vụ và duyệt cạnh: dùng nguyên đường 008 (màn /canh), không đổi gì.
--   Thêm: chunk đã `hoan_tat` được mở lại `da_trich_xuat` để mục mới hiện ở màn Kiểm duyệt; duyệt xong thì
--   `cap_nhat_trang_thai_chunk` (002) đưa về `hoan_tat` như cũ.
--
-- Dữ liệu cũ: mọi entity hiện có đều có pipeline_run_id → nguoi_tao_id null, không đổi gì. Đếm "đề xuất LLM giữ / sửa / loại"
-- phải lọc `pipeline_run_id is not null` (entity thêm tay không phải đề xuất).

begin;

alter table public.entities add column if not exists nguoi_tao_id uuid references auth.users (id);
comment on column public.entities.nguoi_tao_id is
  '012: chỉ có ở entity chuyên viên thêm tay (pipeline_run_id null). Trigger ép = auth.uid(); người này không duyệt / từ chối được chính entity đó.';
alter table public.entities alter column pipeline_run_id drop not null;
alter table public.entities drop constraint if exists entities_nguon_goc;
alter table public.entities add constraint entities_nguon_goc
  check (pipeline_run_id is not null or (nguoi_tao_id is not null and loai_entity = 'dieu_kien'));

-- Chuẩn hóa để so nguyên văn — cùng quy tắc với normalizeForMatch (lib/pipeline/grounding.ts)
create or replace function public.chuan_khop(p text)
returns text
language sql
immutable
set search_path = ''
as $$
  select btrim(regexp_replace(lower(translate(normalize(coalesce(p, ''), NFC),
                                              '“”„‟‘’‚‛‐‑‒–—', '""""''''''''-----')), '\s+', ' ', 'g'))
$$;
revoke all on function public.chuan_khop(text) from public, anon, authenticated;

create or replace function public.entity_truoc_khi_them()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_chunk text;
  v_trich text;
begin
  if new.pipeline_run_id is not null then
    new.nguoi_tao_id := null;  -- đề xuất LLM: không có "người tạo"; client không gắn tên mình vào được
    return new;
  end if;
  if auth.uid() is null or not public.is_curator() then
    raise exception 'Chỉ chuyên viên đăng nhập được thêm điều kiện bằng tay' using errcode = 'PT403';
  end if;
  if new.loai_entity <> 'dieu_kien' then
    raise exception 'Chỉ thêm tay được entity loại điều kiện' using errcode = 'PT400';
  end if;
  new.nguoi_tao_id := auth.uid();
  new.ma_tam := 'tay-' || replace(gen_random_uuid()::text, '-', '');
  new.curator_id := null;

  select noi_dung into v_chunk from public.van_ban_chunks where id = new.chunk_id;
  v_trich := public.chuan_khop(new.noi_dung_goc);
  if v_chunk is null or length(v_trich) < 20 or position(v_trich in public.chuan_khop(v_chunk)) = 0 then
    raise exception 'Trích dẫn gốc phải chép nguyên văn (ít nhất 20 ký tự) từ phần văn bản đã chọn' using errcode = 'PT400';
  end if;
  if v_chunk !~ ('(^|\n)\s*Điều ' || new.so_dieu || '\.') or new.dieu_khoan !~ ('^Điều ' || new.so_dieu || '($|[^0-9])') then
    raise exception 'Điều % không có trong phần văn bản đã chọn, hoặc điều khoản không bắt đầu bằng "Điều %"', new.so_dieu, new.so_dieu
      using errcode = 'PT400';
  end if;
  return new;
end;
$$;
revoke all on function public.entity_truoc_khi_them() from public, anon, authenticated;
drop trigger if exists entities_truoc_khi_them on public.entities;
create trigger entities_truoc_khi_them before insert on public.entities
  for each row execute function public.entity_truoc_khi_them();

create or replace function public.entity_mo_lai_chunk()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.pipeline_run_id is null then
    update public.van_ban_chunks set trang_thai = 'da_trich_xuat' where id = new.chunk_id and trang_thai = 'hoan_tat';
  end if;
  return null;
end;
$$;
revoke all on function public.entity_mo_lai_chunk() from public, anon, authenticated;
drop trigger if exists entities_mo_lai_chunk on public.entities;
create trigger entities_mo_lai_chunk after insert on public.entities
  for each row execute function public.entity_mo_lai_chunk();

create or replace function public.entity_bon_mat()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.nguoi_tao_id is distinct from old.nguoi_tao_id then
    raise exception 'Không sửa được người tạo của entity' using errcode = 'PT403';
  end if;
  if old.nguoi_tao_id is not null and new.trang_thai_duyet is distinct from old.trang_thai_duyet
     and old.nguoi_tao_id = auth.uid() then
    raise exception 'Người thêm điều kiện không được tự duyệt hoặc từ chối; cần chuyên viên khác' using errcode = 'PT403';
  end if;
  return new;
end;
$$;
revoke all on function public.entity_bon_mat() from public, anon, authenticated;
drop trigger if exists entities_bon_mat on public.entities;
create trigger entities_bon_mat before update on public.entities
  for each row execute function public.entity_bon_mat();

commit;
