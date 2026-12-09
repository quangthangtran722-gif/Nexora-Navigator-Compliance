-- Kiểm thử các đường ghi của màn "Cạnh điều kiện và ngoại lệ" (bước 3, KE_HOACH_9-14_12) — một transaction, ROLLBACK cuối.
-- Màn chỉ dùng: INSERT / UPDATE entity_relationships bằng session người dùng + RPC approve_relationship / approve_entity.
-- Kịch bản dựng theo đúng hai việc của phiên bước 3: cạnh bác bỏ Đ18 k4 → mức 15%, và "sửa rồi từ chối" cạnh X1 nối nhầm.
-- A = chủ repo (tạo, sửa), B = người duyệt thứ hai. Dùng: psql "$DB_URL" -X -v ON_ERROR_STOP=1 -f supabase/tests/buoc3_canh_kiem_thu.sql
\set ON_ERROR_STOP 1
set client_min_messages = notice;
\pset tuples_only on
\pset format unaligned
begin;

insert into auth.users (id, email) values
  ('00000000-0000-4000-8000-0000000b3a01', 'kt-b3-a@example.invalid'),
  ('00000000-0000-4000-8000-0000000b3b01', 'kt-b3-b@example.invalid');
insert into public.van_ban (id, ten_van_ban, so_hieu, loai_van_ban, ngay_hieu_luc, domains)
values ('00000000-0000-4000-8000-0000000b3000', 'Văn bản kiểm thử bước 3', 'KT-B3', 'luat', '2025-10-01', '{thue}');
insert into public.van_ban_chunks (id, van_ban_id, thu_tu, noi_dung, trang_thai) values
  ('00000000-0000-4000-8000-0000000b3c10', '00000000-0000-4000-8000-0000000b3000', 1, 'Điều 10. Thuế suất 15% áp dụng.', 'da_trich_xuat'),
  ('00000000-0000-4000-8000-0000000b3c18', '00000000-0000-4000-8000-0000000b3000', 2,
   'Điều 18. Thuế suất 15% và 17% không áp dụng đối với doanh nghiệp là công ty con.', 'da_trich_xuat');
insert into public.pipeline_runs (id, pipeline_name, chunk_id, trang_thai, input, output, model, prompt_version, completed_at) values
  ('00000000-0000-4000-8000-0000000b3d10', 'extract_entities', '00000000-0000-4000-8000-0000000b3c10', 'hoan_tat', '{}', '{}', 'kt', 'kt', now()),
  ('00000000-0000-4000-8000-0000000b3d18', 'extract_entities', '00000000-0000-4000-8000-0000000b3c18', 'hoan_tat', '{}', '{}', 'kt', 'kt', now());
-- e15: mức 15% (Đ10); k4: nghĩa vụ Đ18 k4; kk: chủ thể "kê khai" (Đ18 k1) mà X1 nối nhầm
insert into public.entities (id, chunk_id, pipeline_run_id, ma_tam, ten_entity, loai_entity, mo_ta, so_dieu, dieu_khoan, noi_dung_goc, domain) values
  ('00000000-0000-4000-8000-0000000b3e15', '00000000-0000-4000-8000-0000000b3c10', '00000000-0000-4000-8000-0000000b3d10', 'e1',
   'Mức 15%', 'muc_thue', 'mt', 10, 'Điều 10, khoản 2', 'Thuế suất 15% áp dụng.', 'thue'),
  ('00000000-0000-4000-8000-0000000b3e04', '00000000-0000-4000-8000-0000000b3c18', '00000000-0000-4000-8000-0000000b3d18', 'e1',
   'Không áp dụng 15%, 17% cho công ty con', 'hanh_vi', 'mt', 18, 'Điều 18, khoản 4', 'không áp dụng đối với doanh nghiệp là công ty con', 'thue'),
  ('00000000-0000-4000-8000-0000000b3ecc', '00000000-0000-4000-8000-0000000b3c18', '00000000-0000-4000-8000-0000000b3d18', 'e2',
   'Doanh nghiệp nộp thuế theo kê khai', 'chu_the', 'mt', 18, 'Điều 18, khoản 1', 'doanh nghiệp', 'thue');
