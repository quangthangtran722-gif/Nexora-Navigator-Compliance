-- Kiểm thử migration 009 + 010 — MỘT transaction, ROLLBACK ở cuối: không để lại dòng nào.
-- Dùng: npm run test:db (MIS) hoặc psql trên cụm local dựng từ schema MIS.
-- Người dùng giả: A (curator, chuyên môn — không có dòng vai_duyet), M (curator được gán vai cơ học), K (khách hàng).

\set ON_ERROR_STOP 1
set client_min_messages = notice;
\pset tuples_only on
\pset format unaligned
begin;

-- ------------------------------------------------------------------ fixture (vai postgres)
insert into auth.users (id, email) values
  ('00000000-0000-4000-8000-0000000010a1', 'kt10-curator-a@example.invalid'),
  ('00000000-0000-4000-8000-0000000010b1', 'kt10-co-hoc@example.invalid'),
  ('00000000-0000-4000-8000-0000000010c2', 'kt10-khach@example.invalid');
insert into public.vai_duyet (user_id, vai, ghi_chu) values ('00000000-0000-4000-8000-0000000010b1', 'co_hoc', 'kiểm thử');

insert into public.van_ban (id, ten_van_ban, so_hieu, loai_van_ban, ngay_hieu_luc, domains)
values ('00000000-0000-4000-8000-00000000a010', 'Văn bản kiểm thử 010', 'KT-010', 'luat', '2026-07-01', '{thue}');
insert into public.van_ban_chunks (id, van_ban_id, thu_tu, noi_dung, trang_thai) values
  ('00000000-0000-4000-8000-00000000b101', '00000000-0000-4000-8000-00000000a010', 1, 'Điều 1. Kiểm thử.', 'da_trich_xuat');
insert into public.pipeline_runs (id, pipeline_name, chunk_id, trang_thai, input, output, model, prompt_version, completed_at)
values ('00000000-0000-4000-8000-00000000c101', 'extract_entities', '00000000-0000-4000-8000-00000000b101', 'hoan_tat',
        '{}', '{}', 'kiem-thu', 'kiem-thu', now());
-- f1..f6: entity chờ duyệt; f1, f2, f5 sẽ ở luồng A; f3 luồng B; f4 chưa phân luồng; f6 điều kiện C6
insert into public.entities (id, chunk_id, pipeline_run_id, ma_tam, ten_entity, loai_entity, mo_ta, so_dieu, dieu_khoan, noi_dung_goc, domain, ngay_co_hieu_luc)
select ('00000000-0000-4000-8000-0000000f000' || n)::uuid, '00000000-0000-4000-8000-00000000b101', '00000000-0000-4000-8000-00000000c101',
       'f' || n, 'Entity ' || n, l::public.loai_entity, 'mô tả', 1, 'k1', 'Kiểm thử.', 'thue', '2026-07-01'
  from (values (1, 'chu_the'), (2, 'chu_the'), (3, 'hanh_vi'), (4, 'chu_the'), (5, 'chu_the'), (6, 'dieu_kien')) v(n, l);

-- f7: nghĩa vụ đã duyệt (cho phần diagnostics)
insert into public.entities (id, chunk_id, pipeline_run_id, ma_tam, ten_entity, loai_entity, mo_ta, so_dieu, dieu_khoan, noi_dung_goc, domain, ngay_co_hieu_luc, pham_vi)
values ('00000000-0000-4000-8000-0000000f0007', '00000000-0000-4000-8000-00000000b101', '00000000-0000-4000-8000-00000000c101',
        'f7', 'Entity 7', 'hanh_vi', 'mô tả', 1, 'k1', 'Kiểm thử.', 'thue', '2026-07-01', 'chung');
select set_config('nexora.duyet_boi_nguoi', 'on', true);
update public.entities set trang_thai_duyet = 'da_duyet' where id = '00000000-0000-4000-8000-0000000f0007';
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
create or replace function pg_temp.la(p_ai text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', case p_ai
    when 'A' then '{"sub":"00000000-0000-4000-8000-0000000010a1","role":"authenticated","app_metadata":{"nexora_role":"curator"}}'
    when 'M' then '{"sub":"00000000-0000-4000-8000-0000000010b1","role":"authenticated","app_metadata":{"nexora_role":"curator"}}'
    else '{"sub":"00000000-0000-4000-8000-0000000010c2","role":"authenticated","app_metadata":{"customer_id":"a0000000-0000-0000-0000-000000000010"}}'
  end, true);
end $$;
grant execute on function pg_temp.mong_loi(text, text, text), pg_temp.dung(boolean, text), pg_temp.la(text) to authenticated;

