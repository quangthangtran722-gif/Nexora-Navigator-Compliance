-- Kiểm thử migration 011 — một transaction, ROLLBACK ở cuối: không để lại dòng nào.
-- Dùng: psql "$MIS_DB_URL" -X -v ON_ERROR_STOP=1 -f supabase/tests/011_kiem_thu.sql
\set ON_ERROR_STOP 1
set client_min_messages = notice;
\pset tuples_only on
\pset format unaligned
begin;

insert into auth.users (id, email) values ('00000000-0000-4000-8000-0000000011a1', 'kt11-curator@example.invalid');
insert into public.van_ban (id, ten_van_ban, so_hieu, loai_van_ban, ngay_hieu_luc, domains)
values ('00000000-0000-4000-8000-00000000a011', 'Văn bản kiểm thử 011', 'KT-011', 'luat', '2025-10-01', '{thue}');
insert into public.van_ban_chunks (id, van_ban_id, thu_tu, noi_dung, trang_thai)
values ('00000000-0000-4000-8000-00000000b011', '00000000-0000-4000-8000-00000000a011', 1, 'Điều 10. Kiểm thử.', 'da_trich_xuat');
insert into public.pipeline_runs (id, pipeline_name, chunk_id, trang_thai, input, output, model, prompt_version, completed_at)
values ('00000000-0000-4000-8000-00000000c011', 'extract_entities', '00000000-0000-4000-8000-00000000b011', 'hoan_tat', '{}', '{}', 'kiem-thu', 'kiem-thu', now());
-- 1 mức 20%, 2 mức 15%, 3 ngưỡng ≤ 3 tỷ, 4 miễn giảm
insert into public.entities (id, chunk_id, pipeline_run_id, ma_tam, ten_entity, loai_entity, mo_ta, so_dieu, dieu_khoan, noi_dung_goc, domain, ngay_co_hieu_luc)
select ('00000000-0000-4000-8000-0000000f110' || n)::uuid, '00000000-0000-4000-8000-00000000b011', '00000000-0000-4000-8000-00000000c011',
       'g' || n, 'Entity ' || n, l::public.loai_entity, 'mô tả', 10, 'k' || n, 'Kiểm thử.', 'thue', null
  from (values (1, 'muc_thue'), (2, 'muc_thue'), (3, 'nguong'), (4, 'mien_giam')) v(n, l);
insert into public.entity_relationships (chunk_id, pipeline_run_id, source_entity_id, target_entity_id, loai_relationship, can_cu)
values ('00000000-0000-4000-8000-00000000b011', '00000000-0000-4000-8000-00000000c011', '00000000-0000-4000-8000-0000000f1103',
        '00000000-0000-4000-8000-0000000f1102', 'dieu_kien', 'Kiểm thử.');
insert into public.customers (id, ten_cong_ty, domains, thuoc_tinh) values ('a0000000-0000-0000-0000-000000000011', 'KT 011', '{thue}', '{}');
insert into public.pipeline_runs (id, pipeline_name, customer_id, trang_thai, input, output, completed_at)
values ('00000000-0000-4000-8000-00000000c111', 'filter_domain', 'a0000000-0000-0000-0000-000000000011', 'hoan_tat', '{}', '{}', now());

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

select pg_temp.dung(public.la_loai_ket_luan('hanh_vi') and public.la_loai_ket_luan('muc_thue') and not public.la_loai_ket_luan('mien_giam')
                    and not public.la_loai_ket_luan('nguong'), '01 loại được kết luận: hanh_vi, muc_thue; mien_giam chưa');

-- duyệt bằng chuyên viên thật, qua approve_entity
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000011a1","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
select pg_temp.mong_loi($q$select public.approve_entity('00000000-0000-4000-8000-0000000f1102', 'da_duyet')$q$,
  'PT400', '02 mức thuế chưa xác nhận phạm vi → không duyệt được');
select pg_temp.dung((select count(*) = 0 from public.canh_dieu_kien_nghia_vu where hanh_vi_id = '00000000-0000-4000-8000-0000000f1102'),
  '03 mức thuế chờ duyệt → chưa có trong view S9');
update public.entities set pham_vi = 'co_dieu_kien' where id = '00000000-0000-4000-8000-0000000f1102';
update public.entities set ma_dieu_kien = 'C1', pham_vi = 'co_dieu_kien',
       dieu_kien_may_doc = '{"thuoc_tinh":"khoang_doanh_thu_ky_truoc","toan_tu":"eq","gia_tri":"den_3_ty"}'
 where id = '00000000-0000-4000-8000-0000000f1103';
