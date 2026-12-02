-- Dán vào SQL Editor của MIS. CHỈ ĐỌC, một câu lệnh, một bảng kết quả. Chạy lúc nào cũng được.
-- Vì sao có file này: dòng 14 của 011_kiem_sau_khi_ap.sql chỉ quét HÀM. Khối này quét cả bảng, view, sequence, quyền theo cột, và đo lại
-- bốn chỗ quyền thừa a, b, c, d của research/quyen/RA_SOAT_QUYEN.md §5.
-- Không thay `npm run test:db`: Q6 ở đó tạo thật một bảng / hàm rồi đo, khối này chỉ đọc cấu hình quyền mặc định (dòng 8).
-- Dòng 9 mong đợi 3: phần do nền tảng đặt, không sửa được. Ra số khác nghĩa là nền tảng đã đổi, không phải lỗi của nhóm.
-- Dòng 10 là mẫu số, không có số mong đợi.
with bang as (
  select c.oid, c.relname, c.relkind, c.relrowsecurity from pg_class c
   where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'p', 'v', 'm', 'f')
), chuoi as materialized (
  -- materialized: không có nó, Postgres có thể gọi has_sequence_privilege trên bảng trước khi lọc, và báo lỗi "is not a sequence"
  select c.oid from pg_class c where c.relnamespace = 'public'::regnamespace and c.relkind = 'S'
), ham as (
  select p.oid from pg_proc p where p.pronamespace = 'public'::regnamespace
), mac_dinh as (
  select pg_get_userbyid(d.defaclrole) as chu, d.defaclobjtype as loai
    from pg_default_acl d cross join lateral aclexplode(d.defaclacl) a
   where d.defaclnamespace = 'public'::regnamespace and a.grantee = 'anon'::regrole
)
select stt, muc, mong_doi, thuc_te, case when mong_doi is null then null else mong_doi = thuc_te end as khop from (values
  (1, 'anon: bảng / view có bất kỳ quyền nào, kể cả theo cột', '0',
      (select count(*)::text from bang b
        where has_table_privilege('anon', b.oid, 'SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN')
           or has_any_column_privilege('anon', b.oid, 'SELECT, INSERT, UPDATE, REFERENCES'))),
  (2, 'anon: sequence có bất kỳ quyền nào', '0',
      (select count(*)::text from chuoi s where has_sequence_privilege('anon', s.oid, 'USAGE, SELECT, UPDATE'))),
  (3, 'c. anon: hàm gọi được (11/11: 12, rồi 11, rồi 0)', '0',
      (select count(*)::text from ham f where has_function_privilege('anon', f.oid, 'EXECUTE'))),
  (4, 'authenticated: bảng / view còn TRUNCATE, TRIGGER, REFERENCES, MAINTAIN', '0',
      (select count(*)::text from bang b where has_table_privilege('authenticated', b.oid, 'TRUNCATE, TRIGGER, REFERENCES, MAINTAIN'))),
  (5, 'bảng chưa bật RLS', '0', (select count(*)::text from bang b where b.relkind in ('r', 'p') and not b.relrowsecurity)),
  (6, 'a. authenticated: view còn quyền ghi', '0',
      (select count(*)::text from bang b where b.relkind in ('v', 'm') and has_table_privilege('authenticated', b.oid, 'INSERT, UPDATE, DELETE'))),
  (7, 'b. authenticated: UPDATE trên van_ban_thay_the', 'false',
      (has_table_privilege('authenticated', 'public.van_ban_thay_the', 'UPDATE')
       or has_any_column_privilege('authenticated', 'public.van_ban_thay_the', 'UPDATE'))::text),
  (8, 'c. quyền mặc định của vai postgres còn cấp cho anon (số loại đối tượng)', '0',
      (select count(distinct loai)::text from mac_dinh where chu = 'postgres')),
  (9, 'd. quyền mặc định của supabase_admin vẫn cấp cho anon (số loại; nền tảng đặt, KHÔNG sửa được)', '3',
      (select count(distinct loai)::text from mac_dinh where chu = 'supabase_admin')),
  (10, 'mẫu số đã quét: bảng, view, sequence, hàm', null,
      concat_ws(', ', (select count(*) from bang where relkind in ('r', 'p', 'f')), (select count(*) from bang where relkind in ('v', 'm')),
                      (select count(*) from chuoi), (select count(*) from ham)))
) v(stt, muc, mong_doi, thuc_te)
order by stt;
