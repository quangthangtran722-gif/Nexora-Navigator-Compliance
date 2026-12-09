-- Kiểm thử migration 012 (điều kiện thêm tay) — một transaction, ROLLBACK ở cuối. Kịch bản = đúng ca Luật 108 Đ48 k6.
-- A = chủ repo (thêm điều kiện, thêm cạnh), B = người duyệt thứ hai.
-- Dùng: psql "$DB_URL" -X -v ON_ERROR_STOP=1 -f supabase/tests/012_kiem_thu.sql
\set ON_ERROR_STOP 1
set client_min_messages = notice;
\pset tuples_only on
\pset format unaligned
begin;

insert into auth.users (id, email) values
  ('00000000-0000-4000-8000-0000000012a1', 'kt12-a@example.invalid'),
  ('00000000-0000-4000-8000-0000000012b1', 'kt12-b@example.invalid');
insert into public.van_ban (id, ten_van_ban, so_hieu, loai_van_ban, ngay_hieu_luc, domains)
values ('00000000-0000-4000-8000-00000000a012', 'Văn bản kiểm thử 012', 'KT-012', 'luat', '2026-07-01', '{thue}');
insert into public.van_ban_chunks (id, van_ban_id, thu_tu, noi_dung, trang_thai)
values ('00000000-0000-4000-8000-00000000b012', '00000000-0000-4000-8000-00000000a012', 1,
  E'Điều 48. Trường hợp bị cưỡng chế thi hành quyết định hành chính về quản lý thuế\n\n6. Chưa thực hiện biện pháp cưỡng chế thuế đối với khoản nợ; được nộp dần tiền thuế nợ trong thời hạn không quá 12 tháng. Việc nộp dần tiền thuế nợ được thủ trưởng cơ quan quản lý thuế xem xét trên cơ sở đề nghị của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng.',
  'da_trich_xuat');
insert into public.pipeline_runs (id, pipeline_name, chunk_id, trang_thai, input, output, model, prompt_version, completed_at)
values ('00000000-0000-4000-8000-00000000c012', 'extract_entities', '00000000-0000-4000-8000-00000000b012', 'hoan_tat', '{}', '{}', 'kt', 'kt', now());
insert into public.entities (id, chunk_id, pipeline_run_id, ma_tam, ten_entity, loai_entity, mo_ta, so_dieu, dieu_khoan, noi_dung_goc, domain)
values ('00000000-0000-4000-8000-0000000f1201', '00000000-0000-4000-8000-00000000b012', '00000000-0000-4000-8000-00000000c012', 'e1',
        'Nộp dần tiền thuế nợ', 'hanh_vi', 'mt', 48, 'Điều 48, khoản 6', 'được nộp dần tiền thuế nợ', 'thue');

create or replace function pg_temp.mong_loi(p_sql text, p_state text, p_ca text) returns void language plpgsql as $$
begin
  execute p_sql;
  raise exception 'SAI % — không có lỗi, mong đợi %', p_ca, p_state;
exception when others then
  if sqlstate <> p_state then raise exception 'SAI % — lỗi % (%), mong đợi %', p_ca, sqlstate, sqlerrm, p_state; end if;
  raise notice 'OK %', p_ca;
end $$;
create or replace function pg_temp.dung(p_dk boolean, p_ca text) returns void language plpgsql as $$
begin
  if not coalesce(p_dk, false) then raise exception 'SAI %', p_ca; end if;
  raise notice 'OK %', p_ca;
end $$;
grant execute on function pg_temp.mong_loi(text, text, text), pg_temp.dung(boolean, text) to authenticated;

-- Câu lệnh thêm tay (giống màn /canh), dùng lại nhiều lần với tham số khác
create or replace function pg_temp.them(p_trich text, p_so int, p_dk text, p_loai text default 'dieu_kien') returns void language sql as $$
  insert into public.entities (chunk_id, ten_entity, loai_entity, mo_ta, so_dieu, dieu_khoan, noi_dung_goc, domain)
  values ('00000000-0000-4000-8000-00000000b012', 'Điều kiện nộp dần: đề nghị và bảo lãnh', p_loai::public.loai_entity, 'mt', p_so, p_dk, p_trich, 'thue')
