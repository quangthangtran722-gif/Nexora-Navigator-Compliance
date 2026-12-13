-- 013_quyen_cap_nhat_ly_do.sql — cấp quyền UPDATE hai cột 009 thêm vào diagnostics cho vai authenticated.
-- Áp sau 012, trên project MIS. KHÔNG áp lên prod. Idempotent (GRANT lặp lại không đổi gì).
--
-- Lỗi: 002_ner_graph.sql:1177–1179 thu quyền UPDATE cả bảng rồi cấp lại THEO CỘT (trang_thai_ap_dung, thuoc_tinh_thieu,
-- noi_dung_diagnostic, department_id, filter_run_id, generate_run_id). 009 thêm `ly_do` và `ngay_danh_gia` nhưng không cấp
-- quyền UPDATE. `/api/pipeline/filter` và `/api/pipeline/rescan` chạy S9 bằng JWT người gọi (lib/api/http.ts getCaller,
-- không dùng service role), và `filterDomain.syncDiagnostics` / `datKhongApDung` UPDATE cả hai cột → 42501
-- (permission denied for table diagnostics), API trả 403. Lần quét đầu chỉ INSERT (INSERT cấp cả bảng) nên chạy được; hỏng
-- từ lần đối chiếu lại: trả lời "Cần bổ sung", "Quét lại", gửi lại hồ sơ.
-- Phát hiện: Claude Code của Ngọc (13/12); trợ lý xác minh trên MIS (information_schema.column_privileges) và cụm local.
--
-- Chỉ thêm hai cột vào danh sách. KHÔNG đổi RLS, KHÔNG đổi trigger (chủ repo chốt 13/12).
-- Không có dữ liệu cũ cần xử lý.
--
-- Ghi nhận, KHÔNG sửa trước 23/12 (DANH_SACH_PHAT_HIEN Q22): vì S9 ghi bằng JWT, khách hàng gọi thẳng PostgREST cũng UPDATE
-- được trang_thai_ap_dung (đã có từ 002) và từ nay ly_do / ngay_danh_gia của dòng cho_duyet của chính mình. Sau migration
-- này: trigger khoa_diagnostic không liệt kê ly_do / ngay_danh_gia nên hai cột này vẫn đổi được trên dòng đã duyệt / từ chối,
-- trong giới hạn CHECK diagnostics_ly_do_khi_chua_du; filterDomain chỉ ghi dòng cho_duyet nên đường đi chuẩn không đụng tới.

grant update (ly_do, ngay_danh_gia) on public.diagnostics to authenticated;
