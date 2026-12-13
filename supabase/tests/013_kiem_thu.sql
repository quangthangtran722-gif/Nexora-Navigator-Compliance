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

select pg_temp.dung(has_column_privilege('authenticated', 'public.diagnostics', 'ly_do', 'UPDATE')
                    and has_column_privilege('authenticated', 'public.diagnostics', 'ngay_danh_gia', 'UPDATE'),
  '01 authenticated có quyền UPDATE ly_do, ngay_danh_gia');

-- khách hàng trả lời "Cần bổ sung" → /api/pipeline/filter chạy bằng JWT của chính khách hàng
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000013b1","role":"authenticated","app_metadata":{"nexora_role":"customer","customer_id":"a0000000-0000-0000-0000-000000000013"}}', true);

select pg_temp.dung(pg_temp.so_dong($q$update public.diagnostics
     set trang_thai_ap_dung = 'khong_ap_dung', thuoc_tinh_thieu = '{}', ly_do = '{}', ngay_danh_gia = '2026-12-14',
         filter_run_id = '00000000-0000-4000-8000-00000000c132'
   where id = '00000000-0000-4000-8000-0000000d1301' and trang_thai_duyet = 'cho_duyet'$q$) = 1,
  '02 đối chiếu lại dưới JWT khách hàng (capNhat): cần bổ sung → không áp dụng, ghi ly_do + ngay_danh_gia');
select pg_temp.dung(pg_temp.so_dong($q$update public.diagnostics
     set trang_thai_ap_dung = 'chua_du_thong_tin', thuoc_tinh_thieu = '{}', ly_do = '{thu_vien_chua_du}', ngay_danh_gia = '2026-12-14',
         filter_run_id = '00000000-0000-4000-8000-00000000c132'
   where id = '00000000-0000-4000-8000-0000000d1302' and trang_thai_duyet = 'cho_duyet'$q$) = 1,
  '03 đối chiếu lại dưới JWT khách hàng: đổi lý do ho_so_thieu → thu_vien_chua_du');
select pg_temp.dung(pg_temp.so_dong($q$update public.diagnostics
     set trang_thai_ap_dung = 'khong_ap_dung', thuoc_tinh_thieu = '{}', ly_do = '{}', filter_run_id = '00000000-0000-4000-8000-00000000c132'
   where id in ('00000000-0000-4000-8000-0000000d1303') and trang_thai_duyet = 'cho_duyet'$q$) = 1,
  '04 đối chiếu lại dưới JWT khách hàng (datKhongApDung)');
select pg_temp.dung(pg_temp.so_dong($q$update public.diagnostics
     set trang_thai_ap_dung = 'khong_ap_dung', thuoc_tinh_thieu = '{}', ly_do = '{}', filter_run_id = '00000000-0000-4000-8000-00000000c132'
   where id = '00000000-0000-4000-8000-0000000d1304' and trang_thai_duyet = 'cho_duyet'$q$) = 0,
  '05 dòng đã xử lý không bị filter ghi đè (điều kiện cho_duyet)');
select pg_temp.mong_loi($q$update public.diagnostics set trang_thai_ap_dung = 'ap_dung', thuoc_tinh_thieu = '{}', ly_do = '{}'
   where id = '00000000-0000-4000-8000-0000000d1304'$q$, 'PT409', '06 dòng đã xử lý: đổi kết luận bị khóa (khoa_diagnostic)');
reset role;

select pg_temp.dung((select count(*) = 1 from public.notifications
                      where diagnostic_id = '00000000-0000-4000-8000-0000000d1302' and giai_doan = 'hoi_bo_sung'
                        and noi_dung like '%thu_vien_chua_du%'),
  '07 đổi ly_do dưới JWT → trigger thông báo hỏi bổ sung ghi lý do mới');

-- khách hàng khác: RLS chặn (0 dòng), không phải lỗi quyền
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000013b2","role":"authenticated","app_metadata":{"nexora_role":"customer","customer_id":"a0000000-0000-0000-0000-000000000113"}}', true);
select pg_temp.dung(pg_temp.so_dong($q$update public.diagnostics set ly_do = '{can_chuyen_mon}', trang_thai_ap_dung = 'chua_du_thong_tin'
   where id = '00000000-0000-4000-8000-0000000d1301'$q$) = 0, '08 khách hàng khác không sửa được dòng của công ty khác (RLS)');

-- chuyên viên bấm "Quét lại" → /api/pipeline/rescan chạy bằng JWT chuyên viên
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000013a1","role":"authenticated","app_metadata":{"nexora_role":"curator"}}', true);
select pg_temp.dung(pg_temp.so_dong($q$update public.diagnostics
     set trang_thai_ap_dung = 'chua_du_thong_tin', thuoc_tinh_thieu = '{khoang_doanh_thu_ky_truoc}', ly_do = '{ho_so_thieu}',
         ngay_danh_gia = '2026-12-15', filter_run_id = '00000000-0000-4000-8000-00000000c132'
   where id = '00000000-0000-4000-8000-0000000d1301' and trang_thai_duyet = 'cho_duyet'$q$) = 1,
  '09 đối chiếu lại dưới JWT chuyên viên (Quét lại)');

-- GHI NHẬN hạn chế Q22: khách hàng gọi thẳng PostgREST, không qua S9
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000013b1","role":"authenticated","app_metadata":{"nexora_role":"customer","customer_id":"a0000000-0000-0000-0000-000000000013"}}', true);
select pg_temp.ghi_nhan($q$update public.diagnostics set trang_thai_ap_dung = 'khong_ap_dung', thuoc_tinh_thieu = '{}', ly_do = '{}'
   where id = '00000000-0000-4000-8000-0000000d1301'$q$, 'Q22a khách tự đổi "cần bổ sung" → "không áp dụng" trên dòng chờ duyệt');
select pg_temp.ghi_nhan($q$update public.diagnostics set trang_thai_ap_dung = 'ap_dung'
   where id = '00000000-0000-4000-8000-0000000d1303'$q$, 'Q22b khách tự đổi "không áp dụng" → "áp dụng" (không cần ly_do)');
select pg_temp.ghi_nhan($q$insert into public.diagnostics (customer_id, entity_id, trang_thai_ap_dung, filter_run_id)
   values ('a0000000-0000-0000-0000-000000000013', '00000000-0000-4000-8000-0000000f1305', 'khong_ap_dung', '00000000-0000-4000-8000-00000000c131')$q$,
  'Q22c khách tự chèn dòng kết luận, gắn vào một lượt S9 có sẵn của mình');
select pg_temp.ghi_nhan($q$update public.diagnostics set ngay_danh_gia = '2020-01-01'
   where id = '00000000-0000-4000-8000-0000000d1304'$q$, 'Q22d khách đổi ngay_danh_gia của dòng đã xử lý');
reset role;

rollback;
