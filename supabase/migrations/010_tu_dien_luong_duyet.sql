-- 010_tu_dien_luong_duyet.sql — từ điển hồ sơ 9 trường (HS0), trường ngoài từ điển, luồng duyệt là quyền ở DB, nhóm từ chối
-- dạng danh sách. Thiết kế: HE_THONG_DA_CHOT nhật ký #19, #22, #23, #24; PLAN.md §2 HS0; research/bao-cao/PHAN_LUONG.md §1;
-- KHUNG_TRUOC_SAU.md §10 (E1, E3). Từ điển: lib/tuDienHoSo.ts là nguồn sự thật (tests/tuDienHoSo.test.ts so khớp file này).
-- Áp sau 009, trên project MIS. KHÔNG áp lên prod. Idempotent. `psql -f` KHÔNG kèm --single-transaction (phần 0 tự commit).
--
-- Nội dung:
--   0. `kieu_thuoc_tinh` thêm `date`.
--   1. Từ điển: `thuoc_tinh_ho_so` thêm `phan` (1 đăng ký / 2 hỏi bổ sung / null không hỏi), `tang`, `hien_khi` (định dạng điều
--      kiện máy đọc), `ma_ngay` (trường ngày đi kèm câu sự kiện). Nạp 9 trường + 3 trường ngày. 20 trường cũ giữ, `phan` null
--      (không hỏi nữa; key cũ trong customers.thuoc_tinh vẫn hợp lệ; `loai_hinh_kinh_doanh` chỉ đọc — 5 điều kiện C2 đã khóa
--      của Luật 108 dùng nó). Kiểm `date` trong `dieu_kien_may_doc_hop_le`, `kiem_tra_thuoc_tinh_khach_hang`.
--   2. `customers.thuoc_tinh_trong` {ma: 'khong_chac' | 'khong_muon_tra_loi'} (§9.2 nguyên tắc 7): key có ở đây ⇒ thuoc_tinh[ma]
--      null hoặc vắng. Người đầu mối sửa được (GRANT theo cột).
--   3. `cau_hoi_ho_so()`: trường mà ít nhất một điều kiện C1–C3 đã duyệt của văn bản active dùng tới + trường điều kiện hiện
--      (`hien_khi`) của chúng + trường ngày đi kèm, kèm căn cứ (điều khoản, số hiệu). Form không giữ danh sách cứng.
--   4. `entities.truong_ngoai_tu_dien` — C6 vì cần trường không có trong từ điển (nhật ký #19); chỉ khi mã C6.
--   5. Luồng duyệt (nhật ký #22): `entities.luong` A / B; `vai_duyet` (co_hoc / chuyen_mon; CHỦ REPO tự gán bằng SQL — AI
--      không tự cấp quyền; curator không có dòng = chuyen_mon); `phan_luong_ket_qua` (luật khớp, chỉ service_role đọc —
--      màn duyệt không được hiện); `vet_chuyen_luong`; `thao_tac_bi_chan` (E3). Đổi `luong` chỉ qua hàm:
--        - `dat_luong_ban_dau` (service_role, script phân luồng): null → A / B, một lần;
--        - `chuyen_luong(entity, den, ly_do)`: chỉ A → B. Đích A (B → A) luôn bị chặn, với mọi vai.
--      `approve_entity`: tài khoản cơ học chỉ được TỪ CHỐI mục ở luồng A. Thao tác sai luồng KHÔNG raise (raise hủy luôn dòng
--      ghi vết) — ghi `thao_tac_bi_chan` rồi trả về null; ứng dụng coi null là "bị chặn".
--   6. Nhóm từ chối dạng danh sách (nhật ký #23): `entities.nhom_tu_choi` ∈ 5 nhóm #18; `approve_entity(..., p_nhom_tu_choi)`
--      bắt buộc khi từ chối entity. Thay quy ước gõ tiền tố vào ghi chú.
--
-- Dữ liệu cũ: entity hiện có `luong` null (Luật 108 đã duyệt xong 17/11, không phân luồng). `approve_entity` bản 3 tham số bị
-- thay bằng bản 4 tham số (tham số mới có mặc định → lời gọi cũ từ chối entity sẽ nhận PT400 "chọn nhóm từ chối").

-- ---------------------------------------------------------------- 0. kiểu date (tự commit)

alter type public.kieu_thuoc_tinh add value if not exists 'date';

begin;

-- ---------------------------------------------------------------- 1. từ điển

alter table public.thuoc_tinh_ho_so
  add column if not exists phan     smallint,
  add column if not exists tang     text,
  add column if not exists hien_khi jsonb,
  add column if not exists ma_ngay  text;
alter table public.thuoc_tinh_ho_so drop constraint if exists thuoc_tinh_phan_hop_le;
alter table public.thuoc_tinh_ho_so add constraint thuoc_tinh_phan_hop_le check (phan is null or phan in (1, 2));
alter table public.thuoc_tinh_ho_so drop constraint if exists thuoc_tinh_tang_hop_le;
alter table public.thuoc_tinh_ho_so add constraint thuoc_tinh_tang_hop_le check (tang is null or tang in ('T0', 'T1', 'T2', 'T3'));
alter table public.thuoc_tinh_ho_so drop constraint if exists thuoc_tinh_ma_ngay_fkey;
alter table public.thuoc_tinh_ho_so add constraint thuoc_tinh_ma_ngay_fkey
  foreign key (ma_ngay) references public.thuoc_tinh_ho_so (ma) on update cascade on delete restrict;

-- 3 trường ngày trước (khóa ngoại ma_ngay), rồi 9 trường. lua_chon: chỉ giá trị; nhãn ở lib/tuDienHoSo.ts.
insert into public.thuoc_tinh_ho_so (ma, cau_hoi, kieu, domain, lua_chon, mo_ta, phan, tang, hien_khi, ma_ngay) values
  ('ngay_doi_thong_tin_dang_ky', 'Ngày thay đổi', 'date', 'doanh_nghiep', null, 'Ngày đi kèm doi_thong_tin_dang_ky (từ điển v1, #19)', 2, 'T3', null, null),
  ('ngay_doi_co_dong_ndt_nuoc_ngoai', 'Ngày thay đổi', 'date', 'doanh_nghiep', null, 'Ngày đi kèm doi_co_dong_ndt_nuoc_ngoai (từ điển v1, #19)', 2, 'T3', null, null),
  ('ngay_chuyen_nhuong_von', 'Ngày chuyển nhượng', 'date', 'thue', null, 'Ngày đi kèm chuyen_nhuong_von (từ điển v1, #19)', 2, 'T3', null, null)
on conflict (ma) do update set cau_hoi = excluded.cau_hoi, kieu = excluded.kieu, domain = excluded.domain, lua_chon = excluded.lua_chon,
  mo_ta = excluded.mo_ta, phan = excluded.phan, tang = excluded.tang, hien_khi = excluded.hien_khi, ma_ngay = excluded.ma_ngay;

insert into public.thuoc_tinh_ho_so (ma, cau_hoi, kieu, domain, lua_chon, mo_ta, phan, tang, hien_khi, ma_ngay) values
  ('loai_hinh_doanh_nghiep', 'Loại hình doanh nghiệp', 'text', 'doanh_nghiep',
   '{tnhh_1tv,tnhh_2tv_tro_len,co_phan,hop_danh,tu_nhan}', 'Từ điển v1 (#19). T0', 1, 'T0', null, null),
  ('niem_yet', 'Cổ phiếu của công ty có niêm yết hoặc đăng ký giao dịch chứng khoán không?', 'boolean', 'doanh_nghiep',
   null, 'Từ điển v1 (#19). Chỉ CTCP', 1, 'T0', '{"thuoc_tinh":"loai_hinh_doanh_nghiep","toan_tu":"eq","gia_tri":"co_phan"}', null),
  ('phuong_phap_tinh_thue_tndn', 'Doanh nghiệp nộp thuế thu nhập doanh nghiệp theo phương pháp nào?', 'text', 'thue',
   '{ke_khai,ty_le_tren_doanh_thu}', 'Từ điển v1 (#19). T2', 1, 'T2', null, null),
  ('ky_tinh_thue_tndn', 'Kỳ tính thuế thu nhập doanh nghiệp', 'text', 'thue',
   '{nam_duong_lich,nam_tai_chinh_khac}', 'Từ điển v1 (#19). T2', 1, 'T2', null, null),
  ('khoang_doanh_thu_ky_truoc', 'Tổng doanh thu của kỳ tính thuế thu nhập doanh nghiệp trước liền kề', 'text', 'thue',
   '{den_3_ty,tren_3_den_50_ty,tren_50_ty,chua_co_ky_truoc}', 'Từ điển v1 (#19). T1, hỏi khoảng không hỏi số', 2, 'T1', null, null),
  ('nhom_thu_nhap_tndn_d18k3', 'Doanh nghiệp có thu nhập thuộc nhóm nào dưới đây?', 'text_array', 'thue',
   '{diem_a,diem_b,diem_c,khong_co}', 'Từ điển v1 (#19). TNDN Đ18 k3 a/b/c; điểm d là C5, không hỏi', 2, 'T3',
   '{"thuoc_tinh":"khoang_doanh_thu_ky_truoc","toan_tu":"in","gia_tri":["den_3_ty","tren_3_den_50_ty"]}', null),
  ('doi_thong_tin_dang_ky', 'Doanh nghiệp có thay đổi ngành, nghề hoặc nội dung đăng ký doanh nghiệp không?', 'boolean', 'doanh_nghiep',
   null, 'Từ điển v1 (#19). T3 + ngày', 2, 'T3', null, 'ngay_doi_thong_tin_dang_ky'),
  ('doi_co_dong_ndt_nuoc_ngoai', 'Công ty có thay đổi cổ đông là nhà đầu tư nước ngoài không?', 'boolean', 'doanh_nghiep',
   null, 'Từ điển v1 (#19). T3 + ngày, chỉ CTCP', 2, 'T3',
   '{"thuoc_tinh":"loai_hinh_doanh_nghiep","toan_tu":"eq","gia_tri":"co_phan"}', 'ngay_doi_co_dong_ndt_nuoc_ngoai'),
  ('chuyen_nhuong_von', 'Doanh nghiệp có chuyển nhượng hoặc nhận chuyển nhượng vốn, dự án đầu tư không?', 'boolean', 'thue',
   null, 'Từ điển v1 (#19). T3 + ngày', 2, 'T3', null, 'ngay_chuyen_nhuong_von')
on conflict (ma) do update set cau_hoi = excluded.cau_hoi, kieu = excluded.kieu, domain = excluded.domain, lua_chon = excluded.lua_chon,
  mo_ta = excluded.mo_ta, phan = excluded.phan, tang = excluded.tang, hien_khi = excluded.hien_khi, ma_ngay = excluded.ma_ngay;

comment on column public.thuoc_tinh_ho_so.phan is '1 = hỏi khi đăng ký; 2 = chỉ qua hỏi bổ sung khi S9 cần; null = không hỏi (trường cũ, T4).';
comment on column public.thuoc_tinh_ho_so.hien_khi is 'Điều kiện hiện câu hỏi, cùng định dạng dieu_kien_may_doc. Lọc ở TS bằng evaluateCondition.';

create or replace function public.dieu_kien_may_doc_hop_le(p jsonb)
returns text  -- null = hợp lệ, ngược lại là lý do
language plpgsql stable
set search_path = ''
as $$
declare
  v_kieu public.kieu_thuoc_tinh;
  v_op   text := p ->> 'toan_tu';
  v_val  jsonb := p -> 'gia_tri';
  v_elem text;
begin
  if jsonb_typeof(p) <> 'object' or not (p ?& array['thuoc_tinh', 'toan_tu', 'gia_tri'])
     or (select count(*) from jsonb_object_keys(p)) <> 3 then
    return 'phải là object đúng 3 key thuoc_tinh, toan_tu, gia_tri';
  end if;
  select kieu into v_kieu from public.thuoc_tinh_ho_so where ma = p ->> 'thuoc_tinh';
  if not found then
    return format('thuộc tính "%s" chưa có trong thuoc_tinh_ho_so', p ->> 'thuoc_tinh');
  end if;
  v_elem := case v_kieu::text when 'number' then 'number' when 'boolean' then 'boolean' else 'string' end;

  if v_kieu::text = 'boolean' and v_op in ('eq', 'neq') and jsonb_typeof(v_val) = 'boolean' then return null; end if;
  if v_kieu::text = 'number' and v_op in ('eq', 'neq', 'gt', 'gte', 'lt', 'lte') and jsonb_typeof(v_val) = 'number' then return null; end if;
  if v_kieu::text = 'date' and v_op in ('eq', 'neq', 'gt', 'gte', 'lt', 'lte') and jsonb_typeof(v_val) = 'string'
     and (v_val #>> '{}') ~ '^\d{4}-\d{2}-\d{2}$' then return null; end if;
  if v_kieu::text = 'text' and v_op in ('eq', 'neq') and jsonb_typeof(v_val) = 'string' then return null; end if;
  if v_kieu::text = 'text_array' and v_op = 'contains' and jsonb_typeof(v_val) = 'string' then return null; end if;
  if ((v_kieu::text in ('number', 'text') and v_op in ('in', 'not_in')) or (v_kieu::text = 'text_array' and v_op = 'contains_any'))
     and jsonb_typeof(v_val) = 'array' and jsonb_array_length(v_val) > 0
     and not exists (select 1 from jsonb_array_elements(v_val) x where jsonb_typeof(x) <> v_elem) then
    return null;
  end if;
  return format('toán tử "%s" / giá trị %s không hợp với kiểu %s', v_op, v_val, v_kieu);
end;
$$;

-- hien_khi phải là điều kiện máy đọc hợp lệ trên một trường của từ điển
create or replace function public.kiem_tra_hien_khi()
returns trigger
language plpgsql
set search_path = ''
as $$
declare v_ly_do text;
begin
  if new.hien_khi is not null then
    v_ly_do := public.dieu_kien_may_doc_hop_le(new.hien_khi);
    if v_ly_do is not null then
      raise exception 'hien_khi của "%" không hợp lệ: %', new.ma, v_ly_do using errcode = 'PT400';
    end if;
  end if;
  return new;
end;
$$;
revoke all on function public.kiem_tra_hien_khi() from public, anon, authenticated;
drop trigger if exists thuoc_tinh_kiem_tra_hien_khi on public.thuoc_tinh_ho_so;
create trigger thuoc_tinh_kiem_tra_hien_khi after insert or update of hien_khi on public.thuoc_tinh_ho_so
  for each row execute function public.kiem_tra_hien_khi();

-- ---------------------------------------------------------------- 2. "không chắc" / "không muốn trả lời"

alter table public.customers add column if not exists thuoc_tinh_trong jsonb not null default '{}';
comment on column public.customers.thuoc_tinh_trong is
  '{ma: khong_chac | khong_muon_tra_loi} — cả hai lưu thuoc_tinh[ma] = null (→ ho_so_thieu); lưu riêng để đo tỉ lệ từ chối trả lời.';

create or replace function public.kiem_tra_thuoc_tinh_khach_hang()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_key  text;
  v_val  jsonb;
  v_def  public.thuoc_tinh_ho_so;
  v_ok   boolean;
begin
  for v_key, v_val in select key, value from jsonb_each(new.thuoc_tinh) loop
    select * into v_def from public.thuoc_tinh_ho_so where ma = v_key;
    if not found then
      raise exception 'Thuộc tính "%" chưa có trong thuoc_tinh_ho_so', v_key using errcode = 'PT400';
    end if;
    continue when jsonb_typeof(v_val) = 'null';
    v_ok := case v_def.kieu::text
      when 'boolean' then jsonb_typeof(v_val) = 'boolean'
      when 'number'  then jsonb_typeof(v_val) = 'number'
      when 'date'    then jsonb_typeof(v_val) = 'string' and (v_val #>> '{}') ~ '^\d{4}-\d{2}-\d{2}$'
      when 'text'    then jsonb_typeof(v_val) = 'string'
                          and (v_def.lua_chon is null or (v_val #>> '{}') = any (v_def.lua_chon))
      when 'text_array' then jsonb_typeof(v_val) = 'array'
                          and not exists (
                            select 1 from jsonb_array_elements(v_val) x
                             where jsonb_typeof(x) <> 'string'
                                or (v_def.lua_chon is not null and not (x #>> '{}') = any (v_def.lua_chon)))
    end;
    if not v_ok then
      raise exception 'Giá trị % không hợp lệ cho thuộc tính "%" (kiểu %)', v_val, v_key, v_def.kieu using errcode = 'PT400';
    end if;
  end loop;
  for v_key, v_val in select key, value from jsonb_each(new.thuoc_tinh_trong) loop
    if not exists (select 1 from public.thuoc_tinh_ho_so where ma = v_key) then
      raise exception 'Thuộc tính "%" chưa có trong thuoc_tinh_ho_so', v_key using errcode = 'PT400';
    end if;
    if jsonb_typeof(v_val) <> 'string' or (v_val #>> '{}') not in ('khong_chac', 'khong_muon_tra_loi') then
      raise exception 'thuoc_tinh_trong["%"] chỉ nhận khong_chac / khong_muon_tra_loi', v_key using errcode = 'PT400';
    end if;
    if jsonb_typeof(coalesce(new.thuoc_tinh -> v_key, 'null'::jsonb)) <> 'null' then
      raise exception 'Thuộc tính "%" vừa có giá trị vừa ghi không trả lời', v_key using errcode = 'PT400';
    end if;
  end loop;
  return new;
end;
$$;
drop trigger if exists customers_kiem_tra_thuoc_tinh on public.customers;
create trigger customers_kiem_tra_thuoc_tinh before insert or update of thuoc_tinh, thuoc_tinh_trong on public.customers
  for each row execute function public.kiem_tra_thuoc_tinh_khach_hang();
grant update (thuoc_tinh_trong) on public.customers to authenticated;

-- ---------------------------------------------------------------- 3. câu hỏi sinh từ thư viện

create or replace function public.cau_hoi_ho_so()
returns table (ma text, cau_hoi text, kieu text, lua_chon text[], phan smallint, tang text, hien_khi jsonb, ma_ngay text, can_cu jsonb)
language sql stable
security invoker
set search_path = ''
as $$
  with dung as (  -- trường mà điều kiện C1–C3 đã duyệt của văn bản active dùng
    select e.dieu_kien_may_doc ->> 'thuoc_tinh' as ma,
           jsonb_agg(distinct jsonb_build_object('dieu_khoan', e.dieu_khoan, 'so_hieu', v.so_hieu)) as can_cu
      from public.entities e
      join public.bo_ma_dieu_kien b on b.ma = e.ma_dieu_kien and b.nhom = 'may_doc'
      join public.van_ban_chunks c on c.id = e.chunk_id
      join public.van_ban v on v.id = c.van_ban_id and v.trang_thai = 'active'
     where e.trang_thai_duyet = 'da_duyet' and e.dieu_kien_may_doc is not null
     group by 1
  ), chon as (
    select t.ma, d.can_cu from public.thuoc_tinh_ho_so t join dung d on d.ma = t.ma where t.phan is not null
    union  -- trường điều kiện hiện câu hỏi của trường đã chọn
    select t.hien_khi ->> 'thuoc_tinh', '[]'::jsonb from public.thuoc_tinh_ho_so t join dung d on d.ma = t.ma
     where t.phan is not null and t.hien_khi is not null
    union  -- trường ngày đi kèm
    select t.ma_ngay, '[]'::jsonb from public.thuoc_tinh_ho_so t join dung d on d.ma = t.ma where t.phan is not null and t.ma_ngay is not null
  )
  select t.ma, t.cau_hoi, t.kieu::text, t.lua_chon, t.phan, t.tang, t.hien_khi, t.ma_ngay,
         coalesce((select jsonb_agg(x) from (select distinct jsonb_array_elements(c.can_cu) x from chon c where c.ma = t.ma) s), '[]')
    from public.thuoc_tinh_ho_so t
   where t.phan is not null and t.ma in (select c.ma from chon c)
   order by t.phan, t.tang, t.ma
$$;
revoke all on function public.cau_hoi_ho_so() from public, anon;
grant execute on function public.cau_hoi_ho_so() to authenticated, service_role;

-- ---------------------------------------------------------------- 4. trường ngoài từ điển (C6)

alter table public.entities add column if not exists truong_ngoai_tu_dien text;
alter table public.entities drop constraint if exists entities_truong_ngoai_tu_dien_chi_c6;
alter table public.entities add constraint entities_truong_ngoai_tu_dien_chi_c6
  check (truong_ngoai_tu_dien is null or coalesce(ma_dieu_kien = 'C6', false));
comment on column public.entities.truong_ngoai_tu_dien is
  'C6 vì điều kiện cần một trường không có trong từ điển 9 trường (nhật ký #19): tên trường cần. do:sau đếm theo văn bản.';
grant update (truong_ngoai_tu_dien) on table public.entities to authenticated;

-- ---------------------------------------------------------------- 5. luồng duyệt

alter table public.entities add column if not exists luong text;
alter table public.entities drop constraint if exists entities_luong_hop_le;
alter table public.entities add constraint entities_luong_hop_le check (luong is null or luong in ('A', 'B'));
comment on column public.entities.luong is
  'Luồng duyệt (nhật ký #22): A cơ học — chỉ mục nhiều khả năng bị từ chối; B chuyên môn. Đổi chỉ qua dat_luong_ban_dau / chuyen_luong.';

alter table public.entities add column if not exists nhom_tu_choi text;
alter table public.entities drop constraint if exists entities_nhom_tu_choi_hop_le;
alter table public.entities add constraint entities_nhom_tu_choi_hop_le
  check (nhom_tu_choi is null or (nhom_tu_choi in ('NN-CT', 'NN-NV', 'GQ', 'DV', 'TX') and trang_thai_duyet = 'tu_choi'));
comment on column public.entities.nhom_tu_choi is 'Nhóm từ chối (nhật ký #18, #23), chọn từ danh sách khi từ chối; chỉ ghi qua approve_entity.';

-- khóa sau khi xử lý: thêm cột mới vào danh sách
create or replace function public.khoa_entity()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (new.chunk_id, new.pipeline_run_id, new.ma_tam, new.noi_dung_goc, new.so_dieu, new.dieu_khoan)
     is distinct from
     (old.chunk_id, old.pipeline_run_id, old.ma_tam, old.noi_dung_goc, old.so_dieu, old.dieu_khoan) then
    raise exception 'Không được sửa trích dẫn gốc / nguồn gốc của entity' using errcode = 'PT403';
  end if;
  if old.trang_thai_duyet <> 'cho_duyet' and (
       new.ten_entity, new.loai_entity, new.mo_ta, new.domain, new.primary_departments,
       new.secondary_departments, new.ngay_co_hieu_luc, new.dieu_kien_may_doc, new.curator_id,
       new.pham_vi, new.ma_dieu_kien, new.khong_hinh_thuc_hoa, new.van_ban_dan_chieu, new.ngay_het_hieu_luc,
       new.truong_ngoai_tu_dien, new.luong, new.nhom_tu_choi
     ) is distinct from (
       old.ten_entity, old.loai_entity, old.mo_ta, old.domain, old.primary_departments,
       old.secondary_departments, old.ngay_co_hieu_luc, old.dieu_kien_may_doc, old.curator_id,
       old.pham_vi, old.ma_dieu_kien, old.khong_hinh_thuc_hoa, old.van_ban_dan_chieu, old.ngay_het_hieu_luc,
       old.truong_ngoai_tu_dien, old.luong, old.nhom_tu_choi
     ) then
    raise exception 'Entity đã xử lý, không sửa nội dung' using errcode = 'PT409';
  end if;
  -- luồng: chỉ null → A/B hoặc A → B (mọi đường, kể cả hàm security definer)
  if new.luong is distinct from old.luong
     and not (old.luong is null and new.luong is not null) and not (old.luong = 'A' and new.luong = 'B') then
    raise exception 'Luồng chỉ đổi được A → B' using errcode = 'PT403';
  end if;
  return new;
end;
$$;

create table if not exists public.vai_duyet (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  vai      text not null check (vai in ('co_hoc', 'chuyen_mon')),
  gan_luc  timestamptz not null default now(),
  ghi_chu  text
);
comment on table public.vai_duyet is
  'Vai người duyệt (nhật ký #22). CHỦ REPO gán bằng SQL; AI không tự cấp quyền. Curator không có dòng = chuyen_mon.';
alter table public.vai_duyet enable row level security;
revoke all on table public.vai_duyet from anon, authenticated;
grant all on table public.vai_duyet to service_role;

create table if not exists public.phan_luong_ket_qua (
  entity_id   uuid primary key references public.entities (id) on delete cascade,
  luong       text not null check (luong in ('A', 'B')),
  quy_tac     text not null,
  phien_ban   text not null,
  created_at  timestamptz not null default now()
);
comment on table public.phan_luong_ket_qua is
  'Kết quả bộ lọc phân luồng lúc định tuyến (đo E4). Chỉ service_role đọc: màn duyệt KHÔNG được hiện luật đã khớp.';
alter table public.phan_luong_ket_qua enable row level security;
revoke all on table public.phan_luong_ket_qua from anon, authenticated;
grant all on table public.phan_luong_ket_qua to service_role;

create table if not exists public.vet_chuyen_luong (
  id         uuid primary key default gen_random_uuid(),
  entity_id  uuid not null references public.entities (id) on delete cascade,
  tu         text,
  den        text not null,
  nguoi_id   uuid,
  ly_do      text,
  luc        timestamptz not null default now()
);
create table if not exists public.thao_tac_bi_chan (
  id         uuid primary key default gen_random_uuid(),
  nguoi_id   uuid,
  vai        text,
  entity_id  uuid references public.entities (id) on delete cascade,
  thao_tac   text not null,
  luong      text,
  ly_do      text not null,
  luc        timestamptz not null default now()
);
comment on table public.thao_tac_bi_chan is 'E3 (KHUNG_TRUOC_SAU §10): thao tác sai luồng bị DB chặn. Chỉ đếm thao tác đi qua hàm.';
alter table public.vet_chuyen_luong enable row level security;
alter table public.thao_tac_bi_chan enable row level security;
drop policy if exists vet_chuyen_luong_select on public.vet_chuyen_luong;
create policy vet_chuyen_luong_select on public.vet_chuyen_luong for select to authenticated using ((select public.is_curator()));
drop policy if exists thao_tac_bi_chan_select on public.thao_tac_bi_chan;
create policy thao_tac_bi_chan_select on public.thao_tac_bi_chan for select to authenticated using ((select public.is_curator()));
revoke all on table public.vet_chuyen_luong, public.thao_tac_bi_chan from anon, authenticated;
grant select on table public.vet_chuyen_luong, public.thao_tac_bi_chan to authenticated;
grant all on table public.vet_chuyen_luong, public.thao_tac_bi_chan to service_role;

create or replace function public.vai_duyet_hien_tai()
returns text
language sql stable
security definer
set search_path = ''
as $$
  select coalesce((select vai from public.vai_duyet where user_id = auth.uid()), 'chuyen_mon')
$$;
revoke all on function public.vai_duyet_hien_tai() from public, anon;
grant execute on function public.vai_duyet_hien_tai() to authenticated, service_role;

create or replace function public.dat_luong_ban_dau(p_entity_id uuid, p_luong text, p_quy_tac text, p_phien_ban text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.entities set luong = p_luong where id = p_entity_id and luong is null and trang_thai_duyet = 'cho_duyet';
  if not found then
    raise exception 'Entity không tồn tại, đã có luồng hoặc đã xử lý' using errcode = 'PT409';
  end if;
  insert into public.phan_luong_ket_qua (entity_id, luong, quy_tac, phien_ban) values (p_entity_id, p_luong, p_quy_tac, p_phien_ban);
  insert into public.vet_chuyen_luong (entity_id, tu, den, nguoi_id, ly_do) values (p_entity_id, null, p_luong, auth.uid(), p_phien_ban);
end;
$$;
revoke all on function public.dat_luong_ban_dau(uuid, text, text, text) from public, anon, authenticated;
grant execute on function public.dat_luong_ban_dau(uuid, text, text, text) to service_role;

-- Trả true khi chuyển; false khi bị chặn (đã ghi thao_tac_bi_chan). Không raise khi chặn: raise hủy luôn dòng ghi vết.
create or replace function public.chuyen_luong(p_entity_id uuid, p_den text, p_ly_do text default null)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_e   public.entities;
  v_vai text;
begin
  if auth.uid() is null or not public.is_curator() then
    raise exception 'Chỉ curator được chuyển luồng' using errcode = 'PT403';
  end if;
  v_vai := public.vai_duyet_hien_tai();
  select * into v_e from public.entities where id = p_entity_id for update;
  if v_e.id is null then
    raise exception 'Không tìm thấy entity' using errcode = 'PT404';
  end if;
  if p_den is distinct from 'B' or v_e.luong is distinct from 'A' or v_e.trang_thai_duyet <> 'cho_duyet' then
    insert into public.thao_tac_bi_chan (nguoi_id, vai, entity_id, thao_tac, luong, ly_do)
    values (auth.uid(), v_vai, p_entity_id, 'chuyen_luong_' || coalesce(v_e.luong, 'null') || '_' || coalesce(p_den, 'null'), v_e.luong,
            case when p_den = 'A' then 'Không bao giờ chuyển sang luồng A' when v_e.trang_thai_duyet <> 'cho_duyet' then 'Entity đã xử lý'
                 else 'Chỉ chuyển được A → B' end);
    return false;
  end if;
  update public.entities set luong = 'B' where id = p_entity_id;
  insert into public.vet_chuyen_luong (entity_id, tu, den, nguoi_id, ly_do) values (p_entity_id, 'A', 'B', auth.uid(), p_ly_do);
  return true;
end;
$$;
revoke all on function public.chuyen_luong(uuid, text, text) from public, anon;
grant execute on function public.chuyen_luong(uuid, text, text) to authenticated;

-- ---------------------------------------------------------------- 6. approve_entity: luồng + nhóm từ chối

drop function if exists public.approve_entity(uuid, public.trang_thai_duyet, text);
create or replace function public.approve_entity(
  p_entity_id     uuid,
  p_quyet_dinh    public.trang_thai_duyet,
  p_ghi_chu       text default null,
  p_nhom_tu_choi  text default null
) returns public.entities  -- null = bị chặn vì sai luồng (đã ghi thao_tac_bi_chan)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_entity public.entities;
  v_ly_do  text;
  v_vai    text;
begin
  if auth.uid() is null then
    raise exception 'Cần curator đăng nhập để duyệt entity' using errcode = 'PT401';
  end if;
  if not public.is_curator() then
    raise exception 'Chỉ curator được duyệt entity' using errcode = 'PT403';
  end if;
  if p_quyet_dinh = 'cho_duyet' then
    raise exception 'Quyết định phải là da_duyet hoặc tu_choi' using errcode = 'PT400';
  end if;
  if p_quyet_dinh = 'tu_choi' and (p_nhom_tu_choi is null or p_nhom_tu_choi not in ('NN-CT', 'NN-NV', 'GQ', 'DV', 'TX')) then
    raise exception 'Chọn nhóm từ chối (NN-CT, NN-NV, GQ, DV, TX)' using errcode = 'PT400';
  end if;
  if p_quyet_dinh = 'da_duyet' and p_nhom_tu_choi is not null then
    raise exception 'Nhóm từ chối chỉ dùng khi từ chối' using errcode = 'PT400';
  end if;

  select * into v_entity from public.entities where id = p_entity_id for update;
  if v_entity.id is null then
    raise exception 'Không tìm thấy entity' using errcode = 'PT404';
  end if;
  if v_entity.trang_thai_duyet <> 'cho_duyet' then
    raise exception 'Entity không còn ở trạng thái cho_duyet' using errcode = 'PT409';
  end if;

  -- Luồng (nhật ký #22): tài khoản cơ học chỉ TỪ CHỐI mục ở luồng A. Sai luồng → ghi vết, trả null (không raise).
  v_vai := public.vai_duyet_hien_tai();
  if v_vai = 'co_hoc' and (v_entity.luong is distinct from 'A' or p_quyet_dinh <> 'tu_choi') then
    insert into public.thao_tac_bi_chan (nguoi_id, vai, entity_id, thao_tac, luong, ly_do)
    values (auth.uid(), v_vai, p_entity_id, 'approve_entity_' || p_quyet_dinh::text, v_entity.luong,
            case when v_entity.luong is distinct from 'A' then 'Tài khoản cơ học chỉ thao tác mục ở luồng A'
                 else 'Tài khoản cơ học không ghi vào thư viện (chỉ từ chối hoặc chuyển sang B)' end);
    return null;
  end if;

  if p_quyet_dinh = 'da_duyet' then
    v_ly_do := public.entity_du_dieu_kien_duyet(v_entity);
    if v_ly_do is not null then
      raise exception '%', v_ly_do using errcode = 'PT400';
    end if;
  end if;

  perform set_config('nexora.duyet_boi_nguoi', 'on', true);
  update public.entities
     set trang_thai_duyet = p_quyet_dinh,
         curator_id       = auth.uid(),
         ghi_chu_curator  = coalesce(p_ghi_chu, ghi_chu_curator),
         nhom_tu_choi     = p_nhom_tu_choi
   where id = p_entity_id
     and trang_thai_duyet = 'cho_duyet'
  returning * into v_entity;

  insert into public.approvals (entity_id, nguoi_duyet_id, quyet_dinh, ghi_chu, chi_tiet)
  values (v_entity.id, auth.uid(), p_quyet_dinh, p_ghi_chu,
          jsonb_build_object(
            'loai_entity', v_entity.loai_entity, 'pham_vi', v_entity.pham_vi, 'ma_dieu_kien', v_entity.ma_dieu_kien,
            'dieu_kien_may_doc', v_entity.dieu_kien_may_doc, 'khong_hinh_thuc_hoa', v_entity.khong_hinh_thuc_hoa,
            'van_ban_dan_chieu', v_entity.van_ban_dan_chieu,
            'ngay_co_hieu_luc', v_entity.ngay_co_hieu_luc, 'ngay_het_hieu_luc', v_entity.ngay_het_hieu_luc,
            'truong_ngoai_tu_dien', v_entity.truong_ngoai_tu_dien, 'luong', v_entity.luong, 'vai', v_vai,
            'nhom_tu_choi', v_entity.nhom_tu_choi));

  perform public.duyet_canh_theo_entity(v_entity.id, p_quyet_dinh, p_ghi_chu);
  perform set_config('nexora.duyet_boi_nguoi', 'off', true);

  perform public.cap_nhat_trang_thai_chunk(v_entity.chunk_id);
  return v_entity;
end;
$$;
revoke all on function public.approve_entity(uuid, public.trang_thai_duyet, text, text) from public, anon;
grant execute on function public.approve_entity(uuid, public.trang_thai_duyet, text, text) to authenticated, service_role;

commit;
