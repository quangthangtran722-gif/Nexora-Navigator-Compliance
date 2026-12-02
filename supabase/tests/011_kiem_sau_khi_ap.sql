-- Dán vào SQL Editor SAU khi áp 011. CHỈ ĐỌC, một câu lệnh, một bảng kết quả. Mọi dòng phải có khop = true.
-- Hai dòng cuối phụ thuộc thời điểm: số mong đợi đúng khi áp TRƯỚC phiên duyệt 3/12.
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
  (11, 'số cạnh S9 đọc được (áp trước phiên duyệt)', '18', (select count(*)::text from public.canh_dieu_kien_nghia_vu))
) v(stt, muc, mong_doi, thuc_te)
order by stt;