select pg_temp.dung((public.approve_entity('00000000-0000-4000-8000-0000000f1102', 'da_duyet')).trang_thai_duyet = 'da_duyet',
  '04 có phạm vi → duyệt được, loại vẫn là muc_thue');
select pg_temp.dung((public.approve_entity('00000000-0000-4000-8000-0000000f1103', 'da_duyet')).trang_thai_duyet = 'da_duyet', '05 duyệt ngưỡng C1');
select pg_temp.dung((select count(*) = 1 from public.canh_dieu_kien_nghia_vu
                      where hanh_vi_id = '00000000-0000-4000-8000-0000000f1102' and entity_id = '00000000-0000-4000-8000-0000000f1103'
                        and loai_canh = 'dieu_kien' and canh_trang_thai_duyet = 'da_duyet'),
  '06 view S9 có cạnh ngưỡng → mức thuế, cạnh duyệt kèm entity nguồn');
select pg_temp.mong_loi($q$update public.entities set loai_entity = 'hanh_vi' where id = '00000000-0000-4000-8000-0000000f1102'$q$,
  'PT409', '07 mức thuế đã duyệt → không đổi loại được');
reset role;

insert into public.diagnostics (customer_id, entity_id, trang_thai_ap_dung, ly_do, thuoc_tinh_thieu, filter_run_id)
values ('a0000000-0000-0000-0000-000000000011', '00000000-0000-4000-8000-0000000f1102', 'chua_du_thong_tin', '{ho_so_thieu}',
        '{khoang_doanh_thu_ky_truoc}', '00000000-0000-4000-8000-00000000c111');
select pg_temp.dung((select count(*) = 1 from public.notifications where customer_id = 'a0000000-0000-0000-0000-000000000011' and giai_doan = 'hoi_bo_sung'),
  '08 mức thuế thiếu doanh thu → có dòng chưa gắn phòng + thông báo hỏi bổ sung');
select set_config('nexora.duyet_boi_nguoi', 'on', true);
update public.entities set trang_thai_duyet = 'da_duyet' where id = '00000000-0000-4000-8000-0000000f1104';
select set_config('nexora.duyet_boi_nguoi', 'off', true);
select pg_temp.mong_loi($q$insert into public.diagnostics (customer_id, entity_id, trang_thai_ap_dung, filter_run_id)
  values ('a0000000-0000-0000-0000-000000000011', '00000000-0000-4000-8000-0000000f1104', 'ap_dung', '00000000-0000-4000-8000-00000000c111')$q$,
  'PT400', '09 miễn giảm → chưa được kết luận');

-- từ điển
select pg_temp.dung((select lua_chon = '{den_3_ty,tren_3_den_50_ty,tren_50_ty}' from public.thuoc_tinh_ho_so where ma = 'khoang_doanh_thu_ky_truoc'),
  '10 bỏ lựa chọn chua_co_ky_truoc');
select pg_temp.mong_loi($q$update public.customers set thuoc_tinh = '{"khoang_doanh_thu_ky_truoc":"chua_co_ky_truoc"}' where id = 'a0000000-0000-0000-0000-000000000011'$q$,
  'PT400', '11 hồ sơ không khai được chua_co_ky_truoc nữa');
update public.van_ban set trang_thai = 'active' where id = '00000000-0000-4000-8000-00000000a011';
select pg_temp.dung((select count(*) = 1 from public.cau_hoi_ho_so() where ma = 'khoang_doanh_thu_ky_truoc'),
  '12 ngưỡng của mức thuế đã duyệt → form hỏi doanh thu');
select pg_temp.dung((select phan = 1 and tang = 'T0' from public.thuoc_tinh_ho_so where ma = 'loai_hinh_kinh_doanh'), '13 loai_hinh_kinh_doanh hỏi lại ở phần 1');
select pg_temp.dung((select array_agg(ma order by ma) = '{khoang_doanh_thu_ky_truoc,ky_tinh_thue_tndn,loai_hinh_kinh_doanh,phuong_phap_tinh_thue_tndn}'
                       from public.thuoc_tinh_ho_so where phan is not null), '14 form chỉ còn 4 trường hỏi được');

select pg_temp.dung(has_function_privilege('authenticated', 'public.entity_du_dieu_kien_duyet(public.entities)', 'execute')
                    and not has_function_privilege('anon', 'public.entity_du_dieu_kien_duyet(public.entities)', 'execute')
                    and not has_function_privilege('anon', 'public.kiem_tra_diagnostic()', 'execute'), '15 quyền gọi hai hàm thay ở 011');

rollback;