-- ------------------------------------------------------------------ 009: lý do, dòng chưa gắn phòng
insert into public.customers (id, ten_cong_ty, domains, thuoc_tinh) values ('a0000000-0000-0000-0000-000000000010', 'KT 010', '{thue}', '{}');
insert into public.pipeline_runs (id, pipeline_name, customer_id, trang_thai, input, output, completed_at)
values ('00000000-0000-4000-8000-00000000c102', 'filter_domain', 'a0000000-0000-0000-0000-000000000010', 'hoan_tat', '{"hom_nay":"2026-11-23"}', '{}', now());

select pg_temp.mong_loi($q$insert into public.diagnostics (customer_id, entity_id, trang_thai_ap_dung, filter_run_id)
  values ('a0000000-0000-0000-0000-000000000010', '00000000-0000-4000-8000-0000000f0007', 'chua_du_thong_tin', '00000000-0000-4000-8000-00000000c102')$q$,
  '23514', '01 cần bổ sung mà không có lý do → CHECK chặn');
select pg_temp.mong_loi($q$insert into public.diagnostics (customer_id, entity_id, trang_thai_ap_dung, ly_do, thuoc_tinh_thieu, filter_run_id)
  values ('a0000000-0000-0000-0000-000000000010', '00000000-0000-4000-8000-0000000f0007', 'chua_du_thong_tin', '{thu_vien_chua_du}', '{khoang_doanh_thu_ky_truoc}', '00000000-0000-4000-8000-00000000c102')$q$,
  '23514', '02 có trường thiếu mà lý do không có ho_so_thieu → CHECK chặn');
insert into public.diagnostics (id, customer_id, entity_id, trang_thai_ap_dung, ly_do, filter_run_id, ngay_danh_gia)
values ('00000000-0000-4000-8000-00000000d101', 'a0000000-0000-0000-0000-000000000010', '00000000-0000-4000-8000-0000000f0007',
        'chua_du_thong_tin', '{thu_vien_chua_du}', '00000000-0000-4000-8000-00000000c102', '2026-11-23');
select pg_temp.dung((select department_id is null from public.diagnostics where id = '00000000-0000-4000-8000-00000000d101'),
                    '03 cần bổ sung vì thư viện chưa đủ, không trường thiếu, chưa gắn phòng → hợp lệ');
select pg_temp.dung((select noi_dung like 'Lý do: thu_vien_chua_du%' from public.notifications
                      where diagnostic_id = '00000000-0000-4000-8000-00000000d101' and giai_doan = 'hoi_bo_sung'),
                    '04 thông báo hỏi bổ sung ghi lý do');
select pg_temp.mong_loi($q$insert into public.diagnostics (customer_id, entity_id, trang_thai_ap_dung, ly_do, filter_run_id)
  values ('a0000000-0000-0000-0000-000000000010', '00000000-0000-4000-8000-0000000f0007', 'ap_dung', '{}', '00000000-0000-4000-8000-00000000c102')$q$,
  '23505', '05 hai dòng chưa gắn phòng cho cùng nghĩa vụ → UNIQUE nulls not distinct chặn');
update public.diagnostics set trang_thai_ap_dung = 'ap_dung', ly_do = '{}', noi_dung_diagnostic = 'Nội dung', generate_run_id = '00000000-0000-4000-8000-00000000c102'
 where id = '00000000-0000-4000-8000-00000000d101';
set local role authenticated;
select pg_temp.la('K');
select pg_temp.mong_loi($q$select public.approve_diagnostic('00000000-0000-4000-8000-00000000d101', 'da_duyet')$q$,
  'PT400', '06 duyệt dòng chưa gắn phòng mà không chọn phòng → PT400');
reset role;

