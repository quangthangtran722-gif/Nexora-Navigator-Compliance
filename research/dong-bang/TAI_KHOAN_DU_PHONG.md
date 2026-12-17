# Ba tài khoản demo dự phòng cho buổi thuyết trình (trợ lý soạn 13/12)

Mục đích: bấm nhầm khi trình bày (vd chọn sai khoảng doanh thu, câu phần 2 không sửa được trên giao diện, DANH_SACH_PHAT_HIEN Q24; hoặc lỡ
xác nhận / từ chối một mục) thì **đổi sang tài khoản kế tiếp**, không sửa tay DB, không xóa hồ sơ (KE_HOACH_9-14_12 §5).

File này **không** ghi email, mật khẩu, tên người liên hệ hay tên thật của doanh nghiệp. Bảng id ở cuối chỉ ghi `customer_id` (mã máy sinh).

## 1. Hồ sơ dự phòng ở trạng thái nào

**Đề xuất: cả ba dừng ở gd1** (đã onboarding, **chưa** trả lời doanh thu), giống hệt Doanh nghiệp A lúc chụp `doanh-nghiep-a-gd1`. Lý do: bước dễ
bấm nhầm nhất và không sửa lại được là câu doanh thu ở khối "Cần bổ sung"; ở gd1 người trình bày vẫn diễn lại được bước đó.

Nếu kịch bản demo **diễn cả bước onboarding** trước mặt hội đồng thì để một tài khoản **chưa onboarding** (chỉ tạo tài khoản), hai tài khoản gd1.
Chủ repo chọn theo kịch bản; ghi lựa chọn vào bảng mục 5.

## 2. Tạo tài khoản (Supabase Dashboard, project **nexora-mis**, không phải prod)

1. Authentication → Users → **Add user** → **Create new user**.
2. Email: hộp thư **chủ repo quản lý**, mỗi tài khoản một địa chỉ. Hộp thư hỗ trợ dấu `+` thì dùng `<hộp thư>+du-phong-1@…`, `+du-phong-2`, `+du-phong-3`
   (cùng hộp thư nhận, không cần tạo hộp mới). **Không** dùng email của người liên hệ phía doanh nghiệp.
3. Đặt mật khẩu, tick **Auto Confirm User**. **Không** sửa `app_metadata` (không tự gán `customer_id`, `nexora_role`).
4. Kiểm tài khoản còn trống (SQL Editor, chỉ đọc):

   ```sql
   select email, email_confirmed_at is not null as da_xac_nhan, raw_app_meta_data
     from auth.users where email like '%+du-phong-%' order by created_at;
   ```

   Đúng: `da_xac_nhan = true`, `raw_app_meta_data` **không có** `customer_id` và `nexora_role`.

## 3. Onboarding mỗi tài khoản (trên preview `git-mis-rebuild`)

Nhập **giống hệt** Doanh nghiệp A (`HO_SO_DOANH_NGHIEP_A.md` §1), để kết luận ba tài khoản trùng nhau:

> **14/12:** hồ sơ tham chiếu là **bản 2** `0c883f8b` (`HO_SO_DOANH_NGHIEP_A.md` §6). Form phần 1 giờ có thêm câu "Kỳ tính thuế thu nhập doanh nghiệp" → chọn
> **Năm dương lịch**. Dừng ở màn kết quả thì phải ra như `ket-qua-doanh-nghiep-a-ban2-gd1.json`: 9 AD · 21 CBS · 1 KAD (so tay, script chưa có dự kiến cho giai đoạn này).

| Ô trên form | Nhập |
|---|---|
| Tên | Doanh nghiệp A |
| Mã số thuế | để trống |
| Quy mô | để trống |
| Lĩnh vực | Thuế, Kế toán |
| Loại hình | Doanh nghiệp |
| Phòng ban | Kế toán (mã Kế toán), Ban Giám đốc (mã Ban Giám đốc); email để trống |

Sau khi gửi: **dừng ở màn kết quả**. Không trả lời doanh thu, không bấm xác nhận / không liên quan ở màn Xác nhận nghĩa vụ, không mở màn chuyên viên.

