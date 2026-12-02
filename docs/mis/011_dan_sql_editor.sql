begin;
do $$ begin
  if exists (select 1 from public.entities where loai_entity = 'muc_thue' and trang_thai_duyet = 'da_duyet' and pham_vi is null) then
    raise exception 'Có mức thuế đã duyệt mà chưa xác nhận phạm vi (đã khóa) — dừng, báo chủ repo';
  end if;
  if exists (select 1 from public.customers where thuoc_tinh ->> 'khoang_doanh_thu_ky_truoc' = 'chua_co_ky_truoc') then
    raise exception 'Có hồ sơ đang khai chua_co_ky_truoc — xử lý trước khi bỏ lựa chọn';
  end if;
  if exists (select 1 from public.entities where dieu_kien_may_doc::text like '%chua_co_ky_truoc%')
     or exists (select 1 from public.thuoc_tinh_ho_so where hien_khi::text like '%chua_co_ky_truoc%') then
    raise exception 'Có điều kiện dùng chua_co_ky_truoc — xử lý trước khi bỏ lựa chọn';
  end if;
end $$;
create or replace function public.la_loai_ket_luan(p_loai public.loai_entity)
returns boolean
language sql immutable
set search_path = ''
as $$ select p_loai in ('hanh_vi', 'muc_thue') $$;
revoke all on function public.la_loai_ket_luan(public.loai_entity) from public, anon;
grant execute on function public.la_loai_ket_luan(public.loai_entity) to authenticated, service_role;
create or replace function public.entity_du_dieu_kien_duyet(e public.entities)
returns text
language plpgsql
stable
set search_path = ''
as $$
declare
  v_ma public.bo_ma_dieu_kien;
begin
  if public.la_loai_ket_luan(e.loai_entity) then
    if e.pham_vi is null then
      return case e.loai_entity when 'muc_thue' then 'Mức thuế' else 'Nghĩa vụ' end || ' chưa xác nhận phạm vi (chung / có điều kiện)';
    end if;
    return null;
  end if;

  if e.loai_entity not in ('chu_the', 'dieu_kien', 'nguong') then
    return null;
  end if;

  if e.ma_dieu_kien is null then
    return 'Chưa gán mã điều kiện C0–C7';
  end if;
  select * into v_ma from public.bo_ma_dieu_kien where ma = e.ma_dieu_kien;

  if v_ma.nhom = 'chung' then
    if e.loai_entity <> 'chu_the' then
      return format('Mã %s (áp dụng mọi đối tượng) chỉ dùng cho chủ thể, không cho %s', v_ma.ma, e.loai_entity);
    end if;
    if e.pham_vi is distinct from 'chung' or e.dieu_kien_may_doc is not null or e.khong_hinh_thuc_hoa then
      return format('Mã %s: phạm vi phải là "chung", không có điều kiện máy đọc, không gắn cờ không hình thức hóa', v_ma.ma);
    end if;
    return null;
  end if;

  if v_ma.nhom = 'may_doc' then
    if e.pham_vi is distinct from 'co_dieu_kien' or e.dieu_kien_may_doc is null or e.khong_hinh_thuc_hoa then
      return format('Mã %s: phạm vi phải là "có điều kiện" và có điều kiện máy đọc', v_ma.ma);
    end if;
    return null;
  end if;

  -- khong_hinh_thuc_hoa
  if e.pham_vi is distinct from 'co_dieu_kien' or not e.khong_hinh_thuc_hoa or e.dieu_kien_may_doc is not null then
    return format('Mã %s: phạm vi phải là "có điều kiện", gắn cờ không hình thức hóa, không có điều kiện máy đọc', v_ma.ma);
  end if;
  if v_ma.can_van_ban_dan_chieu and nullif(btrim(e.van_ban_dan_chieu), '') is null then
    return format('Mã %s: phải ghi văn bản được dẫn chiếu', v_ma.ma);
  end if;
  return null;
end;
$$;
revoke all on function public.entity_du_dieu_kien_duyet(public.entities) from public, anon;
grant execute on function public.entity_du_dieu_kien_duyet(public.entities) to authenticated, service_role;
create or replace function public.kiem_tra_diagnostic()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not exists (select 1 from public.entities
                  where id = new.entity_id and public.la_loai_ket_luan(loai_entity) and trang_thai_duyet = 'da_duyet') then
    raise exception 'Diagnostic chỉ tạo từ nghĩa vụ hoặc mức thuế đã duyệt' using errcode = 'PT400';
  end if;
  return new;
end;
$$;
revoke all on function public.kiem_tra_diagnostic() from public, anon;
drop view if exists public.canh_dieu_kien_nghia_vu;
create view public.canh_dieu_kien_nghia_vu
with (security_invoker = false) as
  select r.target_entity_id   as hanh_vi_id,
         r.source_entity_id   as entity_id,
         r.loai_relationship  as loai_canh,
         e.trang_thai_duyet   as entity_trang_thai_duyet,
         r.id                 as canh_id,
         r.trang_thai_duyet   as canh_trang_thai_duyet,
         r.chi_mot_phan,
         e.loai_entity        as entity_loai
    from public.entity_relationships r
    join public.entities hv on hv.id = r.target_entity_id
    join public.entities e  on e.id = r.source_entity_id
   where r.loai_relationship::text in ('dieu_kien', 'ngoai_le_bac_bo', 'ngoai_le_thay_the')
     and public.la_loai_ket_luan(hv.loai_entity) and hv.trang_thai_duyet = 'da_duyet'
  union all
  select r.source_entity_id, r.target_entity_id, r.loai_relationship, e.trang_thai_duyet,
         r.id, r.trang_thai_duyet, r.chi_mot_phan, e.loai_entity
    from public.entity_relationships r
    join public.entities hv on hv.id = r.source_entity_id
    join public.entities e  on e.id = r.target_entity_id
   where r.loai_relationship = 'ap_dung_cho'
     and public.la_loai_ket_luan(hv.loai_entity) and hv.trang_thai_duyet = 'da_duyet';
comment on view public.canh_dieu_kien_nghia_vu is
  'SECURITY DEFINER có chủ đích: S9 thấy cùng tập cạnh bất kể ai gọi. Chỉ id + loại + trạng thái + cờ, không nội dung. `hanh_vi_id` = mục được kết luận (nghĩa vụ hoặc mức thuế, 011).';
revoke all on table public.canh_dieu_kien_nghia_vu from anon, authenticated;
grant select on table public.canh_dieu_kien_nghia_vu to authenticated, service_role;
update public.thuoc_tinh_ho_so
   set lua_chon = '{den_3_ty,tren_3_den_50_ty,tren_50_ty}'
 where ma = 'khoang_doanh_thu_ky_truoc';
update public.thuoc_tinh_ho_so
   set phan = 1, tang = 'T0'
 where ma = 'loai_hinh_kinh_doanh';
update public.thuoc_tinh_ho_so
   set phan = null
 where ma in ('niem_yet', 'doi_thong_tin_dang_ky', 'doi_co_dong_ndt_nuoc_ngoai', 'loai_hinh_doanh_nghiep', 'chuyen_nhuong_von',
              'nhom_thu_nhap_tndn_d18k3', 'ngay_doi_thong_tin_dang_ky', 'ngay_doi_co_dong_ndt_nuoc_ngoai', 'ngay_chuyen_nhuong_von');
commit;
