# Kết quả bước 4 — hồ sơ doanh nghiệp thật "Doanh nghiệp A" (13/12)

Dự kiến ghi trước khi nhập: `du-kien-doanh-nghiep-a.json`, commit `758f805` (13/12, trước khi tạo hồ sơ). Chỉ đọc MIS. Không file nào ghi tên, mã số thuế,
email hay người liên hệ.

## 1. gd1 — từ nhật ký lượt đối chiếu lúc onboarding (chủ repo chốt 13/12, tối)

Chủ repo nhập Doanh nghiệp A (`334b5614-ed07-4aa4-84b9-804e2b26ef57`) và trả lời doanh thu liền nhau, **không chụp bảng `diagnostics` giữa hai bước**.
Chủ repo chốt dùng lượt `44b7617a` làm số gd1. **Nguồn: nhật ký lượt đối chiếu của hệ lúc onboarding, trước khi trả lời doanh thu** (`pipeline_runs.output.ket_qua`
của lượt đó, hồ sơ lúc đó `loai_hinh_kinh_doanh = doanh_nghiep`), không phải bản chụp `diagnostics`; không tính lại, không dựng lại.

- `ket-qua-doanh-nghiep-a-gd1.json` (`--chup … --den-luot 44b7617a`): **lệch 0/31** so với dự kiến gd1.
- Tổng: **9 áp dụng · 22 cần bổ sung** (14 `thu_vien_chua_du`, 6 `can_chuyen_mon`, 2 `ho_so_thieu` — hai mức thuế 15%, 17% thiếu `khoang_doanh_thu_ky_truoc`), đúng dự kiến.
- Giới hạn: đây là kết luận hệ **ghi vào nhật ký**, cùng lượt đã ghi `diagnostics`; nhật ký khóa sau `hoan_tat` (`khoa_pipeline_run`). Phòng nhận không có trong nhật ký.

gd1 bù trên hồ sơ dự phòng số 1 (mục 4): **không bắt buộc** nữa, chỉ làm nếu còn thời gian.

| Giờ VN 13/12 | Lượt | Trạng thái |
|---|---|---|
| 22:26:53 | `filter_domain` onboarding `44b7617a`, 31 mục | hoan_tat |
| 22:27:15 / 22:27:22 / 22:27:28 | `generate_diagnostic` ×3 (6 + 3 + 0 dòng) | hoan_tat |
| 22:28:18 | `filter_domain` sau khi trả lời doanh thu `e5b6c5b2`, 2 mục (15%, 17%) | hoan_tat |

## 2. gd2 — so với dự kiến

`ket-qua-doanh-nghiep-a-gd2.json` (thuoc_tinh: `loai_hinh_kinh_doanh = doanh_nghiep`, `khoang_doanh_thu_ky_truoc = tren_3_den_50_ty`):

- **Lệch 0/31.** Không mục nào có kết luận mà dự kiến không có.
- Tổng: **9 áp dụng · 21 cần bổ sung · 1 không áp dụng** (15%), đúng dự kiến gd2.
- Thư viện so với lúc tính dự kiến: chỉ `van_ban` đổi (bật 108 / 113 lúc 14:42); chunk, entity, cạnh, bộ mã, từ điển **không đổi**.
- **Phòng nhận:** 8 mục Điều 8 (108) → **Ban Giám đốc** (`primary_departments` rỗng → quy tắc 5 giao Ban Giám đốc); Đ10 k1 "Đăng ký thuế lần đầu" → **Kế toán**.
- Như đã báo trước khi nhập: cả 9 mục "áp dụng" thuộc Q17 (Điều 8, lệnh cấm) hoặc Q18 (Đăng ký thuế lần đầu, doanh nghiệp đã hoạt động từ 2018).

## 3. Kiểm soát bù Q22 và lượt generate trên preview

- `--doi-chieu` (`doi-chieu-doanh-nghiep-a-gd2.json`): **31/31 dòng khớp** cả kết luận lẫn vết.
- **Groq trên preview chạy:** 3 lượt `generate_diagnostic` `hoan_tat`, **9/9** dòng "áp dụng" có nội dung việc. Hai lượt lỗi "Groq API key is missing" nằm trên hai hồ sơ
  tập của Ngọc (21:04 hồ sơ tập 1 `e6ef2395`, 22:21 hồ sơ tập 2 `cd7fc829`); chủ repo xác nhận hồ sơ tập 2 chạy trên máy local. `pipeline_runs` không ghi máy gọi, nên với lượt 21:04 đây là suy
  luận từ đối chứng (preview chạy được), không phải vết.

## 4. gd1 bù trên hồ sơ dự phòng số 1

**Không bắt buộc** (gd1 đã có ở mục 1). Nếu làm: nhãn `du-phong-1-gd1`, **chụp trên hồ sơ dự phòng nhập giống hệt**, không phải hồ sơ A.

## 5. gd3 sau phiên mở rộng 113 Đ5 k1 (14/12) — trên hồ sơ bản 2

Hồ sơ tham chiếu đổi sang bản 2 `0c883f8b` (`HO_SO_DOANH_NGHIEP_A.md` §6; hồ sơ `334b5614` bị nhập nhầm kỳ tính thuế ở bước 6).
- `ket-qua-doanh-nghiep-a-ban2-gd3.json`: **lệch 0/31** so với dự kiến `gd3b_sau_tra_loi_nam_duong_lich` (`4a19e0b`, commit trước phiên). **9 AD · 20 CBS · 2 KAD.**
- `doi-chieu-doanh-nghiep-a-ban2-gd3.json`: 0/31 lệch kết luận và vết. 30 dòng `diagnostics` (Đ5 k1 KAD từ onboarding, không tạo dòng).
- Q25: hệ dùng **2/9** trường từ điển (thêm `ky_tinh_thue_tndn` cho 113 Đ5 k1).