Lưu ý khi đổi tài khoản giữa buổi: **kết luận S9 trùng nhau** (cùng thư viện, cùng hồ sơ, không dùng LLM), nhưng **nội dung việc cần làm do LLM soạn**
(`generate_diagnostic`) có thể khác chữ giữa các tài khoản. Không nói "nội dung giống hệt" khi chuyển.

## 4. Trợ lý kiểm sau mỗi tài khoản, và trước buổi demo

Sau onboarding từng tài khoản (chủ repo báo, trợ lý chạy, chỉ đọc):

```
node scripts/research/dong-bang.mjs --liet-ke                                   # lấy customer_id mới (theo giờ tạo)
node scripts/research/dong-bang.mjs --chup <id> --nhan du-phong-1-gd1           # so với dự kiến gd1, như Doanh nghiệp A
node scripts/research/dong-bang.mjs --doi-chieu <id>                            # kiểm soát bù Q22: kết luận đang lưu = tính lại, vết đủ
```

Trợ lý kiểm thêm lượt `generate_diagnostic` của tài khoản đó (`hoan_tat` hay `loi`).

Trước buổi tập và trước demo, với **Doanh nghiệp A bản 2 (`0c883f8b`) và cả ba dự phòng**:

```
node scripts/research/dong-bang.mjs --kiem --khach <id>                         # dấu vân tay thư viện + đối chiếu hồ sơ; lệch → mã thoát 1
```

## 5. Có ảnh hưởng dấu vân tay đóng băng không — **không**

- **Cấu tạo:** dấu vân tay (`dong-bang.mjs` hàm `vanTay`) băm 6 phần: `van_ban`, `van_ban_chunks`, `entities`, `entity_relationships`, `bo_ma_dieu_kien`,
  `thuoc_tinh_ho_so`. Không phần nào thuộc về khách hàng. Onboarding và đối chiếu chỉ ghi `customers`, `departments`, `diagnostics`, `pipeline_runs`,
  `notifications` (+ `approvals` nếu xác nhận mục) — không bảng nào được băm.
- **Quyền:** tài khoản khách hàng không ghi được bảng thư viện (RLS 002: chèn / sửa `entities`, `van_ban`, `van_ban_chunks` chỉ chuyên viên; cạnh, bộ mã, từ
  điển cũng vậy). Tạo hồ sơ dự phòng không đi qua đường nào ghi thư viện.
- **Đo thật 13/12:** dấu vân tay lúc tính dự kiến (07:33 UTC, trước mọi hồ sơ mới) so với sau khi hồ sơ tập của Ngọc onboarding, trả lời bổ sung, đối chiếu lại
  (31 dòng `diagnostics`, 6 lượt chạy, 23 thông báo, 1 phòng ban): **5/6 phần giữ nguyên**; chỉ `van_ban` đổi, do chủ repo bật 108 / 113 lúc 14:42 giờ VN.
- **Điều kiện để câu "không ảnh hưởng" còn đúng:** dùng **tài khoản khách hàng** để onboarding (không dùng tài khoản chuyên viên), không bấm "Cập nhật khách
  hàng" hay duyệt gì ở màn chuyên viên, không bật / tắt văn bản. `--kiem` bắt mọi thay đổi thư viện kể cả khi điều kiện bị vi phạm.

| Tài khoản | Trạng thái chuẩn bị (gd1 / chưa onboarding) | customer_id | Chụp | `--doi-chieu` |
|---|---|---|---|---|
| du-phong-1 | | | | |
| du-phong-2 | | | | |
| du-phong-3 | | | | |
| tài khoản chụp ảnh report (15/12) | gd2: đã onboarding như bản 2, đã trả lời doanh thu "trên 3 đến 50 tỷ" | `913b91e2-3318-40ca-b9df-7b52112e479b` (tạo 15/12/2026 17:45 giờ VN) | Không chụp file; so trong bộ nhớ ngày 17/12 với `ket-qua-doanh-nghiep-a-ban2-gd3.json`: 9 AD · 20 CBS (14 `thu_vien_chua_du` / 6 `can_chuyen_mon`) · 2 KAD, lệch 0/31 | 17/12: kết luận lệch 0, vết lệch 0/31 |