$$;
grant execute on function pg_temp.them(text, int, text, text) to authenticated;

select pg_temp.mong_loi($q$select pg_temp.them('trên cơ sở đề nghị của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng', 48, 'Điều 48, khoản 6')$q$,
  'PT403', '01 không đăng nhập (khóa quản trị / script) → không thêm tay được');

set local role authenticated;
-- B duyệt nghĩa vụ Đ48 k6 (phạm vi chung) trước, như trên MIS
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000012b1","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
update public.entities set pham_vi = 'chung' where id = '00000000-0000-4000-8000-0000000f1201';
select pg_temp.dung((public.approve_entity('00000000-0000-4000-8000-0000000f1201', 'da_duyet')).trang_thai_duyet = 'da_duyet', '02 B duyệt Đ48 k6');
select pg_temp.dung((select trang_thai = 'hoan_tat' from public.van_ban_chunks where id = '00000000-0000-4000-8000-00000000b012'), '03 chunk hoàn tất');

select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000012a1","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
select pg_temp.mong_loi($q$select pg_temp.them('phải có bảo lãnh của ngân hàng thương mại theo quy định', 48, 'Điều 48, khoản 6')$q$,
  'PT400', '04 trích dẫn không nguyên văn → chặn');
select pg_temp.mong_loi($q$select pg_temp.them('bảo lãnh', 48, 'Điều 48, khoản 6')$q$, 'PT400', '05 trích dẫn dưới 20 ký tự → chặn');
select pg_temp.mong_loi($q$select pg_temp.them('trên cơ sở đề nghị của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng', 49, 'Điều 49, khoản 6')$q$,
  'PT400', '06 Điều không có trong phần văn bản → chặn');
select pg_temp.mong_loi($q$select pg_temp.them('trên cơ sở đề nghị của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng', 48, 'Điều 4, khoản 6')$q$,
  'PT400', '07 điều khoản lệch số Điều → chặn');
select pg_temp.mong_loi($q$select pg_temp.them('trên cơ sở đề nghị của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng', 48, 'Điều 48, khoản 6', 'hanh_vi')$q$,
  'PT400', '08 thêm tay loại khác điều kiện → chặn');
select pg_temp.mong_loi($q$insert into public.entities (chunk_id, ten_entity, loai_entity, mo_ta, so_dieu, dieu_khoan, noi_dung_goc, domain, trang_thai_duyet)
  values ('00000000-0000-4000-8000-00000000b012', 'x', 'dieu_kien', 'mt', 48, 'Điều 48, khoản 6',
          'trên cơ sở đề nghị của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng', 'thue', 'da_duyet')$q$,
  'PT403', '09 thêm tay ở trạng thái đã duyệt → chặn');

-- Hợp lệ: khoảng trắng / hoa thường khác vẫn khớp (chuẩn hóa như grounding.ts); cố gắn tên người khác → bị ép về A
insert into public.entities (chunk_id, ten_entity, loai_entity, mo_ta, so_dieu, dieu_khoan, noi_dung_goc, domain, nguoi_tao_id)
values ('00000000-0000-4000-8000-00000000b012', 'Điều kiện nộp dần: đề nghị và bảo lãnh', 'dieu_kien', 'mt', 48, 'Điều 48, khoản 6',
        E'Việc nộp dần tiền thuế nợ được thủ trưởng cơ quan quản lý thuế xem xét  trên cơ sở\nđề nghị của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng.',
        'thue', '00000000-0000-4000-8000-0000000012b1');
select pg_temp.dung((select nguoi_tao_id = '00000000-0000-4000-8000-0000000012a1' and pipeline_run_id is null and ma_tam like 'tay-%'
                       and trang_thai_duyet = 'cho_duyet'
                       from public.entities where pipeline_run_id is null),
  '10 thêm tay hợp lệ: cho_duyet, người tạo = A (không ghi đè được), không gắn lượt LLM');
