-- Dán vào SQL Editor SAU khi áp 011. CHỈ ĐỌC, một câu lệnh, một bảng kết quả. Mọi dòng phải có khop = true.
-- Dòng 9, 10, 11 phụ thuộc thời điểm: số mong đợi đúng khi áp TRƯỚC phiên duyệt 3/12 và trước khi bật văn bản.
select muc, mong_doi, thuc_te, mong_doi = thuc_te as khop from (values
  (1, 'hàm la_loai_ket_luan: hanh_vi, muc_thue được; mien_giam không', 't,t,f',
      concat_ws(',', public.la_loai_ket_luan('hanh_vi'), public.la_loai_ket_luan('muc_thue'), public.la_loai_ket_luan('mien_giam'))),
  (2, 'view, hàm duyệt, trigger diagnostics cùng dùng hàm đó', '3',
      ((pg_get_viewdef('public.canh_dieu_kien_nghia_vu'::regclass) like '%la_loai_ket_luan%')::int
       + (pg_get_functiondef('public.entity_du_dieu_kien_duyet(public.entities)'::regprocedure) like '%la_loai_ket_luan%')::int
       + (pg_get_functiondef('public.kiem_tra_diagnostic()'::regprocedure) like '%la_loai_ket_luan%')::int)::text),
  (3, 'quyền đọc view: authenticated có, anon không', 't,f',
      concat_ws(',', has_table_privilege('authenticated', 'public.canh_dieu_kien_nghia_vu', 'select'), has_table_privilege('anon', 'public.canh_dieu_kien_nghia_vu', 'select'))),
  (4, 'anon không gọi được la_loai_ket_luan', 'false', has_function_privilege('anon', 'public.la_loai_ket_luan(public.loai_entity)', 'execute')::text),
  (5, 'form còn đúng 4 trường', 'khoang_doanh_thu_ky_truoc,ky_tinh_thue_tndn,loai_hinh_kinh_doanh,phuong_phap_tinh_thue_tndn',
      (select string_agg(ma, ',' order by ma collate "C") from public.thuoc_tinh_ho_so where phan is not null)),
  (6, 'lựa chọn doanh thu: 3, không có chua_co_ky_truoc', 'den_3_ty,tren_3_den_50_ty,tren_50_ty',
      (select array_to_string(lua_chon, ',') from public.thuoc_tinh_ho_so where ma = 'khoang_doanh_thu_ky_truoc')),
  (7, 'từ điển không mất dòng nào', '32', (select count(*)::text from public.thuoc_tinh_ho_so)),
  (8, 'tổng entity không đổi (70 của 108 + 57 của TNDN)', '127', (select count(*)::text from public.entities)),
  (9, 'mức thuế: 8 chờ duyệt, 0 đã duyệt', '8,0',
      (select concat_ws(',', count(*) filter (where trang_thai_duyet = 'cho_duyet'), count(*) filter (where trang_thai_duyet = 'da_duyet'))
         from public.entities where loai_entity = 'muc_thue')),
  (10, 'cả hai văn bản vẫn draft (áp trước khi bật)', 'draft,draft', (select string_agg(trang_thai::text, ',') from public.van_ban)),
  (11, 'số cạnh S9 đọc được (áp trước phiên duyệt)', '18', (select count(*)::text from public.canh_dieu_kien_nghia_vu)),
  (12, 'authenticated, service_role gọi được entity_du_dieu_kien_duyet; anon không', 't,t,f',
      concat_ws(',', has_function_privilege('authenticated', 'public.entity_du_dieu_kien_duyet(public.entities)', 'execute'),
                     has_function_privilege('service_role', 'public.entity_du_dieu_kien_duyet(public.entities)', 'execute'),
                     has_function_privilege('anon', 'public.entity_du_dieu_kien_duyet(public.entities)', 'execute'))),
  (13, 'anon không gọi được kiem_tra_diagnostic', 'f', concat_ws(',', has_function_privilege('anon', 'public.kiem_tra_diagnostic()', 'execute'))),
  (14, 'anon không gọi được hàm nào trong schema public', '0',
      (select count(*)::text from pg_proc f where f.pronamespace = 'public'::regnamespace and has_function_privilege('anon', f.oid, 'execute'))),
  (15, 'authenticated vẫn gọi được approve_entity (màn duyệt)', 't',
      concat_ws(',', (select bool_and(has_function_privilege('authenticated', f.oid, 'execute')) from pg_proc f
                       where f.pronamespace = 'public'::regnamespace and f.proname = 'approve_entity'))),
  (16, 'không hồ sơ, điều kiện nào dùng chua_co_ky_truoc', '0',
      ((select count(*) from public.customers where thuoc_tinh::text like '%chua_co_ky_truoc%')
       + (select count(*) from public.entities where dieu_kien_may_doc::text like '%chua_co_ky_truoc%'))::text)
) v(stt, muc, mong_doi, thuc_te)
order by stt;