-- Cạnh X1 nối nhầm (LLM, căn cứ có "..." — không phải nguyên văn)
insert into public.entity_relationships (id, chunk_id, pipeline_run_id, source_entity_id, target_entity_id, loai_relationship, can_cu) values
  ('00000000-0000-4000-8000-0000000b3f01', '00000000-0000-4000-8000-0000000b3c18', '00000000-0000-4000-8000-0000000b3d18',
   '00000000-0000-4000-8000-0000000b3e04', '00000000-0000-4000-8000-0000000b3ecc', 'ap_dung_cho', 'Thuế suất 15% và 17% ... không áp dụng');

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

set local role authenticated;
-- ---------------------------------------------------------------- A: mức 15% đã duyệt (phạm vi có điều kiện)
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000b3a01","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
update public.entities set pham_vi = 'co_dieu_kien' where id = '00000000-0000-4000-8000-0000000b3e15';
select pg_temp.dung((public.approve_entity('00000000-0000-4000-8000-0000000b3e15', 'da_duyet')).trang_thai_duyet = 'da_duyet', '01 A duyệt mức 15%');

-- ---------------------------------------------------------------- A thêm cạnh bác bỏ k4 → 15% (đúng câu lệnh themCanh của màn)
insert into public.entity_relationships (chunk_id, source_entity_id, target_entity_id, loai_relationship, can_cu, chi_mot_phan)
values ('00000000-0000-4000-8000-0000000b3c18', '00000000-0000-4000-8000-0000000b3e04', '00000000-0000-4000-8000-0000000b3e15',
        'ngoai_le_bac_bo', 'Thuế suất 15% và 17% không áp dụng đối với doanh nghiệp là công ty con', false);
select pg_temp.dung((select trang_thai_duyet = 'cho_duyet' and nguoi_tao_id = '00000000-0000-4000-8000-0000000b3a01' and pipeline_run_id is null
                       from public.entity_relationships where loai_relationship = 'ngoai_le_bac_bo'),
  '02 cạnh mới: cho_duyet, người tạo = A (trigger ép), không gắn lượt LLM');
select pg_temp.mong_loi($q$insert into public.entity_relationships (chunk_id, source_entity_id, target_entity_id, loai_relationship, can_cu, trang_thai_duyet)
  values ('00000000-0000-4000-8000-0000000b3c18', '00000000-0000-4000-8000-0000000b3e04', '00000000-0000-4000-8000-0000000b3e15', 'ngoai_le_thay_the', 'x', 'da_duyet')$q$,
  'PT403', '03 client không tự đặt da_duyet khi thêm');
select pg_temp.dung((select count(*) = 1 from public.canh_dieu_kien_nghia_vu
                      where hanh_vi_id = '00000000-0000-4000-8000-0000000b3e15' and loai_canh = 'ngoai_le_bac_bo' and canh_trang_thai_duyet = 'cho_duyet'),
  '04 cạnh chờ duyệt đã vào view S9 (S9: ngoại lệ chưa xác nhận → cần bổ sung, không còn "áp dụng")');
select pg_temp.mong_loi($q$select public.approve_relationship((select id from public.entity_relationships where loai_relationship = 'ngoai_le_bac_bo'), 'da_duyet')$q$,
  'PT403', '05 A không tự duyệt cạnh mình tạo');

-- ---------------------------------------------------------------- A "sửa" cạnh X1 (đúng câu lệnh suaCanh): thay căn cứ bằng nguyên văn
update public.entity_relationships set can_cu = 'Thuế suất 15% và 17% không áp dụng đối với doanh nghiệp là công ty con',
       target_entity_id = '00000000-0000-4000-8000-0000000b3ecc'
 where id = '00000000-0000-4000-8000-0000000b3f01';
select pg_temp.dung((select nguoi_sua_cuoi_id = '00000000-0000-4000-8000-0000000b3a01' from public.entity_relationships
                      where id = '00000000-0000-4000-8000-0000000b3f01'), '06 sửa cạnh LLM → ghi người sửa = A');