select pg_temp.dung((select trang_thai = 'da_trich_xuat' from public.van_ban_chunks where id = '00000000-0000-4000-8000-00000000b012'),
  '11 chunk mở lại để hiện ở màn Kiểm duyệt');
select pg_temp.mong_loi($q$update public.entities set nguoi_tao_id = null where pipeline_run_id is null$q$, '42501', '12 không sửa được người tạo (không có quyền cột)');

-- A phân loại C6 rồi tự duyệt / từ chối → chặn; approve_chunk của A cũng chặn
update public.entities set ma_dieu_kien = 'C6', pham_vi = 'co_dieu_kien', khong_hinh_thuc_hoa = true,
       truong_ngoai_tu_dien = '{co_tien_thue_no,duoc_chap_nhan_nop_dan}'
 where pipeline_run_id is null;
select pg_temp.mong_loi($q$select public.approve_entity((select id from public.entities where pipeline_run_id is null), 'da_duyet')$q$,
  'PT403', '13 người thêm không tự duyệt được');
select pg_temp.mong_loi($q$select public.approve_entity((select id from public.entities where pipeline_run_id is null), 'tu_choi', 'x', 'TX')$q$,
  'PT403', '14 người thêm không tự từ chối được');
select pg_temp.mong_loi($q$select public.approve_chunk('00000000-0000-4000-8000-00000000b012')$q$, 'PT403', '15 "duyệt tất cả" của người thêm cũng chặn');

-- B duyệt điều kiện; chunk về hoàn tất
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000012b1","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
select pg_temp.dung((public.approve_entity((select id from public.entities where pipeline_run_id is null), 'da_duyet')).trang_thai_duyet = 'da_duyet',
  '16 B duyệt điều kiện C6');
select pg_temp.dung((select trang_thai = 'hoan_tat' from public.van_ban_chunks where id = '00000000-0000-4000-8000-00000000b012'), '17 chunk về hoàn tất');

-- A nối cạnh điều kiện → Đ48 k6 (đường 008 / màn /canh); B duyệt cạnh
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000012a1","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
insert into public.entity_relationships (chunk_id, source_entity_id, target_entity_id, loai_relationship, can_cu)
select '00000000-0000-4000-8000-00000000b012', id, '00000000-0000-4000-8000-0000000f1201', 'dieu_kien',
       'trên cơ sở đề nghị của người nộp thuế và phải có bảo lãnh của tổ chức tín dụng'
  from public.entities where pipeline_run_id is null;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000012b1","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
select pg_temp.dung((public.approve_relationship((select id from public.entity_relationships where target_entity_id = '00000000-0000-4000-8000-0000000f1201'),
                     'da_duyet', 'kiểm thử')).trang_thai_duyet = 'da_duyet', '18 B duyệt cạnh điều kiện');
select pg_temp.dung((select count(*) = 1 from public.canh_dieu_kien_nghia_vu v join public.entities e on e.id = v.entity_id
                      where v.hanh_vi_id = '00000000-0000-4000-8000-0000000f1201' and v.loai_canh = 'dieu_kien'
                        and v.canh_trang_thai_duyet = 'da_duyet' and e.ma_dieu_kien = 'C6' and e.khong_hinh_thuc_hoa),
  '19 view S9: Đ48 k6 có điều kiện C6 đã duyệt → S9 ra cần bổ sung (can_chuyen_mon), không còn áp dụng');

-- Đề xuất LLM không gắn được tên người
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000012a1","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
insert into public.entities (chunk_id, pipeline_run_id, ma_tam, ten_entity, loai_entity, mo_ta, so_dieu, dieu_khoan, noi_dung_goc, domain, nguoi_tao_id)
values ('00000000-0000-4000-8000-00000000b012', '00000000-0000-4000-8000-00000000c012', 'e9', 'y', 'dieu_kien', 'mt', 48, 'Điều 48, khoản 6', 'y', 'thue',
        '00000000-0000-4000-8000-0000000012a1');
select pg_temp.dung((select nguoi_tao_id is null from public.entities where ma_tam = 'e9'), '20 entity có lượt LLM: người tạo luôn null');

rollback;
