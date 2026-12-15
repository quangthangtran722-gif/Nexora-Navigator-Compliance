-- Kiểm thử migration 013 — một transaction, ROLLBACK ở cuối: không để lại dòng nào.
-- Dùng: psql "$MIS_DB_URL" -X -v ON_ERROR_STOP=1 -f supabase/tests/013_kiem_thu.sql
-- Ca chính (Q21): ĐỐI CHIẾU LẠI DƯỚI JWT. filterDomain chạy bằng JWT người gọi (khách hàng ở onboard / trả lời "Cần bổ sung",
-- chuyên viên ở "Quét lại") và UPDATE đúng các cột dưới đây. Trước 013, ca 02–05 ra 42501. Câu UPDATE chép theo
-- lib/pipeline/filterDomain.ts (syncDiagnostics.capNhat, datKhongApDung) — đổi câu ở đó thì đổi ở đây.
-- Các dòng "GHI NHẬN" không phải ca đạt: in ra hành vi hiện có của hạn chế Q22 (không sửa trước 23/12).
\set ON_ERROR_STOP 1
set client_min_messages = notice;
\pset tuples_only on
\pset format unaligned
begin;

insert into auth.users (id, email) values
  ('00000000-0000-4000-8000-0000000013a1', 'kt13-curator@example.invalid'),
  ('00000000-0000-4000-8000-0000000013b1', 'kt13-khach@example.invalid'),
  ('00000000-0000-4000-8000-0000000013b2', 'kt13-khach-khac@example.invalid');
insert into public.van_ban (id, ten_van_ban, so_hieu, loai_van_ban, ngay_hieu_luc, domains)
values ('00000000-0000-4000-8000-00000000a013', 'Văn bản kiểm thử 013', 'KT-013', 'luat', '2025-10-01', '{thue}');
insert into public.van_ban_chunks (id, van_ban_id, thu_tu, noi_dung, trang_thai)
values ('00000000-0000-4000-8000-00000000b013', '00000000-0000-4000-8000-00000000a013', 1, 'Điều 10. Kiểm thử.', 'da_trich_xuat');
insert into public.pipeline_runs (id, pipeline_name, chunk_id, trang_thai, input, output, model, prompt_version, completed_at)
values ('00000000-0000-4000-8000-00000000c013', 'extract_entities', '00000000-0000-4000-8000-00000000b013', 'hoan_tat', '{}', '{}', 'kiem-thu', 'kiem-thu', now());
insert into public.entities (id, chunk_id, pipeline_run_id, ma_tam, ten_entity, loai_entity, mo_ta, so_dieu, dieu_khoan, noi_dung_goc, domain, ngay_co_hieu_luc)
select ('00000000-0000-4000-8000-0000000f130' || n)::uuid, '00000000-0000-4000-8000-00000000b013', '00000000-0000-4000-8000-00000000c013',
       'g' || n, 'Nghĩa vụ ' || n, 'hanh_vi', 'mô tả', 10, 'k' || n, 'Kiểm thử.', 'thue', null
  from generate_series(1, 5) n;  -- nghĩa vụ 5 chưa có dòng diagnostics (dùng cho Q22c)
select set_config('nexora.duyet_boi_nguoi', 'on', true);
update public.entities set trang_thai_duyet = 'da_duyet' where id::text like '00000000-0000-4000-8000-0000000f130_';
select set_config('nexora.duyet_boi_nguoi', 'off', true);

insert into public.customers (id, ten_cong_ty, domains, thuoc_tinh) values
  ('a0000000-0000-0000-0000-000000000013', 'KT 013', '{thue}', '{}'),
  ('a0000000-0000-0000-0000-000000000113', 'KT 013 khác', '{thue}', '{}');
insert into public.pipeline_runs (id, pipeline_name, customer_id, trang_thai, input, output, completed_at) values
  ('00000000-0000-4000-8000-00000000c131', 'filter_domain', 'a0000000-0000-0000-0000-000000000013', 'hoan_tat', '{}', '{}', now()),
  ('00000000-0000-4000-8000-00000000c132', 'filter_domain', 'a0000000-0000-0000-0000-000000000013', 'hoan_tat', '{}', '{}', now());