-- ------------------------------------------------------------------ 010: từ điển
-- 011 gỡ 6 trường khỏi form (nhật ký #28). Các ca dưới kiểm CƠ CHẾ của 010 → bật lại trong transaction này, ROLLBACK ở cuối
update public.thuoc_tinh_ho_so set phan = 1 where ma in ('niem_yet', 'loai_hinh_doanh_nghiep');
update public.thuoc_tinh_ho_so set phan = 2 where ma in ('doi_thong_tin_dang_ky', 'doi_co_dong_ndt_nuoc_ngoai', 'chuyen_nhuong_von',
  'nhom_thu_nhap_tndn_d18k3', 'ngay_doi_thong_tin_dang_ky', 'ngay_doi_co_dong_ndt_nuoc_ngoai', 'ngay_chuyen_nhuong_von');
-- 011 đưa loai_hinh_kinh_doanh hỏi lại (nhật ký #27): 9 trường v1 + 3 trường ngày + 1
select pg_temp.dung((select count(*) = 12 from public.thuoc_tinh_ho_so where phan is not null and ma <> 'loai_hinh_kinh_doanh'), '07 từ điển: 9 trường + 3 trường ngày có phan');
select pg_temp.dung((select count(*) = 0 from public.thuoc_tinh_ho_so where phan is not null and ma in ('co_giao_dich_lien_ket', 'nganh', 'quy_mo')),
                    '08 trường T4 và trường cũ ngoài từ điển không hỏi');
select pg_temp.dung(public.dieu_kien_may_doc_hop_le('{"thuoc_tinh":"ngay_chuyen_nhuong_von","toan_tu":"gte","gia_tri":"2026-07-01"}') is null
                    and public.dieu_kien_may_doc_hop_le('{"thuoc_tinh":"ngay_chuyen_nhuong_von","toan_tu":"gte","gia_tri":"1/7/2026"}') is not null
                    and public.dieu_kien_may_doc_hop_le('{"thuoc_tinh":"khoang_doanh_thu_ky_truoc","toan_tu":"in","gia_tri":["den_3_ty"]}') is null,
                    '09 điều kiện máy đọc: kiểu date, khoảng doanh thu với in');
select pg_temp.mong_loi($q$update public.thuoc_tinh_ho_so set hien_khi = '{"thuoc_tinh":"khong_co","toan_tu":"eq","gia_tri":1}' where ma = 'niem_yet'$q$,
  'PT400', '10 hien_khi trên trường không có trong từ điển → chặn');
update public.customers set thuoc_tinh = '{"ngay_doi_thong_tin_dang_ky":"2026-11-05","khoang_doanh_thu_ky_truoc":null}',
       thuoc_tinh_trong = '{"khoang_doanh_thu_ky_truoc":"khong_muon_tra_loi"}' where id = 'a0000000-0000-0000-0000-000000000010';
select pg_temp.dung(true, '11 ngày hợp lệ + "không muốn trả lời" với giá trị null → nhận');
select pg_temp.mong_loi($q$update public.customers set thuoc_tinh = '{"khoang_doanh_thu_ky_truoc":"den_3_ty"}' where id = 'a0000000-0000-0000-0000-000000000010'$q$,
  'PT400', '12 vừa có giá trị vừa ghi không trả lời → chặn');
select pg_temp.mong_loi($q$update public.customers set thuoc_tinh_trong = '{"niem_yet":"co_le"}' where id = 'a0000000-0000-0000-0000-000000000010'$q$,
  'PT400', '13 thuoc_tinh_trong chỉ nhận khong_chac / khong_muon_tra_loi');
select pg_temp.mong_loi($q$update public.customers set thuoc_tinh = '{"ngay_chuyen_nhuong_von":"05/11/2026"}' where id = 'a0000000-0000-0000-0000-000000000010'$q$,
  'PT400', '14 ngày sai định dạng → chặn');

-- cau_hoi_ho_so: chỉ hỏi trường có điều kiện C1–C3 đã duyệt của văn bản active dùng tới
update public.van_ban set trang_thai = 'active' where id = '00000000-0000-4000-8000-00000000a010';
update public.entities set ma_dieu_kien = 'C3', pham_vi = 'co_dieu_kien',
       dieu_kien_may_doc = '{"thuoc_tinh":"doi_co_dong_ndt_nuoc_ngoai","toan_tu":"eq","gia_tri":true}'
 where id = '00000000-0000-4000-8000-0000000f0006';
select pg_temp.dung((select count(*) = 0 from public.cau_hoi_ho_so()), '15 điều kiện chưa duyệt → form không hỏi gì');
select set_config('nexora.duyet_boi_nguoi', 'on', true);
update public.entities set trang_thai_duyet = 'da_duyet' where id = '00000000-0000-4000-8000-0000000f0006';
select set_config('nexora.duyet_boi_nguoi', 'off', true);
select pg_temp.dung((select array_agg(ma order by ma) = '{doi_co_dong_ndt_nuoc_ngoai,loai_hinh_doanh_nghiep,ngay_doi_co_dong_ndt_nuoc_ngoai}'
                       from public.cau_hoi_ho_so()),
                    '16 điều kiện đã duyệt → hỏi trường đó + trường điều kiện hiện (loại hình) + trường ngày');
select pg_temp.dung((select can_cu = '[{"so_hieu": "KT-010", "dieu_khoan": "k1"}]' from public.cau_hoi_ho_so() where ma = 'doi_co_dong_ndt_nuoc_ngoai'),
                    '17 câu hỏi kèm căn cứ (điều khoản, số hiệu)');

-- trường ngoài từ điển
select pg_temp.mong_loi($q$update public.entities set truong_ngoai_tu_dien = 'quan_he_lien_ket' where id = '00000000-0000-4000-8000-0000000f0004'$q$,
  '23514', '18 truong_ngoai_tu_dien chỉ khi mã C6');
update public.entities set ma_dieu_kien = 'C6', khong_hinh_thuc_hoa = true, truong_ngoai_tu_dien = 'quan_he_lien_ket'
 where id = '00000000-0000-4000-8000-0000000f0004';
select pg_temp.dung(true, '19 C6 + truong_ngoai_tu_dien → nhận');

-- ------------------------------------------------------------------ 010: luồng duyệt
set local role authenticated;
select pg_temp.la('A');
select pg_temp.mong_loi($q$select public.dat_luong_ban_dau('00000000-0000-4000-8000-0000000f0001', 'A', 'A1', 'v1')$q$,
  '42501', '20 curator không tự đặt luồng ban đầu (chỉ service_role)');
select pg_temp.mong_loi($q$update public.entities set luong = 'A' where id = '00000000-0000-4000-8000-0000000f0001'$q$,
  '42501', '21 không UPDATE thẳng cột luong');
reset role;
set local role service_role;
select public.dat_luong_ban_dau(('00000000-0000-4000-8000-0000000f000' || n)::uuid, l, 'kt', 'phan-luong-v1')
  from (values (1, 'A'), (2, 'A'), (3, 'B'), (5, 'A')) v(n, l);
reset role;
select pg_temp.dung((select count(*) = 4 from public.phan_luong_ket_qua), '22 luồng ban đầu + luật khớp ghi ở bảng chỉ service_role đọc');
select pg_temp.mong_loi($q$select public.dat_luong_ban_dau('00000000-0000-4000-8000-0000000f0001', 'B', 'x', 'v1')$q$,
  'PT409', '23 đặt luồng ban đầu chỉ một lần');

set local role authenticated;
select pg_temp.la('M');
select pg_temp.dung(public.vai_duyet_hien_tai() = 'co_hoc', '24 vai cơ học đọc từ vai_duyet');
select pg_temp.mong_loi($q$select 1 from public.phan_luong_ket_qua$q$, '42501', '25 người duyệt không đọc được luật đã khớp');
select pg_temp.dung((select public.approve_entity('00000000-0000-4000-8000-0000000f0003', 'tu_choi', null, 'NN-CT') is null),
                    '26 cơ học từ chối mục luồng B → bị chặn (trả null, không raise)');
select pg_temp.dung((select public.approve_entity('00000000-0000-4000-8000-0000000f0001', 'da_duyet') is null),
                    '27 cơ học DUYỆT mục luồng A → bị chặn (duyệt là ghi vào thư viện)');
select pg_temp.dung((select public.approve_entity('00000000-0000-4000-8000-0000000f0004', 'tu_choi', null, 'TX') is null),
                    '28 cơ học thao tác mục chưa phân luồng → bị chặn');
select pg_temp.mong_loi($q$select public.approve_entity('00000000-0000-4000-8000-0000000f0001', 'tu_choi')$q$,
  'PT400', '29 từ chối không chọn nhóm → PT400 (E1 = 0 theo cấu tạo)');
select pg_temp.dung((select (public.approve_entity('00000000-0000-4000-8000-0000000f0001', 'tu_choi', null, 'NN-CT')).nhom_tu_choi = 'NN-CT'),
                    '30 cơ học từ chối mục luồng A với nhóm → được');
select pg_temp.dung(public.chuyen_luong('00000000-0000-4000-8000-0000000f0002', 'B', 'van: tên không có nguyên chữ trong câu'),
                    '31 van an toàn: cơ học chuyển A → B');
select pg_temp.dung(not public.chuyen_luong('00000000-0000-4000-8000-0000000f0002', 'A'), '32 B → A bị chặn (trả false)');
select pg_temp.la('A');
select pg_temp.dung(not public.chuyen_luong('00000000-0000-4000-8000-0000000f0003', 'A'), '33 B → A bị chặn cả với người chuyên môn');
select pg_temp.dung((select (public.approve_entity('00000000-0000-4000-8000-0000000f0003', 'tu_choi', null, 'NN-NV')).trang_thai_duyet = 'tu_choi'),
                    '34 chuyên môn thao tác mục luồng B → được');
select pg_temp.dung((select count(*) = 5 from public.thao_tac_bi_chan where entity_id::text like '00000000-0000-4000-8000-0000000f%'),
                    '35 đếm thao tác bị chặn (E3): 3 approve + 2 chuyển B → A, dòng vết vẫn còn dù thao tác bị chặn');
select pg_temp.dung((select count(*) = 1 from public.vet_chuyen_luong where tu = 'A' and den = 'B'), '36 vết chuyển A → B');
reset role;
select pg_temp.mong_loi($q$update public.entities set luong = 'A' where id = '00000000-0000-4000-8000-0000000f0002'$q$,
  'PT403', '37 kể cả vai postgres: luồng chỉ đổi A → B');

reset role;
rollback;