-- ---------------------------------------------------------------- B
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000b3b01","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
select pg_temp.mong_loi($q$select public.approve_relationship((select id from public.entity_relationships where loai_relationship = 'ngoai_le_bac_bo'), 'da_duyet')$q$,
  'PT409', '07 B chưa duyệt được cạnh khi nguồn (k4) còn chờ');
update public.entities set pham_vi = 'co_dieu_kien' where id = '00000000-0000-4000-8000-0000000b3e04';
select pg_temp.dung((public.approve_entity('00000000-0000-4000-8000-0000000b3e04', 'da_duyet')).trang_thai_duyet = 'da_duyet', '08 B duyệt k4');
select pg_temp.dung((select trang_thai_duyet = 'cho_duyet' from public.entity_relationships where id = '00000000-0000-4000-8000-0000000b3f01'),
  '09 cạnh X1 đã sửa KHÔNG đi kèm khi duyệt k4 (vẫn chờ)');
select pg_temp.dung((public.approve_entity('00000000-0000-4000-8000-0000000b3ecc', 'tu_choi', 'kiểm thử', 'TX')).trang_thai_duyet = 'tu_choi',
  '10 B từ chối chủ thể "kê khai"');
select pg_temp.mong_loi($q$select public.approve_relationship('00000000-0000-4000-8000-0000000b3f01', 'da_duyet')$q$,
  'PT400', '11 đầu cạnh bị từ chối → không duyệt được cạnh, chỉ từ chối');
select pg_temp.dung((public.approve_relationship('00000000-0000-4000-8000-0000000b3f01', 'tu_choi', 'X1 nối nhầm k4 vào chủ thể kê khai')).trang_thai_duyet = 'tu_choi',
  '12 B từ chối cạnh X1');
select pg_temp.dung((public.approve_relationship((select id from public.entity_relationships where loai_relationship = 'ngoai_le_bac_bo'), 'da_duyet', 'kiểm thử')).trang_thai_duyet = 'da_duyet',
  '13 B duyệt cạnh bác bỏ do A tạo');
select pg_temp.dung((select count(*) = 2 from public.approvals where relationship_id is not null and nguoi_duyet_id = '00000000-0000-4000-8000-0000000b3b01'),
  '14 hai dòng approvals cho hai cạnh, người duyệt = B');
select pg_temp.dung((select count(*) = 1 from public.canh_dieu_kien_nghia_vu
                      where hanh_vi_id = '00000000-0000-4000-8000-0000000b3e15' and loai_canh = 'ngoai_le_bac_bo' and canh_trang_thai_duyet = 'da_duyet'),
  '15 view S9: cạnh bác bỏ đã duyệt');
select pg_temp.mong_loi($q$update public.entity_relationships set can_cu = 'y' where id = '00000000-0000-4000-8000-0000000b3f01'$q$,
  'PT409', '16 cạnh đã xử lý không sửa được');

-- ---------------------------------------------------------------- A sửa ngược sau khi B đã sửa: người sửa cuối đổi
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000b3a01","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
insert into public.entity_relationships (chunk_id, source_entity_id, target_entity_id, loai_relationship, can_cu)
values ('00000000-0000-4000-8000-0000000b3c18', '00000000-0000-4000-8000-0000000b3e04', '00000000-0000-4000-8000-0000000b3e15',
        'ngoai_le_thay_the', 'Thuế suất 15% và 17% không áp dụng');
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000b3b01","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
update public.entity_relationships set can_cu = 'không áp dụng đối với doanh nghiệp là công ty con' where loai_relationship = 'ngoai_le_thay_the';
select pg_temp.mong_loi($q$select public.approve_relationship((select id from public.entity_relationships where loai_relationship = 'ngoai_le_thay_the'), 'da_duyet')$q$,
  'PT403', '17 B đã sửa cạnh A tạo → B không tự duyệt được (cần người thứ ba)');

rollback;