-- lần quét đầu (INSERT — vốn chạy được): bốn dòng "cần bổ sung, hồ sơ thiếu doanh thu"
insert into public.diagnostics (id, customer_id, entity_id, trang_thai_ap_dung, ly_do, thuoc_tinh_thieu, ngay_danh_gia, filter_run_id)
select ('00000000-0000-4000-8000-0000000d130' || n)::uuid, 'a0000000-0000-0000-0000-000000000013',
       ('00000000-0000-4000-8000-0000000f130' || n)::uuid, 'chua_du_thong_tin', '{ho_so_thieu}', '{khoang_doanh_thu_ky_truoc}',
       '2026-12-13', '00000000-0000-4000-8000-00000000c131'
  from generate_series(1, 4) n;
-- dòng 4 đã được người đầu mối xử lý (khóa)
select set_config('nexora.duyet_boi_nguoi', 'on', true);
update public.diagnostics set trang_thai_duyet = 'tu_choi' where id = '00000000-0000-4000-8000-0000000d1304';
select set_config('nexora.duyet_boi_nguoi', 'off', true);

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
create or replace function pg_temp.so_dong(p_sql text) returns int language plpgsql as $$
declare n int;
begin
  execute p_sql; get diagnostics n = row_count; return n;
end $$;
create or replace function pg_temp.ghi_nhan(p_sql text, p_ca text) returns void language plpgsql as $$
declare n int;
begin
  execute p_sql; get diagnostics n = row_count;
  raise notice 'GHI NHẬN % — làm được (% dòng)', p_ca, n;
exception when others then
  raise notice 'GHI NHẬN % — bị chặn: % %', p_ca, sqlstate, sqlerrm;
end $$;
grant execute on function pg_temp.mong_loi(text, text, text), pg_temp.dung(boolean, text), pg_temp.so_dong(text),
  pg_temp.ghi_nhan(text, text) to authenticated;

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000013b1","role":"authenticated","app_metadata":{"nexora_role":"customer","customer_id":"a0000000-0000-0000-0000-000000000013"}}', true);
select pg_temp.ghi_nhan($q$update public.diagnostics set trang_thai_duyet = 'da_duyet' where id = '00000000-0000-4000-8000-0000000d1301'$q$, 'T6-e UPDATE trang_thai_duyet → da_duyet (dòng chờ duyệt của mình)');
select pg_temp.ghi_nhan($q$insert into public.diagnostics (customer_id, entity_id, trang_thai_ap_dung, filter_run_id, trang_thai_duyet, nguoi_duyet_id)
   values ('a0000000-0000-0000-0000-000000000013', '00000000-0000-4000-8000-0000000f1305', 'ap_dung', '00000000-0000-4000-8000-00000000c131', 'da_duyet', '00000000-0000-4000-8000-0000000013b1')$q$,
  'T6-f INSERT dòng mới với trang_thai_duyet = da_duyet');
select pg_temp.ghi_nhan($q$update public.diagnostics set noi_dung_diagnostic = 'sửa tay' where id = '00000000-0000-4000-8000-0000000d1302'$q$, 'T6-g UPDATE noi_dung_diagnostic (dòng chờ duyệt)');
select pg_temp.ghi_nhan($q$update public.diagnostics set noi_dung_diagnostic = 'sửa tay' where id = '00000000-0000-4000-8000-0000000d1304'$q$, 'T6-h UPDATE noi_dung_diagnostic (dòng đã xử lý)');
select pg_temp.ghi_nhan($q$update public.diagnostics set nguoi_duyet_id = '00000000-0000-4000-8000-0000000013b1' where id = '00000000-0000-4000-8000-0000000d1302'$q$, 'T6-i UPDATE nguoi_duyet_id');
select pg_temp.ghi_nhan($q$select public.approve_diagnostic('00000000-0000-4000-8000-0000000d1302'::uuid)$q$, 'T6-j gọi approve_diagnostic (đường chuẩn)');
reset role;
rollback;
