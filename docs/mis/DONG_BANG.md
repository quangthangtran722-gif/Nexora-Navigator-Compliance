# Đóng băng bản demo / report (15/12/2026)

Hồ sơ tham chiếu: Doanh nghiệp A bản 2 `0c883f8b-a228-48a7-bba8-87a4e9249964` (`research/dong-bang/HO_SO_DOANH_NGHIEP_A.md` §6). Gd3 lệch 0/31, 9 · 20 · 2.
Thư viện và hồ sơ phải khóa: `docs/mis/KE_HOACH_9-14_12.md` §5. Lệnh kiểm: `scripts/research/dong-bang.mjs`.

## Tag

| | |
|---|---|
| Tag | `dong-bang-15-12` (annotated), đặt 15/12/2026 ~11:11 giờ VN |
| Commit | `4cab741` (code app cuối cùng: `0a9c4f0`, bỏ ô "N câu trả lời") |
| Dấu vân tay | `research/dong-bang/van-tay.json`, ghi 15/12/2026 04:10:39 UTC (11:10 giờ VN). 108 + 113 `active`; 2 văn bản, 19 chunk, 129 entity (64 đã duyệt, 12 chờ, 53 từ chối), 88 cạnh (45 / 11 / 32), 8 mã, 32 trường từ điển |
| Kiểm lần 1 (trước tag) | `--kiem --khach 0c883f8b-…`: dấu vân tay khớp 6/6; hồ sơ bản 2 lệch 0 kết luận, 0 vết / 31 (30 dòng) |

## Luật sau đóng băng (chủ repo, 15/12; hiệu lực đến hết 22/12)

Vẫn ghi dấu vân tay và đặt tag. Sau tag, `mis/rebuild` **chỉ** nhận hai loại thay đổi:

1. **Landing** (trang `/` và component landing), qua PR của Ngọc.
2. **Tài liệu** trong `docs/` và `research/`, không đụng code app.

**Không đổi:** các màn app, phần app của `lib/copy.ts`, migration, thư viện trên MIS (không duyệt / từ chối, không bật / tắt văn bản, không sửa bộ mã, từ điển).

**Sau mỗi lần push hoặc merge vào `mis/rebuild`:** chờ Vercel build xong → `node scripts/research/dong-bang.mjs --kiem --khach 0c883f8b-a228-48a7-bba8-87a4e9249964`
→ báo chủ repo số lệch (dấu vân tay + đối chiếu hồ sơ). Lệch khác 0 thì dừng, không push tiếp.

Sửa sau đóng băng (S1–S4, Q26, Q27, Q28): sau 22/12 (`docs/mis/KE_HOACH_9-14_12.md` mục "Sửa sau đóng băng").
