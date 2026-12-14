# Mô tả hệ thống đã chốt

**HTTT hỗ trợ SME xác định nghĩa vụ tuân thủ — [TÊN SẢN PHẨM]**

Phiên bản 1.1 · 09/11/2026 (bản 1: 08/11/2026) · Bản nội bộ nhóm đồ án MIS
Đối tượng đọc: thành viên nhóm, giảng viên. Dùng làm nguồn cho Chương VIII, IX, XIII của báo cáo và clip trình bày ngày 09/11.

**Bản chuẩn duy nhất: `docs/mis/HE_THONG_DA_CHOT.md` trong repo (nhánh `mis/rebuild`).** Bản ở thư mục ngoài repo là bản 1, không cập nhật nữa. Thay đổi so với bản 1: xem "Nhật ký thay đổi thiết kế" cuối tài liệu.

---

## Mục lục

0. Cách đọc tài liệu
1. Bài toán, đầu vào, đầu ra, ranh giới
2. Phạm vi đã chốt
3. Sơ đồ khối kiến trúc
4. Lưu đồ tổng thể S1–S10
5. Input – Process – Output từng giai đoạn
6. Sơ đồ làn: ai làm bước nào
7. Sơ đồ luồng dữ liệu (DFD)
8. Quy tắc quyết định của S9
9. Bộ mã điều kiện C0–C7 và hồ sơ T0–T3
10. Ví dụ đối chiếu ba doanh nghiệp
11. Ba điểm chạy lại
12. Mô hình dữ liệu
13. Trạng thái MVP ngày 08/11
14. Việc cần làm đến code freeze 19/11
15. Thứ tự trình bày cho clip

Phụ lục A. Đối chiếu với sườn báo cáo · Phụ lục B. Thuật ngữ · Phụ lục C. Nguồn · Nhật ký thay đổi thiết kế

---

## 0. Cách đọc tài liệu

- §1–§12 mô tả **thiết kế đã chốt**. §13–§14 mô tả **trạng thái thật của MVP** và việc còn phải làm. Kế hoạch thi công chi tiết: `docs/mis/PLAN.md`.
- Nhãn trạng thái MVP: ✅ đã chạy · 🟡 có một phần · ❌ chưa có. Căn cứ: `UNDERSTANDING.md` (repo `main@9c62ff2`; truy vấn chỉ đọc trên Supabase production ngày 08/11/2026; `npm test` 43/43 pass) và `research/baseline/SUMMARY.md` (chụp lại ngày 09/11/2026).
- Màu trong sơ đồ §4: nền xanh lá = đã chạy; nền vàng = có một phần; khung nét đứt = chưa có.
- Đánh số S1–S10 trùng với `nexora-pipeline-cai-tien.html` và mục VIII.3 của sườn báo cáo. Sơ đồ tiếng Anh vẽ trong chat ngày 06/11 đánh số khác; không dùng sơ đồ đó.
- `CLAUDE.md`, `supabase/schema.sql`, `seed.sql`, `seed_customers.sql`, `docs/api-contract.md` trong repo mô tả mô hình dữ liệu cũ (cards / tasks), đã bị xóa từ migration `002_ner_graph.sql`. Khi viết báo cáo, dùng tài liệu này và `UNDERSTANDING.md`.
- Ví dụ điều luật ghi số điều, khoản. Ví dụ đánh dấu **†** được trích từ văn bản gốc chưa hợp nhất; phải đối chiếu bản hợp nhất trước khi đưa vào thư viện hoặc báo cáo (xem §2.3).

---

## 1. Bài toán, đầu vào, đầu ra, ranh giới

**Bài toán.** Doanh nghiệp không có bộ phận pháp chế cần biết: trong các quy định đang có hiệu lực, quy định nào áp dụng cho chính doanh nghiệp mình, hạn khi nào, phòng ban nào thực hiện, căn cứ ở điều khoản nào. Hệ thống trả lời câu hỏi đó cho từng doanh nghiệp từ hồ sơ dữ kiện khách quan, và ghi rõ chỗ nào chưa trả lời được và vì sao.

**Đầu vào**
1. Văn bản quy phạm pháp luật (bản hợp nhất).
2. Hồ sơ dữ kiện khách quan của một doanh nghiệp (T0–T3, §9.2).
3. Cấu hình phòng ban và người đầu mối của doanh nghiệp.

**Đầu ra**
Với mỗi cặp *doanh nghiệp × quy định trong thư viện*: một trong ba kết luận — **áp dụng**, **không áp dụng**, **cần bổ sung thông tin** — kèm điều khoản căn cứ, các trường hồ sơ và giá trị đã dùng, lý do (nếu cần bổ sung), phòng ban nhận việc, thời hạn (nếu văn bản quy định).

**Hệ thống làm**
1. Xác định quy định nào có điều kiện áp dụng thỏa với hồ sơ doanh nghiệp.
2. Chỉ ra điều kiện nào chưa xác định được và lý do.
3. Chuyển nghĩa vụ áp dụng tới phòng ban do doanh nghiệp tự cấu hình.
4. Lưu căn cứ của mọi kết luận; không sửa kết luận cũ.

**Hệ thống không làm**
1. Không tính số thuế phải nộp.
2. Không hướng dẫn cách thực hiện nghĩa vụ; không đề xuất phương án tối ưu thuế.
3. Không nộp hồ sơ thay doanh nghiệp.
4. Không tự xác định dữ kiện cần phán đoán pháp lý (ví dụ: doanh nghiệp có "quan hệ liên kết" hay không; ai là "chủ sở hữu hưởng lợi"). Những dữ kiện này không được hỏi trong hồ sơ. Quy định phụ thuộc vào chúng nhận kết luận "cần bổ sung thông tin", lý do "cần phán đoán chuyên môn".
5. Không tự phát hiện văn bản mới ban hành; chuyên viên nạp thủ công.

---

## 2. Phạm vi đã chốt

### 2.1 Văn bản

| Văn bản | Vai trò trong hệ | Trạng thái nạp |
|---|---|---|
| Luật Doanh nghiệp 59/2020/QH14, sửa đổi bởi 03/2022/QH15 và 76/2025/QH15 | Điều kiện theo loại hình doanh nghiệp; nghĩa vụ đăng ký, thông báo thay đổi có thời hạn | ❌ Chưa nạp |
| Luật Thuế TNDN 67/2025/QH15 và các luật sửa đổi (trong đó có 09/2026/QH16) | Quy định thuế có ngưỡng doanh thu, điều kiện loại trừ, điều kiện ưu đãi | ❌ Chưa nạp |
| Luật Quản lý thuế 108/2025/QH15 (hiệu lực 01/7/2026, thay Luật Quản lý thuế 38/2019/QH14) | Thủ tục khai, nộp, thời hạn. **Nạp toàn văn** (§2.2) | 🟡 9 chunk (Điều 2, 3, 8, 10, 11, 27, 48, 52, 53); 18 nghĩa vụ đã duyệt; 0 điều kiện máy đọc. Đề xuất cũ của 9 điều này được nạp lại ở `cho_duyet` để duyệt lại; các điều còn lại trích xuất mới |
| Nghị định 252/2026/NĐ-CP, Thông tư 90/2026/TT-BTC (hướng dẫn Luật 108) | Luật 108 giao nhiều nội dung cho hai văn bản này | **Không nạp trong MVP** (chốt 09/11). Nghĩa vụ của Luật 108 dẫn chiếu sang đó mang mã C5 → "cần bổ sung", lý do `thu_vien_chua_du` (§14.3) |
| Thông tư 77/2025/TT-BTC | Rút khỏi thư viện đang chạy. Giữ làm dữ liệu "trước can thiệp" (đã chứng minh hệ loại đúng nghĩa vụ chứng khoán khỏi doanh nghiệp không kinh doanh chứng khoán). Không nạp sang CSDL mới | ✅ Đã nạp, 7 nghĩa vụ |

### 2.2 Tập quy định chọn để nạp

**Luật Quản lý thuế 108/2025/QH15: nạp toàn văn** (mọi điều qua S1–S3). Lý do: thủ tục khai, nộp có nhiều dẫn chiếu nội bộ giữa các điều; nạp rời từng điều làm S4 không nối được. Trích xuất (S5) và duyệt theo **thứ tự ưu tiên cố định** ở `docs/mis/UU_TIEN_LUAT_108.md`, xếp theo tiêu chí dưới đây, lập và commit trước khi trích xuất; không đổi theo độ dễ duyệt. Điều chưa duyệt đến hết 14/11 nằm ngoài thư viện đo; báo cáo ghi số điều đã nạp / đã trích xuất / đã duyệt.

**Luật Doanh nghiệp và Luật Thuế TNDN: không nạp toàn văn.** Chọn 25–40 quy định từ hai luật này, mỗi quy định thỏa ít nhất một tiêu chí:
1. Có điều kiện theo loại hình, ngưỡng hoặc sự kiện, làm kết luận khác nhau giữa các doanh nghiệp.
2. Có liên kết với quy định ở văn bản khác: dẫn chiếu, loại trừ, thay thế.
3. Giao cho phòng ban khác với các quy định còn lại.

Quy định áp dụng cho mọi doanh nghiệp (C0) chỉ giữ vài mục làm đối chứng.

### 2.3 Văn bản nạp phải là bản hợp nhất

Hai file nhóm định nạp đều là **bản gốc**:

- **Luật Doanh nghiệp**: file là bản 59/2020/QH14 gốc. Luật 76/2025/QH15 (hiệu lực 01/7/2025) đã bổ sung khoản 5a Điều 8 và điểm h khoản 1 Điều 11 (thông tin chủ sở hữu hưởng lợi), bãi bỏ khoản 3, khoản 4 Điều 26, sửa khoản 1 Điều 31. File gốc vẫn còn khoản 3, 4 Điều 26 và không có nghĩa vụ về chủ sở hữu hưởng lợi. Chương V.3 của báo cáo lại dùng số liệu "42.911 doanh nghiệp chưa kê khai chủ sở hữu hưởng lợi".
- **Luật Thuế TNDN**: file là bản 67/2025/QH15 gốc. Luật này đã được sửa đổi bởi nhiều luật; Luật 09/2026/QH16 (thông qua 24/4/2026) bổ sung khoản 14a Điều 4: miễn thuế TNDN với doanh nghiệp có tổng doanh thu năm từ mức Chính phủ quy định trở xuống; quy định về ngưỡng doanh thu có hiệu lực từ 01/01/2026.

Nếu nạp bản gốc: thư viện chứa khoản đã bị bãi bỏ và thiếu quy định mới; S9 kết luận đúng theo thư viện nhưng sai theo luật đang có hiệu lực. Việc này thuộc S2. Trong MVP, S2 làm thủ công: dùng văn bản hợp nhất (ưu tiên bản hợp nhất chính thức), ghi lại khoản nào bị sửa, bởi văn bản nào, từ ngày nào.

### 2.4 Mốc thời gian (theo sườn báo cáo)

Nháp chữ 18/11 · **code freeze 19/11** · chạy Turnitin 20/11 · **nộp LMS 21/11**. Mốc "cuối tháng" dùng trong kế hoạch trước được thay bằng các mốc này.

---

## 3. Sơ đồ khối kiến trúc

```mermaid
flowchart TB
  subgraph NGUOI["1. Người dùng"]
    direction TB
    U1["Chuyên viên pháp lý"]
    U2["Người khai hồ sơ<br/>doanh nghiệp"]
    U3["Người đầu mối<br/>doanh nghiệp"]
    U4["Phòng ban<br/>doanh nghiệp"]
  end
  subgraph WEB["2. Ứng dụng web Next.js trên Vercel"]
    direction TB
    W1["Màn chuyên viên<br/>nhap-van-ban, duyet-ban-nhap,<br/>kho-entity, quet-lai"]
    W2["Màn doanh nghiệp<br/>onboarding, tong-quan,<br/>duyet-diagnostic, hop-thu"]
    W3["API<br/>pipeline/extract, pipeline/filter,<br/>pipeline/rescan, pipeline/generate,<br/>onboard"]
  end
  subgraph XL["3. Xử lý: lib/pipeline"]
    direction TB
    X1["extractEntities.ts<br/>gọi LLM đề xuất trích xuất"]
    X2["grounding.ts<br/>kiểm trích dẫn nguyên văn"]
    X3["ruleEngine.ts + filterDomain.ts<br/>quyết định khả áp dụng"]
    X4["generateDiagnostic.ts<br/>gọi LLM soạn nội dung việc"]
  end
  subgraph DB["4. Supabase: PostgreSQL + Auth + RLS"]
    direction TB
    D1[("Thư viện<br/>van_ban, van_ban_chunks,<br/>entities, entity_relationships")]
    D2[("Hồ sơ<br/>customers, departments,<br/>thuoc_tinh_ho_so")]
    D3[("Kết quả<br/>diagnostics, notifications")]
    D4[("Nhật ký<br/>pipeline_runs, approvals")]
  end
  subgraph EXT["5. Dịch vụ ngoài"]
    LLM["Groq API<br/>openai/gpt-oss-120b"]
  end
  NGUOI --> WEB
  WEB --> XL
  XL --> DB
  XL --> EXT
  classDef ai fill:#fdeaea,stroke:#b03a2e,color:#2b0b07
  classDef det fill:#e8f0fb,stroke:#2f5d9e,color:#0c1f3a
  classDef store fill:#f2f2f2,stroke:#666666,color:#111111
  class X1,X4,LLM ai
  class X2,X3 det
  class D1,D2,D3,D4 store
```

Màu: đỏ nhạt = thành phần gọi LLM; xanh nhạt = code tất định; xám = nhóm bảng dữ liệu. Mũi tên giữa các khối: khối trên gọi khối dưới. Thành phần nào đọc, ghi bảng nào xem DFD ở §7.

| Thành phần | Công nghệ | Việc làm | Gọi LLM |
|---|---|---|---|
| Ứng dụng web | Next.js 16 App Router, React 19, Tailwind 4, shadcn/ui; triển khai trên Vercel | Giao diện chuyên viên và doanh nghiệp; API | Không |
| Cơ sở dữ liệu | Supabase: PostgreSQL, Auth, Row-Level Security | Lưu toàn bộ dữ liệu. Ép ràng buộc duyệt bằng trigger, RLS, phân quyền theo cột | Không |
| Trích xuất | `extractEntities.ts`, schema Zod, prompt `extract-v4`, temperature 0 | Đề xuất entity và cạnh từ một chunk văn bản | Có |
| Kiểm trích dẫn | `grounding.ts` | Loại đề xuất có trích dẫn không tìm thấy nguyên văn trong đúng điều, trích dẫn dưới 12 ký tự, số điều ngoài chunk, cạnh sai chiều | Không |
| Quyết định | `ruleEngine.ts`, `filterDomain.ts` | Giai đoạn S9 | Không. CSDL ép `pipeline_runs.model IS NULL` với lượt chạy `filter_domain` |
| Soạn nội dung việc | `generateDiagnostic.ts` | Viết nội dung việc cần làm **sau khi** đã có kết luận; người đầu mối duyệt trước khi giao | Có |
| Lịch chạy | Vercel cron `/api/keep-alive` lúc 01:00 | Giữ Supabase không tạm dừng | Không |

---

## 4. Lưu đồ tổng thể S1–S10

```mermaid
flowchart TD
  subgraph A["A. Tiền xử lý văn bản"]
    S1["S1 Thu nhận, chuẩn hóa"]
    S2["S2 Hợp nhất sửa đổi,<br/>xác định hiệu lực"]
    S3["S3 Parse cấu trúc<br/>Chương / Điều / Khoản / Điểm"]
    S4["S4 Giải dẫn chiếu<br/>nội bộ và ngoại bộ"]
    S1 --> S2 --> S3 --> S4
  end
  subgraph B["B. Trích xuất: LLM chỉ đề xuất"]
    S5["S5 Trích khung deontic<br/>chủ thể, toán tử, hành vi, điều kiện,<br/>ngoại lệ, thời hạn, căn cứ"]
    S6["S6 Gán mã điều kiện C0–C7"]
    S5 --> S6
  end
  subgraph C["C. Kiểm và duyệt: mọi mục qua người duyệt"]
    S7{"S7 Kiểm trích dẫn nguyên văn,<br/>schema, ràng buộc vai"}
    REJ["Danh sách bị loại,<br/>lưu kèm lý do"]
    RT{"Định tuyến<br/>theo mã điều kiện"}
    H0["C0: xác nhận<br/>phạm vi chung"]
    H1["C1–C3: viết<br/>điều kiện máy đọc"]
    H2["C4–C7: gắn cờ không<br/>hình thức hóa, ghi văn bản<br/>được dẫn chiếu"]
    S7 -- "không đạt" --> REJ
    S7 -- "đạt" --> RT
    RT --> H0
    RT --> H1
    RT --> H2
  end
  subgraph D["D. Thư viện đã duyệt"]
    S8[("S8 Thư viện nghĩa vụ<br/>PostgreSQL")]
  end
  subgraph E["E. Đối chiếu từng doanh nghiệp: không dùng LLM"]
    PRF[/"Hồ sơ doanh nghiệp T0–T3"/]
    S9{"S9 Phân giải<br/>khả áp dụng"}
    O1["Áp dụng"]
    O2["Không áp dụng"]
    O3["Cần bổ sung thông tin<br/>kèm lý do"]
    S10["S10 Giải trình và nhật ký"]
    PRF --> S9
    S9 --> O1
    S9 --> O2
    S9 --> O3
    O1 --> S10
    O2 --> S10
    O3 --> S10
  end
  S4 --> S5
  S6 --> S7
  H0 --> S8
  H1 --> S8
  H2 --> S8
  S8 --> S9
  S10 --> L4["Giao việc cho phòng ban,<br/>hỏi bổ sung người đầu mối<br/>(xem §6.2)"]

  classDef done fill:#e3f1e5,stroke:#2e7d4f,color:#0f2a18
  classDef part fill:#fff3d6,stroke:#b7791f,color:#3a2606
  classDef todo fill:#ffffff,stroke:#888888,stroke-dasharray:5 4,color:#333333
  class S1,REJ,H1,S8,O1,O2 done
  class S2,S3,S4,S5,S7,H0,PRF,S9,O3,S10,L4 part
  class S6,RT,H2 todo
```

**Bốn điểm của lưu đồ**

1. LLM chỉ xuất hiện ở cụm B (đề xuất trích xuất) và ở bước soạn nội dung việc sau S10. S9 không gọi LLM.
2. Không mục nào vào S8 khi chưa có người duyệt. Ràng buộc này ép ở CSDL: trigger `guard_trang_thai_duyet` chỉ cho đổi trạng thái duyệt khi cờ phiên do `approve_entity`, `approve_chunk`, `approve_diagnostic` bật; các hàm duyệt yêu cầu `auth.uid()` là người thật có vai trò chuyên viên; RLS và phân quyền theo cột chặn ghi trực tiếp.
3. **Định tuyến theo mã điều kiện quyết định loại thao tác duyệt, không cho mục nào bỏ qua bước duyệt.** Đây là điểm sửa so với `nexora-pipeline-cai-tien.html` (bản đó cho C0–C2 vào thẳng S8). Lý do sửa: (a) trái với ràng buộc ở điểm 2; (b) nếu LLM gán nhầm một điều kiện C6 thành C0 và mục đó vào thẳng thư viện, nghĩa vụ trở thành "áp dụng cho mọi doanh nghiệp" mà không ai kiểm — đúng lỗi tất định câm đang có trong MVP (§13.2).
4. Hồ sơ doanh nghiệp chỉ gặp thư viện tại S9. Cụm E chạy riêng cho từng doanh nghiệp.

---

## 5. Input – Process – Output từng giai đoạn

```mermaid
flowchart LR
  subgraph I["INPUT"]
    I1["Văn bản pháp luật bản hợp nhất<br/>số hiệu, ngày hiệu lực"]
    I2["Quyết định của chuyên viên<br/>giữ / sửa / loại,<br/>điều kiện máy đọc"]
    I3["Hồ sơ doanh nghiệp T0–T3<br/>có lựa chọn 'không chắc'"]
    I4["Cấu hình phòng ban,<br/>người đầu mối"]
    I5["Câu trả lời bổ sung"]
  end
  subgraph P["PROCESS"]
    P1["Vòng 1: S1–S8<br/>một lần cho mỗi văn bản"]
    P2["Vòng 2: S9–S10<br/>cho từng doanh nghiệp"]
    P3["Giao việc,<br/>hỏi bổ sung"]
    P1 --> P2
    P2 --> P3
  end
  subgraph O["OUTPUT"]
    O1["Thư viện nghĩa vụ đã duyệt,<br/>có căn cứ điều khoản"]
    O2["Kết luận cho từng cặp<br/>doanh nghiệp × quy định"]
    O3["Danh sách câu hỏi bổ sung<br/>kèm lý do"]
    O4["Việc giao cho phòng ban"]
    O5["Nhật ký mọi lượt chạy"]
  end
  I1 --> P1
  I2 --> P1
  I3 --> P2
  I5 --> P2
  I4 --> P3
  P1 --> O1
  P2 --> O2
  P2 --> O3
  P3 --> O4
  P2 --> O5
```

| Giai đoạn | Input | Xử lý | Output | Thực hiện | MVP 08/11 |
|---|---|---|---|---|---|
| S1 Thu nhận | File .txt/.md; số hiệu, ngày ban hành, ngày hiệu lực | Đọc phần đầu văn bản lấy số hiệu, tên, loại; chuẩn hóa ký tự | Bản ghi `van_ban` ở trạng thái `draft` | Code (`van-ban-parse.ts`) + chuyên viên | ✅ |
| S2 Hợp nhất, hiệu lực | Văn bản gốc + văn bản sửa đổi | Hợp nhất; xác định ngày hiệu lực, ngày hết hiệu lực từng khoản; ghi quan hệ thay thế | Văn bản hợp nhất; `van_ban.ngay_hieu_luc`; `van_ban_thay_the`; ngày hết hiệu lực (đề xuất) | Chuyên viên (thủ công) | 🟡 Có ngày hiệu lực và bảng thay thế. Chưa có ngày hết hiệu lực. S9 không đọc bảng thay thế. Hai file định nạp chưa hợp nhất |
| S3 Parse cấu trúc | Văn bản hợp nhất | Tách theo Chương / Điều / Khoản / Điểm, giữ quan hệ cha–con | Chunk có định danh | Code (`parse-van-ban.ts`) | 🟡 Tách theo tiêu đề "Điều N.", gộp điều dưới 100 ký tự, trần 6.000 ký tự. Không lưu Chương, Khoản, Điểm thành cột |
| S4 Giải dẫn chiếu | Chunk + cụm dẫn chiếu ("khoản 2 Điều này", "theo quy định của Chính phủ") | Chuẩn hóa thành định danh tuyệt đối; đi theo chuỗi bằng truy vấn đệ quy; phân loại dẫn chiếu treo | Cạnh `tham_chieu` có đích; danh sách dẫn chiếu treo hai loại | Code + chuyên viên | 🟡 Lưu cạnh `tham_chieu`; đích null kèm `target_ref_text`. Chưa giải, chưa phân loại |
| S5 Trích khung deontic | Chunk | LLM đề xuất entity (9 loại) và cạnh (6 loại) theo schema | Bản đề xuất trạng thái `cho_duyet` | LLM Groq | 🟡 Có chủ thể, hành vi, điều kiện, ngưỡng, thời hạn, chế tài, căn cứ. Chưa có toán tử deontic tường minh, chưa có hai loại ngoại lệ |
| S6 Gán mã C0–C7 | Điều kiện trong bản đề xuất | Gán mã; với C1–C3 viết điều kiện máy đọc `{thuoc_tinh, toan_tu, gia_tri}` | Mã điều kiện; điều kiện máy đọc | MVP: chuyên viên. Về sau: LLM đề xuất, người duyệt | ❌ Chưa lưu mã. Điều kiện máy đọc do chuyên viên viết tay (5 cái trên DB) |
| S7 Kiểm và duyệt | Bản đề xuất | Kiểm trích dẫn nguyên văn; kiểm schema; kiểm ràng buộc vai; định tuyến; người duyệt | Entity `da_duyet` / `tu_choi`; danh sách bị loại kèm lý do | Code (`grounding.ts`) + chuyên viên | 🟡 Trích dẫn ✅, schema ✅, duyệt ✅ (ép ở DB). Ràng buộc vai một phần (CHECK theo loại entity). Định tuyến ❌ |
| S8 Thư viện | Entity đã duyệt của văn bản `active` | Lưu; khóa nội dung đã duyệt | Thư viện nghĩa vụ | PostgreSQL | ✅ 25 nghĩa vụ |
| Hồ sơ T0–T3 | Câu hỏi sinh từ `thuoc_tinh_ho_so`, chỉ những trường có quy định C1–C3 đã duyệt dùng tới | Phần 1 hỏi khi đăng ký; phần 2 chỉ hỏi qua "hỏi bổ sung" khi S9 cần (§9.2). "Không chắc" / "Không muốn trả lời" → null, lưu riêng lý do | `customers.thuoc_tinh`, `departments` | Người khai hồ sơ; người đầu mối (phần 2) | 🟡 Thu 18 thuộc tính + 5 trường cố định, S9 dùng 2. Có một thuộc tính thuộc T4 |
| S9 Phân giải khả áp dụng | Nghĩa vụ + điều kiện + hồ sơ + ngày đánh giá | Quy tắc §8 | Kết luận, lý do, trường thiếu | Code (`ruleEngine.ts`, `filterDomain.ts`) | 🟡 Tất định ✅. Lỗi: không điều kiện = áp dụng; "cần bổ sung" bị rơi khi không có phòng ban khớp; chưa xét ngoại lệ, ngày hết hiệu lực |
| S10 Giải trình, nhật ký | Kết luận + đầu vào đã dùng | Ghi bản ghi mới; không sửa bản ghi cũ | `pipeline_runs` (input/output), `diagnostics.filter_run_id`, `approvals` | Code | 🟡 Có log mỗi lượt chạy. Chưa có định danh phiên bản thư viện riêng |
| Giao việc, hỏi bổ sung | `diagnostics` áp dụng / cần bổ sung | LLM soạn nội dung việc; định tuyến theo phòng ban; người đầu mối duyệt; thông báo; trả lời bổ sung → chạy lại 1 nghĩa vụ | Việc đã giao; câu trả lời bổ sung | `generateDiagnostic.ts`, `approve_diagnostic`, `notifications`, `hop-thu` | 🟡 Có. Luồng hỏi bổ sung chưa từng chạy với dữ liệu thật |

---

## 6. Sơ đồ làn: ai làm bước nào

### 6.1 Vòng 1 — xây thư viện (một lần cho mỗi văn bản)

```mermaid
flowchart TD
  subgraph CV["Chuyên viên pháp lý"]
    a1["1. Tải văn bản hợp nhất,<br/>nhập số hiệu, ngày hiệu lực"]
    a2["5. Đọc đề xuất<br/>cạnh trích dẫn gốc"]
    a3{"6. Giữ / sửa / loại"}
    a4["7. Theo mã điều kiện:<br/>xác nhận phạm vi chung, hoặc<br/>viết điều kiện máy đọc, hoặc<br/>gắn cờ C4–C7"]
    a5["9. Kích hoạt văn bản"]
  end
  subgraph HT["Hệ thống: code"]
    b1["2. Tách chunk theo cấu trúc"]
    b2["4. Kiểm trích dẫn nguyên văn, schema;<br/>lưu đề xuất ở trạng thái chờ duyệt"]
    b3["8. Ghi thư viện + bản ghi duyệt.<br/>CSDL từ chối nếu không có người duyệt"]
    b4["10. Chạy lại Vòng 2 cho mọi hồ sơ<br/>theo dõi lĩnh vực của văn bản"]
  end
  subgraph AI["Mô hình ngôn ngữ: Groq"]
    c1["3. Đề xuất entity và cạnh,<br/>JSON theo schema"]
  end
  a1 --> b1 --> c1 --> b2 --> a2 --> a3
  a3 -- "giữ / sửa" --> a4 --> b3
  a3 -- "loại" --> b3
  b3 --> a5 --> b4
```

Hiện trạng MVP: bước 10 là nút "Quét lại khách hàng hiện có" bấm tay. Bước 9 đổi trạng thái văn bản trực tiếp, không qua hàm duyệt và không ghi `approvals` (§13.3).

### 6.2 Vòng 2 — đối chiếu và giao việc (cho từng doanh nghiệp)

```mermaid
flowchart LR
  subgraph DN["Người khai hồ sơ"]
    d1["1. Khai hồ sơ T0–T3,<br/>phòng ban, người đầu mối"]
  end
  subgraph HT["Hệ thống: code"]
    s1["2. Kiểm kiểu dữ liệu,<br/>lưu hồ sơ"]
    s2["3. S9 đối chiếu<br/>từng nghĩa vụ"]
    s3{"4. Kết luận"}
    s4["Lưu kết quả,<br/>không tạo việc"]
    s5["7. Giao việc về phòng ban<br/>theo cấu hình"]
    s6["10. Cập nhật hồ sơ,<br/>chạy lại S9 cho nghĩa vụ đó"]
  end
  subgraph AI["Mô hình ngôn ngữ: Groq"]
    l1["5. Soạn nội dung việc:<br/>nghĩa vụ, căn cứ, thời hạn"]
  end
  subgraph DM["Người đầu mối"]
    m1["6. Duyệt nội dung việc"]
    m2["8. Nhận câu hỏi bổ sung:<br/>trường thiếu, lý do"]
    m3["9. Trả lời, hoặc hỏi<br/>chuyên gia ngoài hệ"]
  end
  subgraph PB["Phòng ban"]
    p1["Nhận việc<br/>trong hộp thư"]
  end
  d1 --> s1 --> s2 --> s3
  s3 -- "không áp dụng" --> s4
  s3 -- "áp dụng" --> l1 --> m1 --> s5 --> p1
  s3 -- "cần bổ sung" --> m2 --> m3 --> s6 --> s2
```

Quy tắc đã chốt cho Vòng 2:
- Kết luận "cần bổ sung" luôn tạo bản ghi và gửi người đầu mối, không phụ thuộc phòng ban (sửa lỗi `filterDomain.ts:286-292`).
- Bước 5: LLM chỉ được nêu nghĩa vụ, điều khoản căn cứ, thời hạn, phòng ban nhận. Không hướng dẫn cách làm, không đề xuất phương án. Người đầu mối duyệt trước khi giao. Đây là bước có rủi ro vượt ranh giới tư vấn cao nhất trong hệ.
- Phòng ban nhận việc lấy từ cấu hình của doanh nghiệp. Chuyên viên chỉ gán phòng ban gợi ý cho mỗi nghĩa vụ (`primary_departments`, có thể nhiều mã). Doanh nghiệp không có phòng ban khớp → giao Ban giám đốc. Không có cả Ban giám đốc → tạo dòng **chưa gắn phòng ban**; người đầu mối chọn phòng khi duyệt (`approve_diagnostic` không cho duyệt dòng chưa có phòng).
- Thời hạn: P0 hiển thị **nguyên văn thời hạn trong luật** kèm **ngày sự kiện** doanh nghiệp đã khai (ví dụ "trong thời hạn 10 ngày kể từ ngày có thay đổi · ngày thay đổi: 05/11/2026"). Hệ không tự tính ngày hạn trong P0 (tính hạn cụ thể: P1).

---

## 7. Sơ đồ luồng dữ liệu (DFD)

### 7.1 Mức 0 — sơ đồ ngữ cảnh

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 70, "rankSpacing": 170}}}%%
flowchart LR
  E1["Chuyên viên pháp lý"]
  E3["Người khai hồ sơ"]
  P0(("0. Hệ thống<br/>xác định<br/>nghĩa vụ"))
  E2["Mô hình ngôn ngữ<br/>Groq"]
  E4["Người đầu mối"]
  E5["Phòng ban"]
  E1 -- "văn bản hợp nhất,<br/>quyết định duyệt" --> P0
  P0 -- "đề xuất chờ duyệt" --> E1
  E3 -- "hồ sơ T0–T3,<br/>phòng ban" --> P0
  P0 -- "kết luận + căn cứ" --> E3
  P0 -- "đoạn văn bản + schema,<br/>nghĩa vụ đã kết luận" --> E2
  E2 -- "đề xuất trích xuất,<br/>nội dung việc" --> P0
  P0 -- "việc chờ duyệt,<br/>câu hỏi bổ sung" --> E4
  E4 -- "duyệt, câu trả lời" --> P0
  P0 -- "việc đã giao" --> E5
```

### 7.2 Mức 1, phần Vòng 1: tiến trình 1–3

```mermaid
flowchart LR
  E1["Chuyên viên pháp lý"]
  E2["Groq LLM"]
  P1(["1. Nạp và tách văn bản<br/>S1–S3"])
  P2(["2. Đề xuất trích xuất<br/>S4–S5"])
  P3(["3. Kiểm và duyệt<br/>S6–S8"])
  D1[("D1 van_ban,<br/>van_ban_chunks")]
  D2[("D2 entities,<br/>entity_relationships")]
  D6[("D6 pipeline_runs,<br/>approvals")]
  E1 -- "file văn bản,<br/>ngày hiệu lực" --> P1
  P1 -- "văn bản, chunk" --> D1
  D1 -- "nội dung chunk" --> P2
  P2 -- "prompt + schema" --> E2
  E2 -- "JSON đề xuất" --> P2
  P2 -- "entity, cạnh<br/>chờ duyệt" --> D2
  P2 -- "lượt chạy extract" --> D6
  D2 -- "đề xuất + trích dẫn" --> P3
  E1 -- "giữ / sửa / loại,<br/>điều kiện máy đọc" --> P3
  P3 -- "trạng thái đã duyệt" --> D2
  P3 -- "bản ghi duyệt" --> D6
```

### 7.3 Mức 1, phần Vòng 2: tiến trình 4–6

```mermaid
flowchart LR
  E3["Người khai hồ sơ"]
  E2["Groq LLM"]
  E4["Người đầu mối"]
  E5["Phòng ban"]
  P4(["4. Thu hồ sơ"])
  P5(["5. Phân giải khả áp dụng<br/>S9"])
  P6(["6. Giao việc,<br/>hỏi bổ sung"])
  D2[("D2 entities,<br/>entity_relationships")]
  D3[("D3 thuoc_tinh_ho_so")]
  D4[("D4 customers,<br/>departments")]
  D5[("D5 diagnostics,<br/>notifications")]
  D6[("D6 pipeline_runs,<br/>approvals")]
  D3 -- "danh sách câu hỏi" --> P4
  E3 -- "câu trả lời T0–T3,<br/>phòng ban" --> P4
  P4 -- "hồ sơ" --> D4
  D2 -- "nghĩa vụ + điều kiện<br/>đã duyệt" --> P5
  D4 -- "thuộc tính hồ sơ" --> P5
  P5 -- "kết luận, lý do,<br/>trường thiếu" --> D5
  P5 -- "lượt chạy filter,<br/>model = null" --> D6
  D5 -- "kết luận" --> P6
  P6 -- "nghĩa vụ<br/>đã kết luận" --> E2
  E2 -- "nội dung việc" --> P6
  P6 -- "việc chờ duyệt,<br/>câu hỏi bổ sung" --> E4
  E4 -- "duyệt, câu trả lời" --> P6
  P6 -- "cập nhật thuộc tính" --> D4
  P6 -- "việc đã giao" --> E5
```

Ký hiệu: hình chữ nhật = tác nhân bên ngoài; hình bo tròn = tiến trình; hình trụ = kho dữ liệu (ghi tên bảng thật). D2 và D6 xuất hiện ở cả hai phần vì cả hai vòng cùng dùng.

---

## 8. Quy tắc quyết định của S9

```mermaid
flowchart TD
  st(["Đầu vào: 1 nghĩa vụ đã duyệt,<br/>1 hồ sơ, ngày đánh giá"])
  q1{"Văn bản thuộc lĩnh vực<br/>doanh nghiệp theo dõi?"}
  q2{"Ngày đánh giá so với<br/>khoảng hiệu lực"}
  g["Gom chủ thể và điều kiện<br/>nối với nghĩa vụ"]
  k{"Phân loại từng<br/>chủ thể / điều kiện"}
  k0["C0 đã xác nhận phạm vi chung:<br/>không thêm điều kiện"]
  k1["C1–C3 có điều kiện máy đọc:<br/>so với trường hồ sơ,<br/>ra đúng / sai / trống"]
  k2["C4–C7 gắn cờ<br/>không hình thức hóa:<br/>chưa xác định"]
  k3["Chưa phân loại,<br/>chưa xác nhận:<br/>chưa xác định"]
  q3{"Có điều kiện sai?"}
  q4{"Có điều kiện chưa xác định<br/>hoặc trường trống?"}
  q5{"Còn ngoại lệ<br/>chưa xét?"}
  q6{"Điều kiện của ngoại lệ"}
  mp["Ngoại lệ một phần:<br/>nghĩa vụ gốc giữ nguyên;<br/>nghĩa vụ ngoại lệ áp dụng<br/>cho phần thu nhập đó"]
  nd["Đánh dấu<br/>chưa xác định"]
  q7{"Có ngoại lệ<br/>chưa xác định?"}
  rKO1["KHÔNG ÁP DỤNG<br/>ngoài lĩnh vực"]
  rKO2["KHÔNG ÁP DỤNG<br/>hết hiệu lực"]
  rKO3["KHÔNG ÁP DỤNG<br/>điều kiện không thỏa"]
  rBS["CẦN BỔ SUNG THÔNG TIN<br/>lý do + trường hoặc văn bản còn thiếu"]
  rKO4["KHÔNG ÁP DỤNG<br/>bị ngoại lệ bác bỏ"]
  rTT["KHÔNG ÁP DỤNG nghĩa vụ gốc,<br/>xét nghĩa vụ thay thế"]
  rAD["ÁP DỤNG<br/>sắp áp dụng nếu ngày hiệu lực<br/>sau ngày đánh giá"]
  lg["S10: ghi kết luận, căn cứ,<br/>trường và giá trị đã dùng"]

  st --> q1
  q1 -- "không" --> rKO1
  q1 -- "có" --> q2
  q2 -- "đã hết hiệu lực" --> rKO2
  q2 -- "còn hoặc sắp có hiệu lực" --> g --> k
  k --> k0
  k --> k1
  k --> k2
  k --> k3
  k0 --> q3
  k1 --> q3
  k2 --> q3
  k3 --> q3
  q3 -- "có" --> rKO3
  q3 -- "không" --> q4
  q4 -- "có" --> rBS
  q4 -- "không" --> q5
  q5 -- "không" --> q7
  q7 -- "có" --> rBS
  q7 -- "không" --> rAD
  q5 -- "có" --> q6
  q6 -- "thỏa, bác bỏ" --> rKO4
  q6 -- "thỏa, thay thế" --> rTT
  q6 -- "thỏa, cờ một phần" --> mp --> q5
  q6 -- "không thỏa" --> q5
  q6 -- "chưa xác định" --> nd --> q5
  rKO1 --> lg
  rKO2 --> lg
  rKO3 --> lg
  rKO4 --> lg
  rTT --> lg
  rBS --> lg
  rAD --> lg
  classDef ad fill:#e3f1e5,stroke:#2e7d4f,color:#0f2a18
  classDef ko fill:#eeeeee,stroke:#777777,color:#222222
  classDef bs fill:#fff3d6,stroke:#b7791f,color:#3a2606
  class rAD ad
  class rKO1,rKO2,rKO3,rKO4,rTT ko
  class rBS bs
```

Màu ô kết luận: xanh = áp dụng; xám = không áp dụng; vàng = cần bổ sung thông tin.

**Quyết định chốt ngày 08/11.** Chủ thể hoặc điều kiện có `dieu_kien_may_doc = null` không còn được hiểu là "áp dụng cho mọi doanh nghiệp". Một nghĩa vụ áp dụng cho mọi doanh nghiệp chỉ khi chuyên viên đã xác nhận `pham_vi = chung` (C0). Mọi trường hợp chưa xác nhận → "cần bổ sung thông tin", lý do `thu_vien_chua_du`. Comment ở `ruleEngine.ts:117` (không điều kiện = áp dụng tất cả) bị bỏ. Ý của migration 005 (bắt xác nhận chủ thể chung) được giữ và nâng thành cột bắt buộc.

**Ba lý do của "cần bổ sung thông tin"**

| Lý do (đề xuất `diagnostics.ly_do`) | Khi nào | Ai xử lý tiếp |
|---|---|---|
| `thu_vien_chua_du` | Điều kiện C4, C5 mà văn bản đích chưa nạp; chủ thể chưa xác nhận phạm vi; C7 chưa ghi tường minh | Chuyên viên, ở Vòng 1 |
| `ho_so_thieu` | Trường hồ sơ dùng cho điều kiện C1–C3 bị trống hoặc "không chắc" | Người đầu mối |
| `can_chuyen_mon` | Điều kiện C6; dữ kiện T4 (quan hệ liên kết, chủ sở hữu hưởng lợi…) | Người đầu mối → chuyên gia bên ngoài hệ |

**Thứ tự xét**
- Các điều kiện nối bằng AND. Một điều kiện sai đủ để kết luận "không áp dụng", kể cả khi điều kiện khác chưa xác định.
- Ngoại lệ chỉ xét khi điều kiện gốc thỏa.
- Ngoại lệ có hai loại: **bác bỏ** (nghĩa vụ gốc không còn, không có gì thay) và **thay thế** (nghĩa vụ gốc được thay bằng nghĩa vụ khác — engine phải xét tiếp nghĩa vụ thay thế; bỏ bước này là bỏ sót nghĩa vụ).
- **Cờ ngoại lệ một phần** (`chi_mot_phan` trên cạnh ngoại lệ). Dùng khi ngoại lệ loại trừ một **loại thu nhập**, không loại trừ doanh nghiệp — ví dụ TNDN Đ18 k3: thu nhập từ trò chơi điện tử trên mạng không áp dụng thuế suất 15%, 17%, nhưng phần thu nhập còn lại của doanh nghiệp vẫn xét 15%, 17%. Ngoại lệ một phần **không bác bỏ** nghĩa vụ gốc: khi điều kiện ngoại lệ thỏa, nghĩa vụ gốc tiếp tục được xét (các ngoại lệ còn lại vẫn áp vào nó), và **nghĩa vụ ngoại lệ** (X3) áp dụng thêm cho phần thu nhập đó qua kết luận riêng của chính nó.
- Thứ tự giữa nhiều ngoại lệ của cùng một nghĩa vụ: xét hết; một ngoại lệ bác bỏ hoặc thay thế (không có cờ một phần) đã thỏa thì quyết định, kể cả khi ngoại lệ khác chưa xác định; nếu không có, còn ngoại lệ chưa xác định → cần bổ sung, lý do của ngoại lệ đó; còn lại → áp dụng. Đây là cùng nguyên tắc "sai thắng thiếu" ở điều kiện gốc.
- Mỗi cặp doanh nghiệp × nghĩa vụ chỉ nhận **một** kết luận. Hệ không chia nghĩa vụ theo phần thu nhập: phần thu nhập bị ngoại lệ một phần được thể hiện bằng kết luận của nghĩa vụ ngoại lệ (X3), không phải bằng kết luận thứ hai của nghĩa vụ gốc.
- MVP có trạng thái thứ tư `sap_ap_dung`. Trong báo cáo trình bày là biến thể của "áp dụng" khi ngày hiệu lực sau ngày đánh giá.

---

## 9. Bộ mã điều kiện C0–C7 và hồ sơ T0–T3

### 9.1 Bộ mã C0–C7 (bản nháp v1)

| Mã | Định nghĩa | Ví dụ thật (văn bản, điều, khoản) | Máy kết luận được? | Trường hồ sơ | Kết luận S9 |
|---|---|---|---|---|---|
| C0 | Áp dụng cho mọi đối tượng của văn bản | LDN Đ12 k3 †: "Doanh nghiệp phải bảo đảm luôn có ít nhất một người đại diện theo pháp luật cư trú tại Việt Nam." | Có, sau khi chuyên viên xác nhận phạm vi chung | — | Áp dụng |
| C1 | Ngưỡng định lượng | TNDN Đ10 k2 †: thuế suất 15% với doanh nghiệp "có tổng doanh thu năm không quá 03 tỷ đồng" (doanh thu kỳ tính thuế trước liền kề) | Có | T1: doanh thu kỳ trước | Áp dụng / không áp dụng / trống → cần bổ sung |
| C2 | Phân loại dứt khoát | LDN Đ31 k3 †: công ty cổ phần thông báo thay đổi cổ đông là nhà đầu tư nước ngoài. TNDN Đ18 k1 †: ưu đãi áp dụng với doanh nghiệp nộp thuế "theo phương pháp kê khai" (**bỏ ví dụ này từ 2/12, nhật ký #30: gán C6**) | Có | T0: loại hình; T2: phương pháp nộp thuế | Như C1 |
| C3 | Theo sự kiện | LDN Đ30 k2 †: đăng ký thay đổi "trong thời hạn 10 ngày kể từ ngày có thay đổi". TNDN Đ5 k1 †: chọn năm tài chính khác năm dương lịch thì "thông báo với cơ quan thuế quản lý trực tiếp trước khi thực hiện" | Có | T3: cờ sự kiện + ngày | Như C1; có thời hạn tính từ ngày sự kiện |
| C4 | Dẫn chiếu ra văn bản khác | LDN Đ8 k1 †: đáp ứng điều kiện khi kinh doanh "ngành, nghề đầu tư kinh doanh có điều kiện" (danh mục nằm ở Luật Đầu tư). LDN Đ11 k2 †: "thời hạn lưu giữ thực hiện theo quy định của pháp luật" | Không, đến khi văn bản đích được nạp | — | Cần bổ sung, `thu_vien_chua_du` |
| C5 | Giao văn bản dưới luật quy định | TNDN Đ4 k14a (bổ sung bởi Luật 09/2026/QH16): miễn thuế với doanh nghiệp có doanh thu năm từ mức Chính phủ quy định trở xuống. TNDN Đ8 k2 †: "Chính phủ quy định chi tiết Điều này." | Không, đến khi nghị định được nạp | — | Cần bổ sung, `thu_vien_chua_du` |
| C6 | Thuật ngữ định tính | LDN Đ13 k1 điểm a †: người đại diện theo pháp luật thực hiện quyền, nghĩa vụ "một cách trung thực, cẩn trọng, tốt nhất" | Không | — | Cần bổ sung, `can_chuyen_mon`; hoặc không đưa vào tập nạp |
| C7 | Điều kiện ngầm, suy từ phạm vi chương / mục | LDN Đ127 k7 † (Chương V — Công ty cổ phần): "Công ty phải đăng ký thay đổi cổ đông trong sổ đăng ký cổ đông … trong thời hạn 24 giờ". Câu không ghi "công ty cổ phần"; điều kiện nằm ở tên chương | Không khi đọc riêng câu. Chuyên viên ghi tường minh → đổi mã thành C2 (có ghi vết) | Sau khi đổi: T0 loại hình | Trước: cần bổ sung. Sau: như C2 |
| T4 | Dữ kiện cần phán đoán pháp lý — **không thu** | TNDN Đ18 k4 †: không áp dụng thuế suất 15%, 17% với doanh nghiệp "là công ty con hoặc công ty có quan hệ liên kết" mà bên liên kết không đáp ứng điều kiện | Không — không hỏi trong hồ sơ | — | Cần bổ sung, `can_chuyen_mon` |

Ghi chú về bộ mã:
- Bộ mã là **bản nháp v1**, xây quy nạp từ một mẫu nhỏ. Cơ sở khái niệm: quyết định có cấu trúc / bán cấu trúc (Valacich và cộng sự, 2023, tr. 80–82); phân biệt quy tắc và tiêu chuẩn trong lý thuyết pháp luật (Kaplow, 1992); tính mở của thuật ngữ pháp lý (Hart, 1961); logic khả bác bỏ cho ngoại lệ.
- Quy trình hoàn thiện: hai người gán mã độc lập 20–30 quy định → tính Cohen's kappa → sửa định nghĩa các mã hay bị lẫn → gán toàn bộ. Có thể phát sinh mã mới; nếu có thì báo cáo như một kết quả.
- Kappa đo độ nhất quán giữa hai người gán, không đo tính đúng pháp lý. Tính đúng do chuyên gia bên ngoài nhóm kiểm (~~đã có người tiếp cận được~~ **từ 2/12: chưa có ai; nhật ký #24, #31**).

### 9.2 Hồ sơ doanh nghiệp T0–T3 cho phạm vi ba luật

**Nguyên tắc**

1. Chỉ hỏi trường mà ít nhất một quy định C1–C3 **đã duyệt** dùng tới. Form sinh từ thư viện, không cố định: thêm hoặc bỏ quy định thì câu hỏi thêm hoặc bỏ theo.
2. Hỏi **dữ kiện**, không hỏi kết luận pháp lý (hỏi "có đổi cổ đông là nhà đầu tư nước ngoài không", không hỏi "có phải thông báo không").
3. Không hỏi T4.
4. Hỏi **khoảng** cắt đúng tại các ngưỡng có trong thư viện, không hỏi số chính xác. Thư viện có thêm ngưỡng → chia lại khoảng.
5. Hỏi có / không về sự kiện (kèm ngày nếu quy định tính hạn từ ngày đó), không hỏi chi tiết (tên cổ đông, giá trị chuyển nhượng).
6. Mỗi câu hiện điều khoản cần nó (lấy từ các quy định đã duyệt dùng trường đó).
7. Mọi trường dùng trong điều kiện có hai lựa chọn **"Không chắc"** và **"Không muốn trả lời"**. Cả hai → giá trị null → quy định liên quan "cần bổ sung", lý do `ho_so_thieu`. Hệ lưu riêng lựa chọn nào đã được chọn, để đo tỉ lệ từ chối trả lời theo từng câu.

**Phần 1 — hỏi khi đăng ký (ít nhạy cảm)**

| Tầng | Trường | Lựa chọn | Quy định dùng | Hiện khi |
|---|---|---|---|---|
| T0 | Loại hình | DNTN / TNHH một thành viên / TNHH hai thành viên trở lên / công ty cổ phần / hợp danh | LDN Chương III, V, VI, VII; Đ31 k3 | Luôn |
| T0 | Niêm yết hoặc đăng ký giao dịch chứng khoán | Có / không | LDN Đ31 k1 (sửa đổi 2025) — **chỉ giữ nếu quy định này nằm trong tập được chọn** | Loại hình = công ty cổ phần |
| T2 | Phương pháp nộp thuế TNDN | Kê khai / tỷ lệ trên doanh thu | TNDN Đ11 k2; Đ18 k1 | Luôn |
| T2 | Kỳ tính thuế TNDN | Năm dương lịch / năm tài chính khác | TNDN Đ5 k1 | Luôn |
| — | Phòng ban và người đầu mối | Tên, mã phòng ban, email | Định tuyến (§6.2) | Luôn |

**Phần 2 — không hỏi lúc đăng ký; chỉ hỏi qua cơ chế "hỏi bổ sung" khi S9 cần**

Khi đăng ký, các trường này để trống → quy định dùng chúng nhận "cần bổ sung", `ho_so_thieu` → câu hỏi gửi người đầu mối, gom theo trường (một câu cho mọi quy định dùng cùng trường) → trả lời xong, S9 chạy lại cho các nghĩa vụ dùng trường đó (§11).

| Tầng | Trường | Lựa chọn | Quy định dùng | Hiện khi |
|---|---|---|---|---|
| T1 | Doanh thu kỳ tính thuế TNDN trước liền kề | ≤ 3 tỷ / > 3 đến 50 tỷ / > 50 tỷ / chưa có kỳ trước | TNDN Đ10 k2–k3; Đ4 k14a | S9 cần |
| T3 | Thu nhập thuộc nhóm nào ở TNDN Đ18 k3 | Điểm a / điểm b / điểm c (chọn nhiều) / không có. Điểm d là C5, không hỏi | TNDN Đ18 k3 a, b, c | Doanh thu ≤ 50 tỷ |
| T3 | Đổi ngành nghề hoặc thông tin đăng ký doanh nghiệp; ngày thay đổi | Có / không + ngày | LDN Đ30 k2, Đ31 k1–k2; QLT 108 Đ10 (ứng viên) | S9 cần |
| T3 | Đổi cổ đông là nhà đầu tư nước ngoài; ngày thay đổi | Có / không + ngày | LDN Đ31 k3 | Loại hình = công ty cổ phần |
| T3 | Chuyển nhượng hoặc nhận chuyển nhượng vốn, dự án đầu tư | Có / không | QLT 108 (ứng viên); TNDN Đ18 k3 a | S9 cần |

**Không hỏi (T4):** quan hệ liên kết (TNDN Đ18 k4), chủ sở hữu hưởng lợi (LDN sửa đổi 2025) → quy định phụ thuộc nhận "cần bổ sung", `can_chuyen_mon`. Thuộc tính `co_giao_dich_lien_ket` trong từ điển hiện tại thuộc T4, bỏ khỏi form.

**Ghi chú**
- Trường đánh dấu "ứng viên" chỉ chốt khi đã nạp toàn văn Luật 108 và gán mã xong; không có quy định C1–C3 đã duyệt nào dùng thì không hiện (nguyên tắc 1).
- Bỏ khỏi P0 (chốt 09/11): "Có chi nhánh, văn phòng đại diện hoặc địa điểm kinh doanh" (QLT 108 Đ10) và "Kỳ khai thuế theo tháng / quý" (QLT 108 + NĐ 252/2026, không nạp). Chỉ đưa lại khi một điều Luật 108 **đã duyệt** có điều kiện C1–C3 dùng tới (§14.3).
- Bỏ khỏi P0: mã ngành VSIC (LDN Đ8 k1 là C4; Đ18 k3 đã có câu hỏi theo nhóm thu nhập).
- Lựa chọn "chưa có kỳ trước": chuyên viên viết điều kiện máy đọc theo văn bản; văn bản chưa nạp có quy định cho doanh nghiệp mới thành lập → C5, `thu_vien_chua_du`.
- Quy ước gán mã (chốt 09/11): điều kiện của X3 (TNDN Đ18 k3) gồm cả ngưỡng doanh thu ≤ 50 tỷ, khớp với điều kiện hiện câu hỏi nhóm thu nhập. Không có ngưỡng này thì doanh nghiệp > 50 tỷ nhận `ho_so_thieu` cho X3 thay vì "không áp dụng".
- Hệ quả đo lường: ngay sau đăng ký, tỉ lệ "cần bổ sung" cao theo thiết kế (phần 2 chưa hỏi). Đo ở hai thời điểm: sau đăng ký và sau khi trả lời hỏi bổ sung (§14.4).

---

## 10. Ví dụ đối chiếu ba doanh nghiệp

Ba hồ sơ dưới đây là **hồ sơ minh họa**, không phải doanh nghiệp thật. Thử nghiệm với doanh nghiệp thật thuộc Chương X. Ngày đánh giá: 08/11/2026. Các quy định trích theo văn bản gốc † — phải đối chiếu bản hợp nhất.

### 10.1 Hồ sơ

| Trường | DN A | DN B | DN C |
|---|---|---|---|
| T0 Loại hình | Công ty cổ phần, chưa niêm yết | TNHH một thành viên | TNHH hai thành viên trở lên |
| T0 Ngành | Phần mềm | Phần mềm; bổ sung sản xuất trò chơi điện tử trên mạng ngày 05/11/2026 | Thương mại điện tử |
| T1 Doanh thu kỳ tính thuế TNDN trước (khoảng được hỏi; số minh họa) | ≤ 3 tỷ (2,5 tỷ) | > 3 đến 50 tỷ (20 tỷ) | > 50 tỷ (65 tỷ) |
| T2 Phương pháp nộp thuế | Kê khai | Kê khai | Kê khai |
| T2 Kỳ tính thuế | Năm dương lịch | Chuyển sang năm tài chính 01/4–31/3 | Năm dương lịch |
| T3 Thay đổi ngành nghề | Không | Có, 05/11/2026 | Không |
| T3 Thay đổi cổ đông là nhà đầu tư nước ngoài | Có, 03/11/2026 | Không hỏi (không phải công ty cổ phần) | Không hỏi (không phải công ty cổ phần) |
| T3 Nhóm thu nhập ở TNDN Đ18 k3 | Không có | Điểm c (trò chơi điện tử trên mạng) | Không hỏi (doanh thu > 50 tỷ) |
| T4 Quan hệ liên kết | Không hỏi | Không hỏi | Không hỏi |
| Phòng ban đã cấu hình (mã) | Kế toán (`ke_toan`), Ban giám đốc (`ban_giam_doc`) | Kế toán (`ke_toan`), Hành chính (`van_hanh`) | Kế toán (`ke_toan`), Ban giám đốc (`ban_giam_doc`) |

### 10.2 Quy định trong thư viện dùng cho ví dụ

| Mã | Quy định | Mã điều kiện | Ngoại lệ |
|---|---|---|---|
| L1 | LDN Đ12 k3: luôn có ít nhất một người đại diện theo pháp luật cư trú tại Việt Nam. Phòng ban gợi ý: `ban_giam_doc`, `van_hanh` | C0 | — |
| L2 | LDN Đ31 k1 (ngành nghề) + k2: thông báo thay đổi nội dung đăng ký trong 10 ngày kể từ ngày thay đổi. Phòng ban gợi ý: `ban_giam_doc`, `van_hanh` | C3 | — |
| L3 | LDN Đ31 k3: công ty cổ phần thông báo thay đổi cổ đông là nhà đầu tư nước ngoài trong 10 ngày | C2 + C3 | — |
| T1 | TNDN Đ5 k1: chọn năm tài chính khác năm dương lịch → thông báo cơ quan thuế quản lý trực tiếp trước khi thực hiện | C3; thủ tục thông báo theo Luật Quản lý thuế 108 (C4, liên kết sang văn bản thứ ba) | — |
| N1 | TNDN Đ10 k1: kê khai theo thuế suất 20% | C0 | Thay thế bởi N2 hoặc N3 khi điều kiện của chúng thỏa và không bị bác bỏ |
| N2 | TNDN Đ10 k2: kê khai theo thuế suất 15% | C1: doanh thu kỳ trước ≤ 3 tỷ | Bác bỏ bởi X3 — Đ18 k3 (theo loại thu nhập, C3, cờ một phần) và K4 — Đ18 k4 (T4) |
| N3 | TNDN Đ10 k3: kê khai theo thuế suất 17% | C1: 3 tỷ < doanh thu kỳ trước ≤ 50 tỷ | Như N2 |
| X3 | TNDN Đ18 k3 điểm c: thu nhập từ sản xuất, kinh doanh trò chơi điện tử trên mạng không áp dụng thuế suất 15%, 17% | C3 (nhóm thu nhập Đ18 k3 có điểm c) | Là ngoại lệ bác bỏ **có cờ một phần** của N2, N3 (§8): loại trừ loại thu nhập, không loại trừ doanh nghiệp |
| K4 | TNDN Đ18 k4: không áp dụng 15%, 17% với công ty con hoặc công ty có quan hệ liên kết mà bên liên kết không đáp ứng điều kiện | C6 / T4 | Là ngoại lệ bác bỏ (toàn phần) của N2, N3; điều kiện không hỏi được → chưa xác định, `can_chuyen_mon` |

### 10.3 Thứ tự xét nhóm quy định thuế suất (kiểm tra chéo)

```mermaid
flowchart TD
  n0["N1 Đ10 k1: thuế suất 20%<br/>mặc định"]
  r1{"T1: doanh thu kỳ tính thuế<br/>trước liền kề"}
  n2["N2 Đ10 k2: 15%<br/>điều kiện doanh thu thỏa"]
  n3["N3 Đ10 k3: 17%<br/>điều kiện doanh thu thỏa"]
  x3{"Đ18 k3 điểm c:<br/>có thu nhập từ trò chơi<br/>điện tử trên mạng?"}
  x4{"Đ18 k4: công ty con hoặc có<br/>quan hệ liên kết với bên<br/>không đủ điều kiện?"}
  t4["T4: không hỏi trong hồ sơ"]
  a1["N1 ÁP DỤNG: 20%"]
  a2["Phần thu nhập đó:<br/>N2 / N3 bị bác bỏ,<br/>N1 áp dụng"]
  bs["N2 / N3: CẦN BỔ SUNG<br/>lý do can_chuyen_mon.<br/>N1: phụ thuộc N2 / N3"]
  n0 --> r1
  r1 -- "trên 50 tỷ" --> a1
  r1 -- "không quá 3 tỷ" --> n2
  r1 -- "trên 3 tỷ đến 50 tỷ" --> n3
  n2 --> x3
  n3 --> x3
  x3 -- "có" --> a2
  x3 -- "không, hoặc phần<br/>thu nhập còn lại" --> x4
  x4 --> t4 --> bs
  classDef ad fill:#e3f1e5,stroke:#2e7d4f,color:#0f2a18
  classDef ko fill:#eeeeee,stroke:#777777,color:#222222
  classDef bs fill:#fff3d6,stroke:#b7791f,color:#3a2606
  class a1,a2 ad
  class bs bs
```

Màu như §8. Hai ô xanh là nơi kết luận được thuế suất 20%; ô vàng là nơi hệ dừng vì thiếu dữ kiện T4.

### 10.4 Kết quả

| Quy định | DN A | DN B | DN C | Phòng ban nhận |
|---|---|---|---|---|
| L1 (C0) | Áp dụng | Áp dụng | Áp dụng | Ban giám đốc (B: Hành chính `van_hanh`, vì không có Ban giám đốc trong cấu hình) |
| L2 (C3) | Không áp dụng — không có thay đổi | **Áp dụng**, hạn 15/11/2026 | Không áp dụng | Hành chính `van_hanh` / Ban giám đốc |
| L3 (C2 + C3) | **Áp dụng**, hạn 13/11/2026 | Không áp dụng — không phải công ty cổ phần | Không áp dụng — không phải công ty cổ phần | Ban giám đốc |
| T1 (C3, liên kết Luật 108) | Không áp dụng | **Áp dụng**, trước khi bắt đầu năm tài chính mới | Không áp dụng | Kế toán |
| N2 15% | **Cần bổ sung**: doanh thu thỏa; Đ18 k4 cần chuyên môn | Không áp dụng — doanh thu 20 tỷ | Không áp dụng | Kế toán |
| N3 17% | Không áp dụng | **Cần bổ sung** cho phần thu nhập không phải trò chơi điện tử: Đ18 k4 cần chuyên môn | Không áp dụng | Kế toán |
| X3 (Đ18 k3 c) | Không áp dụng | **Áp dụng**: phần thu nhập trò chơi điện tử trên mạng không dùng 17% | Không áp dụng | Kế toán |
| N1 20% | Cần bổ sung — phụ thuộc N2 | Áp dụng cho phần thu nhập trò chơi điện tử; phần còn lại phụ thuộc N3 | **Áp dụng** | Kế toán |

Cách hệ ghi các ô trên (mỗi cặp một kết luận, §8):
- **Hạn** (L2 của B, L3 của A): ngày 15/11, 13/11 là để người đọc kiểm tra. P0 **không tự tính ngày**; hệ hiển thị nguyên văn thời hạn ("trong thời hạn 10 ngày kể từ ngày có thay đổi") kèm ngày sự kiện doanh nghiệp đã khai (05/11/2026, 03/11/2026). Tính ngày hạn: P1.
- **B × N3:** cạnh X3 → N3 có cờ một phần nên N3 không bị bác bỏ; N3 tiếp tục xét K4 → chưa xác định → "cần bổ sung", `can_chuyen_mon`.
- **B × N1:** kết luận lưu là "cần bổ sung — phụ thuộc N3" (N3 là ngoại lệ thay thế của N1, đang chưa xác định). Phần thu nhập trò chơi điện tử dùng 20% được thể hiện bằng kết luận "áp dụng" của X3, không bằng kết luận thứ hai của N1.
- **A × N2:** X3 không thỏa (không có nhóm c); K4 chưa xác định → "cần bổ sung", `can_chuyen_mon`. A × N1 phụ thuộc N2 → "cần bổ sung".

### 10.5 Ví dụ này cho thấy gì

- **Phân hóa giữa doanh nghiệp:** L3 chỉ có ở A (công ty cổ phần). L2, T1, X3 chỉ có ở B (có sự kiện tương ứng). C là doanh nghiệp duy nhất được kết luận đầy đủ về thuế suất (20%), vì doanh thu trên 50 tỷ làm Đ18 k4 không còn liên quan.
- **Kiểm tra chéo:** kết luận thuế suất cần xét cùng lúc Đ10 k1, k2, k3, Đ18 k3, Đ18 k4, theo thứ tự ở §10.3. Engine MVP hiện tại (điều kiện một mệnh đề, nối AND, không có ngoại lệ) sẽ cho DN A đồng thời "áp dụng 20%" (N1, không điều kiện) và "áp dụng 15%" (N2, doanh thu ≤ 3 tỷ) — hai kết luận mâu thuẫn. Hai loại ngoại lệ ở §8 là để xử lý đúng trường hợp này.
- **Liên kết giữa các văn bản:** T1 (Luật TNDN) dẫn sang thủ tục thông báo ở Luật Quản lý thuế 108; L2, L3 (Luật Doanh nghiệp) và nhóm thuế suất (Luật TNDN) cùng phụ thuộc trường loại hình, ngành nghề.
- **Phân việc cho phòng ban khác nhau:** quy định Luật Doanh nghiệp về Ban giám đốc / Hành chính (`van_hanh`); quy định Luật TNDN về Kế toán.
- **Trạng thái "cần bổ sung" có lý do cụ thể:** A và B không được kết luận thuế suất 15% / 17% vì Đ18 k4 cần xác định quan hệ liên kết — dữ kiện hệ thống cố ý không thu (T4). Hệ nêu đúng điều khoản và dữ kiện còn thiếu.
- **Quy định giao Chính phủ (C5):** Đ4 k14a (miễn thuế theo ngưỡng do Chính phủ quy định) không đưa vào bảng vì ngưỡng nằm ở nghị định chưa nạp; mọi doanh nghiệp sẽ nhận "cần bổ sung", lý do `thu_vien_chua_du`, cho đến khi nghị định được nạp và S4 nối được dẫn chiếu.

---

## 11. Ba điểm chạy lại

```mermaid
flowchart TD
  T1["Sự kiện: văn bản mới hoặc<br/>văn bản sửa đổi được nạp"] --> R1["Chạy Vòng 1, S1–S8,<br/>cho văn bản đó"]
  R1 --> K["Kích hoạt văn bản;<br/>đánh dấu quy định bị thay thế"]
  K --> R2A["Chạy Vòng 2 cho mọi hồ sơ<br/>theo dõi lĩnh vực đó"]
  T2["Sự kiện: doanh nghiệp sửa hồ sơ<br/>hoặc trả lời câu hỏi bổ sung"] --> R2B["Chạy Vòng 2 cho hồ sơ đó<br/>hoặc cho 1 nghĩa vụ"]
  T3["Định kỳ, đề xuất hằng tuần"] --> CHK["Kiểm danh sách dẫn chiếu treo<br/>loại chưa ban hành"]
  CHK -- "đã ban hành" --> T1
  CHK -- "chưa" --> W["Giữ nguyên,<br/>ghi ngày kiểm"]
  R2A --> LOG["S10: bản ghi mới,<br/>không sửa bản ghi cũ"]
  R2B --> LOG
```

| Điểm chạy lại | Kích hoạt | Phạm vi | Mục đích | MVP |
|---|---|---|---|---|
| Vòng 1 | Văn bản mới hoặc sửa đổi được nạp | Văn bản đó | Đưa quy định mới vào thư viện; đánh dấu quy định bị thay thế | ✅ thủ công |
| Vòng 2, mọi hồ sơ | Văn bản được kích hoạt hoặc bị thay thế | Mọi hồ sơ theo dõi lĩnh vực | Doanh nghiệp đã được kết luận theo quy định cũ phải được kết luận lại theo quy định mới | 🟡 Nút bấm tay; kích hoạt không tự chạy lại |
| Vòng 2, một hồ sơ | Hồ sơ thay đổi; câu trả lời bổ sung | Hồ sơ đó, hoặc 1 nghĩa vụ | Cập nhật kết luận theo dữ kiện mới | ✅ |
| Kiểm dẫn chiếu treo | Định kỳ | Dẫn chiếu tới văn bản chưa ban hành | Phát hiện văn bản hướng dẫn vừa ban hành để nạp | ❌ |

Dẫn chiếu treo có hai loại, xử lý khác nhau:
- **Đã ban hành nhưng chưa nạp:** giới hạn vận hành; nạp thêm văn bản là hết. Ví dụ: TNDN Đ8 k2 "Chính phủ quy định chi tiết" → Nghị định 320/2025/NĐ-CP đã ban hành.
- **Chưa ban hành:** chưa có văn bản để nạp; chuyên gia cũng không trả lời được. Tỉ lệ quy định thuộc loại này là số đo về hệ thống văn bản pháp luật, không phải về phần mềm.

---

## 12. Mô hình dữ liệu

```mermaid
erDiagram
  van_ban ||--o{ van_ban_chunks : "chia thành"
  van_ban ||--o{ van_ban_thay_the : "thay thế"
  van_ban_chunks ||--o{ entities : "chứa"
  pipeline_runs ||--o{ entities : "sinh ra"
  entities ||--o{ entity_relationships : "nguồn"
  entities |o--o{ entity_relationships : "đích"
  customers ||--o{ departments : "có"
  customers ||--o{ diagnostics : "có"
  entities ||--o{ diagnostics : "nghĩa vụ"
  departments |o--o{ diagnostics : "nhận việc"
  pipeline_runs ||--o{ diagnostics : "lượt chạy"
  diagnostics ||--o{ notifications : "thông báo"
  entities ||--o{ approvals : "duyệt"
  diagnostics ||--o{ approvals : "duyệt"

  van_ban {
    uuid id PK
    text so_hieu UK
    date ngay_hieu_luc
    enum trang_thai "draft, active, replaced"
  }
  van_ban_thay_the {
    uuid van_ban_moi_id FK
    uuid van_ban_cu_id FK
    enum pham_vi "toan_bo, mot_phan"
  }
  van_ban_chunks {
    uuid id PK
    uuid van_ban_id FK
    text noi_dung
  }
  entities {
    uuid id PK
    enum loai_entity "9 loại; nghĩa vụ là hanh_vi"
    text dieu_khoan "căn cứ"
    text noi_dung_goc "trích nguyên văn"
    jsonb dieu_kien_may_doc "1 mệnh đề"
    date ngay_co_hieu_luc
    enum trang_thai_duyet
    text pham_vi "ĐỀ XUẤT: chung, co_dieu_kien"
    text ma_dieu_kien "ĐỀ XUẤT: C0 đến C7"
    bool khong_hinh_thuc_hoa "ĐỀ XUẤT"
    date ngay_het_hieu_luc "ĐỀ XUẤT"
  }
  entity_relationships {
    uuid source_entity_id FK
    uuid target_entity_id FK
    enum loai_relationship "6 loại; ĐỀ XUẤT thêm 2 loại ngoại lệ"
    text target_ref_text "dẫn chiếu treo"
  }
  customers {
    uuid id PK
    text nganh
    text_arr domains
    jsonb thuoc_tinh "null là không chắc"
  }
  departments {
    uuid id PK
    uuid customer_id FK
    enum slug_phong_ban
  }
  diagnostics {
    uuid id PK
    uuid customer_id FK
    uuid entity_id FK
    uuid department_id FK
    enum trang_thai_ap_dung
    text_arr thuoc_tinh_thieu
    text ly_do "ĐỀ XUẤT"
    date ngay_danh_gia "ĐỀ XUẤT"
  }
  pipeline_runs {
    uuid id PK
    enum pipeline_name
    jsonb input
    jsonb output
    text model "null với filter_domain"
  }
  approvals {
    uuid id PK
    enum quyet_dinh
  }
  notifications {
    uuid id PK
    enum giai_doan
  }
```

Cách mô hình hiện tại biểu diễn một nghĩa vụ: một dòng `entities` loại `hanh_vi`. Điều kiện áp dụng không nằm trên dòng đó mà nằm trên entity loại `chu_the`, `dieu_kien` hoặc `nguong`, nối bằng cạnh `dieu_kien` (điều kiện → hành vi) hoặc `ap_dung_cho` (hành vi → chủ thể). Mỗi entity điều kiện mang đúng một mệnh đề JSON `{thuoc_tinh, toan_tu, gia_tri}`; nhiều điều kiện chỉ nối bằng AND.

**Thay đổi đã chốt, chưa migrate**

| # | Thay đổi | Mục đích |
|---|---|---|
| 1 | `entities.pham_vi` (`chung` / `co_dieu_kien`), bắt buộc khi duyệt chủ thể; dữ liệu cũ null được coi là chưa xác nhận | Bỏ cách hiểu "không điều kiện = áp dụng tất cả" |
| 2 | `entities.ma_dieu_kien` (C0–C7), `entities.khong_hinh_thuc_hoa`, văn bản được dẫn chiếu | Lưu kết quả S6; S9 đọc được để trả "cần bổ sung" |
| 3 | Hai loại cạnh mới: `ngoai_le_bac_bo`, `ngoai_le_thay_the`; cờ `chi_mot_phan` trên cạnh ngoại lệ. **Cạnh có trạng thái duyệt riêng** (`entity_relationships.trang_thai_duyet`): mọi cạnh tạo ra ở `cho_duyet`; cạnh LLM đề xuất được duyệt cùng entity nguồn qua `approve_entity` / `approve_chunk`; cạnh chuyên viên thêm (ngoại lệ) duyệt qua `approve_relationship` với tài khoản thật, **người duyệt khác người tạo cạnh** (ép ở CSDL). S9 chỉ dùng cạnh `da_duyet`; cạnh `cho_duyet` nối với nghĩa vụ = chưa xác nhận → `thu_vien_chua_du` | Xử lý Đ18 k3 (một phần), Đ18 k4 và quan hệ thay thế giữa Đ10 k1, k2, k3. Bản 1 không có trạng thái duyệt cho cạnh: cạnh thêm sau khi hai đầu đã duyệt có hiệu lực ngay, không qua người duyệt |
| 4 | `entities.ngay_het_hieu_luc`; S9 nhận `ngay_danh_gia`; S9 đọc `van_ban_thay_the` | Chọn đúng quy định có hiệu lực tại ngày đánh giá |
| 5 | `diagnostics.ly_do`; cho phép dòng diagnostic **chưa gắn phòng ban** ("cần bổ sung" luôn vậy; "áp dụng" khi không có phòng khớp và không có Ban giám đốc), người đầu mối chọn phòng khi duyệt | Không làm rơi kết luận; tách ba lý do |
| 6 | S10 ghi định danh phiên bản thư viện và bản chụp giá trị hồ sơ đã dùng | Kết luận cũ vẫn giải thích được sau khi luật hoặc hồ sơ đổi |
| 7 | Từ điển hồ sơ: trường thuộc phần 1 / phần 2, điều kiện hiện câu hỏi, kiểu ngày, khoảng; lưu riêng lý do để trống ("không chắc" / "không muốn trả lời") | Thiết kế hồ sơ §9.2 |

---

## 13. Trạng thái MVP ngày 08/11

### 13.1 Số đo trước can thiệp (DB production, 08/11/2026; chụp lại 09/11/2026 bằng script, `research/baseline/SUMMARY.md`)

| Mục | Số |
|---|---|
| Văn bản đang chạy | Luật 108/2025/QH15 (9 chunk), TT 77/2025/TT-BTC |
| Nghĩa vụ đã duyệt | 25 (18 của Luật 108, 7 của TT 77) |
| Luật 108: kết quả duyệt | 18 hành vi duyệt, 13 từ chối; 23 chủ thể duyệt, 5 từ chối; 5 điều kiện đều bị từ chối |
| Điều kiện máy đọc đang có | 5, tất cả `{nganh = chung_khoan}`, gắn với 5 chủ thể của TT 77 (kể cả "Cơ quan quản lý thuế") |
| Số tập nghĩa vụ phân biệt (Δ) | **2**: mọi doanh nghiệp nhận 18; doanh nghiệp ngành chứng khoán nhận 25. Tính lại bằng `ruleEngine.ts` trên thư viện ngày chụp (09/11). Ghi chú: kết quả **đã lưu** (lượt quét toàn bộ gần nhất của từng doanh nghiệp) cho Δ = 4 (18 / 19 / 25 / 26), vì 3 doanh nghiệp quét lần cuối khi Luật 109/2025/QH15 còn active (1 nghĩa vụ); văn bản này nay ở `draft` (§13.3) |
| Bảng `diagnostics` | 177 áp dụng · 26 không áp dụng · 0 cần bổ sung |
| "Cần bổ sung" engine đã tính nhưng không lưu | 7 (hồ sơ "SPAWNX REVIEW DEMO", `nganh = null`) |
| Nghĩa vụ được kết luận mà không có điều kiện đã xác nhận (tất định câm) | 18 / 25 = 72% |
| Hồ sơ | Thu 18 thuộc tính + 5 trường cố định; S9 dùng 2 (`domains`, `nganh`). Từ điển có 20 mã, trong đó `nganh`, `quy_mo` trùng với trường cố định |
| Kiểm thử tự động | 43 / 43 pass |
| Chất lượng đề xuất của LLM (86 thẻ kiểm thử nội bộ, giai đoạn trước) | Giữ 56% · sửa 10% · loại 34% (chưa xác minh đếm bằng script hay đếm tay) |

### 13.2 Ba lỗi đã truy ra dòng code

| Lỗi | Vị trí | Cơ chế | Sửa đã chốt |
|---|---|---|---|
| Không điều kiện = áp dụng tất cả (gốc của Δ = 2) | `ruleEngine.ts:126`, `filterDomain.ts:199` | Entity chủ thể / điều kiện không có `dieu_kien_may_doc` bị bỏ qua; nghĩa vụ còn 0 điều kiện → áp dụng | `pham_vi` bắt buộc; chưa xác nhận → cần bổ sung |
| "Cần bổ sung" bị rơi | `filterDomain.ts:286-292` | Kết luận được định tuyến như "áp dụng" theo phòng ban; doanh nghiệp không có phòng ban khớp và không có Ban giám đốc → không tạo dòng → không có thông báo hỏi bổ sung | Luôn tạo dòng, gửi người đầu mối |
| Không bao giờ thiếu dữ liệu | `lib/schemas.ts:18` | Form bắt buộc chọn ngành — trường duy nhất có điều kiện dùng | "Không chắc" cho mọi trường dùng trong điều kiện |

### 13.3 Rủi ro quản trị dữ liệu

- Cờ `nexora.seed` cho phép đổi trạng thái duyệt ngoài hàm duyệt nếu có quyền SQL trực tiếp. Hai nghĩa vụ Luật 108 có bản ghi "đã duyệt" nhưng hiện ở "từ chối"; chưa xác định ai đổi, khi nào.
- Kích hoạt văn bản (`draft` → `active`) cập nhật trực tiếp, không ghi `approvals`.
- 23 chủ thể Luật 108 được duyệt ngày 20/10, trước migration 005, nên không qua bước xác nhận phạm vi chung.
- Từ điển hồ sơ có thuộc tính T4 `co_giao_dich_lien_ket`.
- Luật 109/2025/QH15 đang ở `draft` nhưng có 1 nghĩa vụ đã duyệt. Văn bản từng ở `active`: 3 doanh nghiệp có lượt quét toàn bộ gần nhất chạy lúc đó, nên kết quả đã lưu của họ còn nghĩa vụ này (gốc của Δ = 4 trong kết quả đã lưu, §13.1). Chuyển `active` → `draft` không qua hàm duyệt, không ghi `approvals`, không tự quét lại.
- Comment trong `scripts/seed-demo.mjs` ghi điều kiện TT 77 dùng `co_giay_phep_kinh_doanh_chung_khoan`; DB thật dùng `nganh`.

### 13.4 Giới hạn phải nói khi trình bày

1. Thư viện mới có 2 văn bản. Hai văn bản mục tiêu (Luật Doanh nghiệp, Luật Thuế TNDN) chưa nạp; file hiện có chưa hợp nhất.
2. Chưa có S6: mã C0–C7 chưa được lưu trong hệ.
3. S9 chưa xử lý ngoại lệ, chưa có ngày hết hiệu lực, chưa đọc quan hệ thay thế.
4. S4 mới ghi lại cụm dẫn chiếu, chưa giải.
5. Δ = 2 và 0 kết luận "cần bổ sung" được lưu là do ba lỗi ở §13.2, đã truy ra dòng code.
6. Trước thử nghiệm SME, hệ chưa có người dùng thật. 10 hồ sơ doanh nghiệp trên CSDL trước can thiệp (kể cả Nexora Technology) đều là hồ sơ ảo nhóm tự tạo để trình diễn hoặc kiểm thử.
7. Hệ không tự phát hiện văn bản mới.

---

## 14. Việc cần làm đến code freeze 19/11

### 14.1 P0 — bắt buộc

| # | Việc | Giai đoạn | Nhóm việc theo sườn | Hạn đề xuất |
|---|---|---|---|---|
| 1 | Lấy bản hợp nhất Luật Doanh nghiệp (59/2020 + 03/2022 + 76/2025) và Luật Thuế TNDN (67/2025 + các luật sửa đổi); ghi khoản bị sửa, văn bản sửa, ngày hiệu lực | S2 | P0.1 | 10/11 |
| 2 | Nạp toàn văn Luật 108 (đề xuất cũ của 9 điều nạp lại ở `cho_duyet`, các điều còn lại trích xuất mới); chọn 25–40 quy định LDN + TNDN theo §2.2; nạp qua S1–S5 | S1–S5 | P0.1 | 12/11 |
| 3 | Hai người gán mã C0–C7 độc lập 20–30 quy định; tính kappa; sửa sổ tay mã; gán toàn bộ | S6 | P0.1 | 13/11 |
| 4 | Migration các thay đổi 1–5 ở §12 | S8 | P0.2 | 12/11 |
| 5 | Sửa S9: chưa xác nhận ≠ áp dụng; xét hai loại ngoại lệ; ngày đánh giá; ngày hết hiệu lực | S9 | P0.2 | 14/11 |
| 6 | Sửa định tuyến: "cần bổ sung" → người đầu mối | S9–S10 | P0.2 | 13/11 |
| 7 | Hồ sơ theo §9.2: phần 1 khi đăng ký, phần 2 qua hỏi bổ sung; câu hỏi sinh từ quy định đã duyệt, hiện điều khoản; khoảng thay cho số; "Không chắc" / "Không muốn trả lời" lưu riêng; bỏ `co_giao_dich_lien_ket` và VSIC | Hồ sơ | P0.2 | 13/11 |
| 8 | Duyệt lại Luật 108 trên CSDL mới: 9 điều cũ (gồm 23 chủ thể — xác nhận phạm vi chung hoặc gắn điều kiện) và các điều mới trích xuất | S7 | P0.1 | 13/11 |
| 9 | Script đo trước / sau trên hồ sơ SME thật và bộ hồ sơ tổng hợp phủ các ngưỡng | Đo | P0.3 | 15/11 |

**Điểm cắt:** đến 15/11 chưa có số đo sau can thiệp → dừng code, viết báo cáo bằng số trước can thiệp (§13.1) và bảng gán mã tay (theo ghi chú Chương IX của sườn).

### 14.2 P1 — chỉ làm nếu P0 xong trước 15/11

- Tính ngày hạn cụ thể từ ngày sự kiện (P0 chỉ hiển thị nguyên văn thời hạn + ngày sự kiện).
- Bảng quy tắc vai cho S7 (ví dụ: chủ thể của hành vi "chịu phạt" phải thuộc nhóm đối tượng bị quản lý, không thuộc nhóm cơ quan nhà nước).
- Phân loại dẫn chiếu treo hai loại ở S4.
- Khóa cờ `nexora.seed` trên production; hàm kích hoạt văn bản có ghi `approvals`.
- Sửa `CLAUDE.md` và các tài liệu lệch code.

### 14.3 Không làm trước 21/11 (ghi vào Chương XIII)

Tự phát hiện văn bản mới · hợp nhất tự động · giải dẫn chiếu ngoại bộ trên toàn bộ văn bản liên quan · lịch hạn và nhắc việc tự động · ghi nhận bằng chứng hoàn thành nghĩa vụ · nạp Nghị định 252/2026/NĐ-CP và Thông tư 90/2026/TT-BTC (nghĩa vụ Luật 108 dẫn chiếu sang đó nhận C5, `thu_vien_chua_du`) · hai trường hồ sơ ứng viên "kỳ khai thuế tháng / quý" và "có chi nhánh, văn phòng đại diện, địa điểm kinh doanh" (trừ khi một điều Luật 108 đã duyệt dùng tới) · điều Luật 108 chưa duyệt đến hết 14/11.

### 14.4 Bảng chỉ số trước / sau

Cột "Dự đoán sau" nhóm điền **trước khi** chạy đo và giữ nguyên dù kết quả khác. Kết quả ngược dự đoán → kiểm lại bộ mã và phần triển khai trước khi kết luận.

| Chỉ số | Công thức | Trước (08/11) | Dự đoán sau | Kết quả |
|---|---|---|---|---|
| Δ | Số tập nghĩa vụ "áp dụng" khác nhau trên tập hồ sơ | 2 | | |
| Tỉ lệ cần bổ sung | Số cặp doanh nghiệp × nghĩa vụ ra "cần bổ sung" / tổng số cặp. Đo hai thời điểm: sau đăng ký, sau khi trả lời hỏi bổ sung; tách theo ba lý do | 0% (đã lưu) | | |
| Tỉ lệ từ chối theo câu | Số doanh nghiệp chọn "Không muốn trả lời" / số doanh nghiệp được hỏi câu đó (tách riêng "Không chắc") | Chưa đo | | |
| Thời gian duyệt mỗi entity | Tự động từ `approvals`: khoảng cách giữa hai lần duyệt entity liên tiếp của cùng người; bỏ các dòng cùng thời điểm (duyệt cả chunk), bỏ khoảng > 10 phút (nghỉ). Báo trung vị, p90, theo người, theo mã C0–C7. Đối chiếu với bấm giờ tay 20 entity sáng 13/11 | Luật 108, 20/10: trung vị 8,6 giây, p90 51 giây (55 khoảng, một người) | | |
| Tỉ lệ tất định câm | Số nghĩa vụ được kết luận áp dụng / không áp dụng mà không có điều kiện đã xác nhận / tổng số nghĩa vụ | 72% | | |
| D(S) | Số nghĩa vụ kết luận được chỉ từ các trường hồ sơ S / tổng số nghĩa vụ | Chưa đo | | |
| Phân bố C0–C7 | Đếm theo mã | Chưa đo | | |

Gợi ý để nhóm tự chốt dự đoán: Δ có cơ sở để tăng vì có điều kiện theo loại hình (Luật Doanh nghiệp) và theo ngưỡng doanh thu (Luật TNDN); tỉ lệ cần bổ sung có cơ sở để tăng vì Đ18 k4 TNDN và các dẫn chiếu C4, C5; tỉ lệ tất định câm phải về 0 nếu thay đổi 1 ở §12 được triển khai đúng — chỉ số này kiểm việc triển khai, không phải phát hiện.

---

## 15. Thứ tự trình bày cho clip

| Bước | Sơ đồ / mục | Nội dung nói |
|---|---|---|
| 1 | §1 | Đầu vào, đầu ra, những việc hệ không làm |
| 2 | §3 sơ đồ khối | Các thành phần; hai chỗ có LLM; S9 là code |
| 3 | §4 lưu đồ | Hai vòng; ranh giới LLM; mọi mục vào thư viện đều qua người duyệt; màu = trạng thái MVP |
| 4 | §6.1, §6.2 sơ đồ làn | Ai làm bước nào trong từng vòng |
| 5 | §8 quy tắc S9 | Ba kết luận; ba lý do của "cần bổ sung"; quyết định chốt về chủ thể chưa xác nhận |
| 6 | §10 ví dụ ba doanh nghiệp | Phân hóa, kiểm tra chéo Đ10 / Đ18, phân việc cho phòng ban, lý do "cần bổ sung" |
| 7 | §13 trạng thái MVP | Số đo trước can thiệp; ba lỗi đã truy ra; giới hạn |
| 8 | §14 | Việc làm đến 19/11; bảng chỉ số trước / sau |

---

## Phụ lục A. Đối chiếu với sườn báo cáo

| Mục trong sườn | Đang ghi | Sửa thành |
|---|---|---|
| I.5 Phạm vi | Nguồn: Luật 108/2025/QH15 và TT 77/2025/TT-BTC | Luật Doanh nghiệp (bản hợp nhất, 25–40 quy định chọn), Luật Thuế TNDN (bản hợp nhất, chọn cùng tập), Luật Quản lý thuế 108/2025/QH15 (toàn văn; trích xuất và duyệt theo thứ tự ưu tiên cố định). NĐ 252/2026/NĐ-CP, TT 90/2026/TT-BTC: không nạp trong MVP. TT 77 chỉ là dữ liệu trước can thiệp |
| I.7 Đóng góp mới | (1) HTTT tất định ở tầng xác định nghĩa vụ, đặt đầu | Đặt bộ mã C0–C7 cùng phép đo lên đầu; giữ thiết kế ba trạng thái; artifact ở tầng xác định nghĩa vụ trình bày như một thiết kế được thử nghiệm, không tuyên bố mới so với phần mềm thuế thương mại — đưa các phần mềm này vào bảng VI.2 |
| VII, dòng "Ch.6 CSDL" | Mô hình văn bản → điều → nghĩa vụ → điều kiện → phòng ban | Dùng mô hình thật §12: `van_ban` → `van_ban_chunks` → `entities` + `entity_relationships`; `customers` + `departments` → `diagnostics` |
| VIII.1 bảng hai vòng | Vòng 2: "Không dùng AI"; con người: "Không cần" | Quyết định khả áp dụng không dùng LLM (CSDL ép `model IS NULL`). Sau quyết định, LLM soạn nội dung việc; người đầu mối duyệt nội dung và trả lời câu hỏi bổ sung |
| VIII.2 Ba trạng thái | Ba trạng thái | Thêm ba lý do của "cần bổ sung" (§8); `sap_ap_dung` là biến thể của "áp dụng" |
| VIII.3 Pipeline | Định tuyến theo loại điều kiện (sơ đồ HTML cho C0–C2 vào thẳng thư viện) | Mọi mục qua người duyệt; định tuyến quyết định loại thao tác duyệt (§4, điểm 3). Ngọc vẽ lại theo §4 |
| VIII.4 C0–C7 | Ví dụ chung | Dùng ví dụ thật ở §9.1; ghi "bản nháp v1" |
| VIII.5 T0–T3 | Bốn tầng chung | Dùng §9.2: bảy nguyên tắc, hồ sơ hai phần (đăng ký / hỏi bổ sung); nêu việc bỏ `co_giao_dich_lien_ket` và VSIC |
| VIII.6 ERD | Mô hình rút gọn | ERD §12 |
| IX.1 Ngăn xếp | "Pipeline AI 4 bước Extract → Filter → Generate → Rescan" | Bốn điểm chạy: Extract (LLM), Filter (code), Generate (LLM), Rescan (code) |
| IX.3 Đã xây | S1, S3, S5, S7 cơ bản, S8, một phần S10 | Thêm: ràng buộc "LLM không ghi thẳng vào thư viện" ép ở CSDL; kiểm trích dẫn bằng code; định tuyến phòng ban, người đầu mối duyệt, thông báo, hộp thư phòng ban |
| IX.4 Hiện trạng | 25 nghĩa vụ; 18 / 7 / 0; Δ = 2 | Thêm số §13.1: 177 / 26 / 0 trong `diagnostics`; 7 "cần bổ sung" đã tính nhưng không lưu; 20 thuộc tính thu, 2 dùng; 72% tất định câm |
| IX.5 Dự đoán | Δ "Vẫn thấp" | Viết lại dự đoán cho thư viện ba luật trước khi đo (§14.4) |
| XII Pháp lý, đạo đức | Năm ý | Thêm: rủi ro của bước LLM soạn nội dung việc và quy tắc soạn (§6.2); việc bỏ thuộc tính T4 khỏi form |
| XIII Giới hạn | Bảng tám dòng | Thêm: văn bản phải hợp nhất (§2.3); rủi ro quản trị dữ liệu (§13.3); tài liệu repo lệch code |

---

## Phụ lục B. Thuật ngữ

| Thuật ngữ | Nghĩa trong tài liệu này |
|---|---|
| Quy định / nghĩa vụ | Một đơn vị trong thư viện; trong CSDL là entity loại `hanh_vi` đã duyệt, kèm điều khoản căn cứ |
| Điều kiện áp dụng | Điều kiện để một quy định áp dụng cho một doanh nghiệp, ví dụ "doanh thu kỳ trước ≤ 3 tỷ" |
| Khả áp dụng | Quy định có áp dụng cho một doanh nghiệp cụ thể tại một ngày cụ thể hay không |
| Điều kiện máy đọc | Điều kiện viết dạng `{thuoc_tinh, toan_tu, gia_tri}` để code so với hồ sơ |
| Tất định | Cùng đầu vào và cùng phiên bản thư viện luôn cho cùng kết quả |
| Tất định câm | Hệ đưa ra kết luận áp dụng / không áp dụng khi không có điều kiện đã xác nhận làm căn cứ |
| Khung deontic | Cách biểu diễn quy phạm gồm: chủ thể, toán tử (bắt buộc / cấm / được phép), hành vi, điều kiện, ngoại lệ, thời hạn, căn cứ |
| Ngoại lệ bác bỏ | Khi điều kiện ngoại lệ thỏa, nghĩa vụ gốc không áp dụng và không có nghĩa vụ thay |
| Ngoại lệ thay thế | Khi điều kiện ngoại lệ thỏa, nghĩa vụ gốc được thay bằng nghĩa vụ khác |
| Ngoại lệ một phần | Ngoại lệ chỉ loại trừ một phần (ví dụ một loại thu nhập); nghĩa vụ gốc vẫn được xét, nghĩa vụ ngoại lệ áp dụng cho phần đó |
| Hỏi bổ sung | Câu hỏi gửi người đầu mối khi S9 thiếu dữ kiện hồ sơ; cũng là cách duy nhất hỏi các trường phần 2 của hồ sơ (§9.2) |
| Dẫn chiếu treo | Dẫn chiếu tới văn bản chưa có trong thư viện; hai loại: đã ban hành chưa nạp, chưa ban hành |
| Hợp nhất văn bản | Ghép văn bản gốc với các văn bản sửa đổi để có nội dung đang có hiệu lực |
| Kiểm trích dẫn nguyên văn | Kiểm đoạn trích của đề xuất có xuất hiện đúng trong điều được nêu |
| Ràng buộc vai | Mỗi vai trong khung deontic chỉ nhận thực thể đúng loại |
| Người đầu mối | Người của doanh nghiệp duyệt việc trước khi giao và trả lời câu hỏi bổ sung |
| Diagnostic | Một dòng kết quả: 1 nghĩa vụ × 1 phòng ban × 1 doanh nghiệp |
| Δ | Số tập nghĩa vụ "áp dụng" khác nhau mà hệ sinh ra trên một tập hồ sơ |
| D(S) | Tỉ lệ nghĩa vụ kết luận được chỉ bằng các trường hồ sơ S |

---

## Phụ lục C. Nguồn

Tài liệu nội bộ
- `UNDERSTANDING.md` — báo cáo đọc hiểu codebase, repo `main@9c62ff2`, ngày 08/11/2026.
- `nexora-pipeline-cai-tien.html` — sơ đồ pipeline 10 giai đoạn, ngày 05/11/2026.
- Sườn báo cáo đồ án MIS (Google Docs), bản ngày 08/11/2026.

Văn bản pháp luật (file nhóm cung cấp — bản gốc)
- Luật Doanh nghiệp 59/2020/QH14.
- Luật Thuế thu nhập doanh nghiệp 67/2025/QH15.
- Thông tư 77/2025/TT-BTC.

Văn bản sửa đổi và văn bản hướng dẫn (tra cứu ngày 08/11/2026)
- Luật 76/2025/QH15 sửa đổi Luật Doanh nghiệp: https://thuvienphapluat.vn/van-ban/Doanh-nghiep/Luat-Doanh-nghiep-sua-doi-2025-so-76-2025-QH15-659899.aspx
- Tóm tắt điểm mới Luật 76/2025/QH15: https://lsvn.vn/nhung-diem-moi-tai-luat-sua-doi-luat-doanh-nghiep-co-hieu-luc-tu-01-7-2025-a159727.html
- Luật 09/2026/QH16 sửa đổi Luật Thuế TNCN, GTGT, TNDN, TTĐB: https://ketoanthienung.net/luat-so-09-2026-qh16-sua-doi-luat-thue-tncn-gtgt-tndn.htm
- Tin Quốc hội thông qua Luật sửa đổi bốn luật thuế, 24/4/2026: https://thitruongtaichinhtiente.vn/quoc-hoi-thong-qua-luat-sua-doi-4-luat-ve-thue-nang-muc-doanh-thu-mien-thue-82427.html
- Hiệu lực các quy định về ngưỡng doanh thu từ 01/01/2026: https://thoibaotaichinhvietnam.vn/chinh-phu-duoc-quyet-dinh-nguong-doanh-thu-mien-thue-du-kien-1-ty-dongnam-196307.html
- Thông tư 20/2026/TT-BTC và Nghị định 320/2025/NĐ-CP hướng dẫn Luật Thuế TNDN: https://thuvienphapluat.vn/documents/law.aspx?id=U%3DpjeU5UTTTm

Tài liệu học thuật dẫn trong §9.1
- Hart, H. L. A. (1961). *The Concept of Law*. Oxford University Press.
- Kaplow, L. (1992). Rules versus standards: An economic analysis. *Duke Law Journal, 42*(3), 557–629.
- Valacich, J., Schneider, C., & Hashim, M. (2023). *Information Systems Today: Managing in the Digital World* (9th ed., Global ed.). Pearson.

---

## Nhật ký thay đổi thiết kế

Từ 09/11/2026, `docs/mis/HE_THONG_DA_CHOT.md` trong repo là bản chuẩn duy nhất. Mỗi thay đổi ghi ngày, nội dung, mục bị sửa, lý do.

### 09/11/2026 — phiên bản 1.1

| # | Thay đổi | Mục sửa | Lý do |
|---|---|---|---|
| 1 | **Ngoại lệ một phần** (Q1): thêm cờ `chi_mot_phan` trên cạnh ngoại lệ. Ngoại lệ một phần không bác bỏ nghĩa vụ gốc; khi điều kiện thỏa, nghĩa vụ ngoại lệ (X3 — TNDN Đ18 k3) áp dụng thêm cho phần thu nhập đó. Bổ sung thứ tự xét giữa nhiều ngoại lệ; mỗi cặp DN × nghĩa vụ một kết luận. Giữ nguyên kết luận §10.4, thêm ghi chú cách hệ ghi các ô | §8 (lưu đồ + thứ tự xét), §10.2 (X3, thêm K4), §10.4 (ghi chú), §12 #3, Phụ lục B | Đ18 k3 loại trừ loại thu nhập, không loại trừ doanh nghiệp. Bản 1 để §8 (bác bỏ → không áp dụng) mâu thuẫn với §10.4 |
| 2 | **Phòng "Hành chính"** (Q2): không thêm mã phòng ban; trong ví dụ gắn `van_hanh`. L1, L2 gợi ý `ban_giam_doc`, `van_hanh` | §10.1, §10.2, §10.4 | "Hành chính" không có trong 8 mã `slug_phong_ban` |
| 3 | **Nghĩa vụ không có phòng nhận** (Q3): DN không có phòng khớp và không có Ban giám đốc → tạo dòng chưa gắn phòng ban, người đầu mối chọn khi duyệt | §6.2, §12 #5 | Bản 1 (và code) bỏ rơi kết luận trong trường hợp này |
| 4 | **Nạp lại sang CSDL mới** (Q4): chỉ nạp lại đề xuất cũ của Luật 108 (9 điều), ở `cho_duyet`. Không nạp TT 77, Luật 109 | §2.1, §14.1 #2, #8 | So sánh trước / sau dùng cùng bộ đề xuất LLM; TT 77 chỉ là dữ liệu trước can thiệp |
| 5 | **Hạn cụ thể** (Q5): sang P1. P0 hiển thị nguyên văn thời hạn trong luật + ngày sự kiện, không tự tính ngày | §6.2, §10.4 (ghi chú), §14.2 | Không có điều kiện thời hạn máy đọc trong §12; không kịp hạn |
| 6 | **VSIC, niêm yết** (Q6): bỏ VSIC khỏi P0. "Niêm yết" chỉ giữ nếu LDN Đ31 k1 (sửa đổi 2025) nằm trong tập quy định được chọn; chỉ hiện với công ty cổ phần | §9.2 | Nguyên tắc 1 của §9.2: không quy định C1–C3 nào trong tập đang xét dùng VSIC |
| 7 | **Số liệu trước can thiệp:** báo cáo dùng Δ = 2 (tính lại trên thư viện ngày chụp), ghi chú Δ = 4 trong kết quả đã lưu và lý do (Luật 109). "20 + 5" sửa thành "18 + 5". Thêm rủi ro Luật 109 ở `draft` nhưng có nghĩa vụ đã duyệt | §5 (dòng Hồ sơ), §13.1, §13.3 | Chụp lại bằng script ngày 09/11 (`research/baseline/SUMMARY.md`) |
| 8 | **Phạm vi Luật Quản lý thuế** (thay đổi 1): nạp **toàn văn** Luật 108/2025/QH15 (hiệu lực 01/7/2026, thay Luật 38/2019/QH14), không chỉ 9 điều. **Câu hỏi mở:** có nạp NĐ 252/2026/NĐ-CP và TT 90/2026/TT-BTC không; nếu không, nghĩa vụ dẫn chiếu sang đó là C5 → cần bổ sung, `thu_vien_chua_du` | §2.1, §2.2, §14.1 #2, Phụ lục A (I.5) | Thủ tục khai, nộp có nhiều dẫn chiếu nội bộ; nạp rời từng điều làm S4 không nối được |
| 9 | **Hồ sơ doanh nghiệp** (thay đổi 2): thay §9.2 — bảy nguyên tắc (chỉ hỏi trường quy định C1–C3 đã duyệt dùng; hỏi dữ kiện không hỏi kết luận; không hỏi T4; hỏi khoảng tại ngưỡng; hỏi có/không về sự kiện; hiện điều khoản; "Không chắc" và "Không muốn trả lời" → null, lưu riêng lý do). Phần 1 hỏi khi đăng ký; phần 2 chỉ hỏi qua hỏi bổ sung khi S9 cần. Trường "ứng viên" chốt sau khi nạp toàn văn Luật 108 và gán mã | §5 (dòng Hồ sơ), §9.2, §10.1, §12 #7, §14.1 #7, §14.4 (đo hai thời điểm, tỉ lệ từ chối theo câu), Phụ lục A (VIII.5), Phụ lục B | Giảm câu hỏi nhạy cảm lúc đăng ký; đo được hồ sơ nào thiếu vì doanh nghiệp không biết hay không muốn trả lời |
| 10 | **NĐ 252/2026/NĐ-CP, TT 90/2026/TT-BTC** (Q-C): không nạp trong MVP. Nghĩa vụ Luật 108 dẫn chiếu sang đó → C5, `thu_vien_chua_du`. Bỏ khỏi P0 hai trường hồ sơ ứng viên "kỳ khai thuế tháng / quý" và "có chi nhánh, văn phòng đại diện, địa điểm kinh doanh", trừ khi một điều Luật 108 đã duyệt dùng tới | §2.1, §9.2 (phần 1 + ghi chú), §14.3, Phụ lục A (I.5) | Không kịp hạn; trường hồ sơ chỉ có khi quy định C1–C3 đã duyệt dùng (§9.2 nguyên tắc 1) |
| 11 | **Thứ tự trích xuất và duyệt Luật 108** (Q-B): cố định trong `docs/mis/UU_TIEN_LUAT_108.md`, xếp theo tiêu chí §2.2, commit trước khi trích xuất, không đổi theo độ dễ duyệt. Điều chưa duyệt đến hết 14/11 nằm ngoài thư viện đo | §2.2, §14.3 | Luật 108 toàn văn ước khoảng 53 điều; không kịp duyệt hết. Thứ tự cố định để phần được đo không bị chọn theo độ dễ |
| 12 | **Cạnh có trạng thái duyệt riêng**: mọi cạnh tạo ra ở `cho_duyet`; cạnh LLM đề xuất duyệt cùng entity nguồn; cạnh ngoại lệ chuyên viên thêm duyệt qua `approve_relationship` với tài khoản thật. S9 chỉ dùng cạnh đã duyệt; cạnh chờ duyệt = chưa xác nhận | §12 #3 | Bản 1 không có trạng thái duyệt cho cạnh: cạnh thêm tay sau khi hai đầu đã duyệt có hiệu lực ngay, trái ranh giới "mọi mục vào thư viện qua người duyệt" (§4 điểm 2) |
| 13 | **Quy ước gán mã và đo** (chốt cùng Q-A): điều kiện của X3 (TNDN Đ18 k3) gồm ngưỡng doanh thu ≤ 50 tỷ; tỉ lệ "cần bổ sung" đo ở hai thời điểm (sau đăng ký, sau hỏi bổ sung) | §9.2 ghi chú, §14.4 | Câu hỏi nhóm thu nhập không hiện khi doanh thu > 50 tỷ; thiếu ngưỡng thì X3 ra `ho_so_thieu` thay vì "không áp dụng" |
| 14 | **Hai người cho cạnh ngoại lệ** (Q-D): người duyệt cạnh do chuyên viên thêm phải khác người tạo cạnh; ép ở CSDL trong `approve_relationship`. Nhóm có ít nhất hai tài khoản chuyên viên | §12 #3 | Cạnh ngoại lệ quyết định nghĩa vụ nào bị bác bỏ / thay thế mà không có trích xuất LLM làm đề xuất ban đầu — người thứ hai là lần kiểm duy nhất |
| 15 | **Chỉ số "thời gian duyệt mỗi entity"** (Q-E): đo tự động từ `approvals`; bấm giờ tay 20 entity sáng 13/11 để đối chiếu và tính lại định mức giờ công; chủ repo quyết Luật 108 duyệt tới bậc nào theo số đo đó | §14.4 | Định mức 2,5 phút / entity chưa có số đo; quyết định phạm vi duyệt Luật 108 phụ thuộc vào nó |

### 10/11/2026

| # | Thay đổi | Mục sửa | Lý do |
|---|---|---|---|
| 16 | **Đính chính dữ liệu trước can thiệp:** Nexora Technology là doanh nghiệp ảo chủ repo tạo để trình diễn, không phải người dùng thật. Trước can thiệp hệ chưa có người dùng thật | §13.4 #6 | Chủ repo đính chính 10/11 |

### 16/11/2026

| # | Thay đổi | Mục sửa | Lý do |
|---|---|---|---|
| 17 | **Tiêu chí phụ trong bậc của thứ tự ưu tiên Luật 108 (phương án B):** trong cùng bậc, điều có ít nhất một câu đặt "phải / có trách nhiệm / có nghĩa vụ" lên người nộp thuế không giới hạn là cá nhân / hộ, hoặc lên tổ chức là người nộp thuế theo Luật 108 Đ2 k1 (nhóm 1), xếp trước các điều còn lại (nhóm 2); trong nhóm, số điều tăng dần. Viết thành câu trước khi xếp lại, áp máy móc, khóa từ 16/11 — không chỉnh tiêu chí sau khi thấy kết quả. Kết quả lệch 4 điều so với danh sách xếp bằng mắt 11/11 (Đ13, Đ21 lên; Đ25, Đ45 xuống) — giữ kết quả theo câu chữ | §2.2; `UU_TIEN_LUAT_108.md` §3, §5.2, §5.4, §8 | Chủ repo quyết 16/11. Quy tắc khóa ở `UU_TIEN_LUAT_108.md` §4 cấm xếp theo độ **dễ duyệt / dễ trích xuất**; tiêu chí B là **ai mang nghĩa vụ** — thuộc tính của văn bản, khớp cơ sở đã tuyên bố của danh sách (mức độ quan trọng với SME). Số điều là thứ tự nội bộ của văn bản, không liên quan mức quan trọng với SME. Cùng ngày, đường cắt MVP chốt ở bậc 0 (điểm cắt §14.1 áp dụng): thứ tự bậc 1–2 chỉ còn là thứ tự công bố cho phần ngoài MVP |

### 21/11/2026

| # | Thay đổi | Mục sửa | Lý do |
|---|---|---|---|
| 18 | **Quy tắc từ chối entity khi duyệt thư viện — 5 nhóm, mỗi nhóm một câu chuẩn gõ đầu ghi chú:** `NN-CT` "Chủ thể là cơ quan nhà nước hoặc công chức"; `NN-NV` "Nghĩa vụ do cơ quan nhà nước hoặc công chức mang"; `GQ` "Điều khoản giao Chính phủ hoặc Bộ trưởng quy định"; `DV` "Entity điều kiện không còn nghĩa vụ nguồn"; `TX` "Lỗi trích xuất". Phép thử với hành vi bị cấm (Luật 108 Điều 8): "một công ty có thể làm việc này không?" — được thì giữ, phạm vi theo văn bản. Áp dụng cho mọi văn bản nạp sau (TNDN, LDN) | §4 (S7); `research/phat-hien/CAN_THIEP_KHONG_VET.md` §6; `scripts/research/do-duyet-lib.mjs` `DAU_CAU_CHUAN` | Chốt giữa lượt duyệt 17/11 (Luật 108), ghi lại 21/11 theo yêu cầu chủ repo. Đo trên lượt đó: 36 từ chối, sai / thiếu nhóm 4/35, 0/36 có tiền tố `[mã]` — quy ước gõ tay, hệ không ép |
| 19 | **Từ điển hồ sơ chốt 9 trường (v1), form sinh lúc chạy từ thư viện đã duyệt — không chốt danh sách câu hỏi.** Phần 1: `loai_hinh_doanh_nghiep` (tnhh_1tv / tnhh_2tv_tro_len / co_phan / hop_danh / tu_nhan), `niem_yet` (chỉ CTCP), `phuong_phap_tinh_thue_tndn`, `ky_tinh_thue_tndn`. Phần 2: `khoang_doanh_thu_ky_truoc` (≤ 3 tỷ / > 3–50 tỷ / > 50 tỷ / chưa có kỳ trước), `nhom_thu_nhap_tndn_d18k3` (a / b / c), `doi_thong_tin_dang_ky` (+ ngày), `doi_co_dong_ndt_nuoc_ngoai` (+ ngày, chỉ CTCP), `chuyen_nhuong_von` (+ ngày). Điều kiện máy đọc (C1–C3) **chỉ** dùng trường trong từ điển; cần trường khác → gán C6 và ghi tên trường cần vào `entities.truong_ngoai_tu_dien` (migration 010); không thêm trường sau ngày chốt. `do:sau` đếm số C6 loại này theo văn bản (đo độ phủ của mô hình dữ liệu cố định lên bộ luật; nối với phát hiện "điều kiện rỗng nghĩa"). Trường cũ `loai_hinh_kinh_doanh` giữ, chỉ đọc: 5 điều kiện C2 đã duyệt, đã khóa của Luật 108 dùng nó | §9.2; PLAN.md HS0, HS1, HS2 | Chủ repo chốt 21/11. Mã trường là bản v1 do trợ lý đặt theo §9.2 — sửa tên được tới khi migration 010 áp lên MIS |
| 20 | **Phạm vi LDN / TNDN theo khả năng phân biệt doanh nghiệp, không theo độ phủ văn bản** (thay đoạn "chọn 25–40 quy định" ở §2.2): TNDN 16 điều (bỏ Đ1, Đ6, Đ19, Đ20); LDN phần áp dụng mọi loại hình 51 điều (Đ7–16, chương II trừ Đ27–29, 33, chương IX trừ Đ214); LDN chương III (TNHH, 42 điều) **chờ** danh sách loại hình của SME thử nghiệm; bỏ chương V (CTCP, 66 điều). Thứ tự: TNDN → LDN phần chung → chương III. **Văn bản nạp là văn bản hợp nhất chính thức, không hợp nhất tay:** LDN — 67/VBHN-VPQH (Công báo 31/8/2025, đã gộp Luật 76/2025/QH15); TNDN — 113/VBHN-VPQH (Văn phòng Quốc hội 20/5/2026, Công báo số 303 ngày 02/6/2026). Lưu ý trùng số: 67/VBHN-VPQH (LDN) khác Luật 67/2025/QH15 (TNDN) | §2.2, §2.3; CLAUDE.md §2 | Chủ repo chốt 21/11: mục tiêu là doanh nghiệp thử thật. Khi nhận file: kiểm phần căn cứ của VBHN LDN có liệt kê Luật 03/2022/QH15 và 76/2025/QH15; VBHN TNDN có Luật 09/2026/QH16 (khoản 14a Điều 4). Thiếu → báo, không tự hợp nhất |
| 21 | **Mốc mới: 19/12/2026 hệ thống chạy end-to-end với 2 luật mới và form chốt.** Bỏ mốc code freeze 19/11 và quyết định dừng code 16/11 (phương án 1 của điểm cắt). **Bật Luật 108 sang `active` là bước có điều kiện:** chỉ sau khi S9 viết lại xong và bộ hồi quy A/B/C xanh — bật sớm thì S9 bản tháng 10 (đang lỗi: `null` = áp dụng mọi DN, không ngoại lệ) đọc thư viện mới và sinh kết luận sai. Người duyệt thứ hai (duyệt cạnh ngoại lệ, người duyệt ≠ người tạo) | §2.4, §14.1; CLAUDE.md §8; PLAN.md §0.4 | Chủ repo chốt 21/11. Phần nghiên cứu đã đo xong (KHUNG_TRUOC_SAU §9) |
| 22 | **Phân luồng duyệt sau X1, trước khi mở màn duyệt** (`lib/pipeline/phanLuong.ts`, `phan-luong-v1`): luồng A (cơ học) chỉ chứa mục **nhiều khả năng bị từ chối**, nhận dạng theo mẫu; luồng B (chuyên môn) gồm mọi mục còn lại, kể cả mọi mục mà quyết định là ghi vào thư viện; không chắc → B. Thời hạn, đối tượng → B. Phân luồng chỉ định tuyến, không quyết thay; màn duyệt không hiện luật đã khớp, không gợi ý mã nhóm. **Luồng là quyền ở DB** (migration 010): tài khoản cơ học chỉ thao tác mục ở A, chỉ chuyển A → B (có vết), không bao giờ B → A; kiểm trong `approve_entity` và hàm chuyển luồng; thao tác sai luồng bị từ chối **và ghi một dòng** (đếm số lần DB chặn). Van an toàn: ba câu có / không ở `research/bao-cao/PHAN_LUONG.md` §1. Bộ lọc đóng băng theo phiên bản trước mỗi văn bản mới | §4 (S7); PLAN §0.4 | Chủ repo chốt 21/11: 4 người duyệt, 2 có nền pháp lý (chủ repo, Huyền Anh). Lý do đưa thời hạn / đối tượng sang B là **bán kính ảnh hưởng** — duyệt kéo theo cạnh LLM và khóa vĩnh viễn (migration 008) — không phải độ khó. Đo: `PHAN_LUONG.md` §3–§5 |
| 23 | **Cổng quản trị do người bật, không do AI bật:** khi đủ ba điều kiện (S9 mới đã merge, A/B/C xanh, `doiXung` xanh), Claude Code báo "đủ ba điều kiện, sẵn sàng bật"; chủ repo tự chuyển văn bản sang `active`. Áp dụng cho Luật 108, TNDN, LDN. **Nhóm từ chối chọn từ danh sách** (DB ép giá trị thuộc 5 nhóm #18), thay quy ước gõ tay | §14.1; CLAUDE.md §8; KHUNG_TRUOC_SAU §10 | Chủ repo chốt 21/11: để AI tự xác nhận cổng đã thỏa rồi tự hành động theo xác nhận của chính nó là đúng mẫu hành vi bài đang phê phán. Danh sách chọn: quy ước gõ tay sai / thiếu 4/35 (lượt 17/11) |

### 23/11/2026

| # | Thay đổi | Mục sửa | Lý do |
|---|---|---|---|
| 24 | **Đổi phạm vi: output cuối là báo cáo + MVP + pitch ngày 27/12; một doanh nghiệp test.** DỪNG: nạp toàn bộ TNDN và toàn bộ LDN (thay #20 phần phạm vi); E2 chuyên gia đọc lại mỗi luật (thay bằng **một phiên duy nhất: kế toán của doanh nghiệp test soát 20 mục**, KHUNG_TRUOC_SAU §10); tuyển thêm người duyệt (chỉ chủ repo + Huyền Anh; **Huyền Anh không có đào tạo pháp lý** — đính chính #22); bộ lọc v2 (**`phan-luong-v1` đóng băng vĩnh viễn**). GIỮ: migration 010 phân quyền luồng ở DB (phép đếm thao tác sai luồng là phát hiện). LÀM theo thứ tự: (1) **lát TNDN ~30 entity**, chọn theo **một** tiêu chí — điều kiện có phân biệt được hồ sơ theo 9 trường của #19 hay không — tiêu chí viết ra file **trước** khi lọc (`docs/mis/LAT_TNDN.md`); lát này vừa cho S9 điều kiện thật, vừa là phép đo **ngoài mẫu** của `phan-luong-v1`; (2) S9 / S10 tất định, ba trạng thái, không LLM; (3) form hồ sơ 9 trường; (4) cổng chọn lát: chạy 2 hồ sơ (doanh thu 2 tỷ / 80 tỷ), số nghĩa vụ có kết luận khác nhau = 0 → lát chọn sai, chọn lại. LDN để cuối, chỉ làm nếu xong hết trước 10/12. Cạnh ngoại lệ TNDN Đ18 do Huyền Anh duyệt | §2.2, §2.4; CLAUDE.md §2, §8; PLAN §0.5; KHUNG_TRUOC_SAU §10; PHAN_LUONG §4 | Chủ repo chốt 23/11: nạp thêm luật không tạo thêm phát hiện, chỉ thêm khối lượng; bảy phát hiện đo trên Luật 108 là toàn bộ đóng góp nghiên cứu |

### 2/12/2026

| # | Thay đổi | Mục sửa | Lý do |
|---|---|---|---|
| 25 | **(a)** Duyệt chiều kéo ngược của lát TNDN, **chỉ cho Đ10 k1 và Đ11 k1**: sửa **sau khi** xem kết quả chạy thử. **(b)** Đ4 k14a để ngoài lát (C5), viết thành phát hiện. **(c)** Huyền Anh **không** nhận vai cơ học; E3 không đo được, phân luồng chỉ mô tả là ràng buộc đã cài và test được. **(d)** 20 mục của phiên kế toán = 20 kết luận S9, chốt trước buổi gặp, có mục "cần bổ sung". **(e) Hạn chế đã biết, không vá:** `approve_relationship` **không kiểm luồng**, nên một tài khoản cơ học (nếu có) vẫn duyệt được cạnh, tức ghi vào thư viện, trái nguyên tắc luồng A ở #22. Hiện không gán vai cơ học cho ai nên không ai bị ảnh hưởng; **phải vá trước khi gán vai cơ học đầu tiên** | LAT_TNDN §4, §6, §7; KHUNG_TRUOC_SAU §10, §10.1, §11 | Chủ repo chốt: (a) thiếu Đ10 k1 thì hồ sơ 80 tỷ không có kết luận thuế suất; (c) người duyệt phần chuyên môn mang vai cơ học là mâu thuẫn, và số 0 khi không ai bị giới hạn không phải bằng chứng |
| 26 | **Văn bản TNDN chính thức:** VBHN 113/VBHN-VPQH ngày **20/5/2026** (Công báo số 303 ngày 02/6/2026), `research/van-ban/vbhn-113-tndn.txt`. Số VBHN đánh lại mỗi năm: 113/VBHN-VPQH năm 2025 là Luật Thương mại. Nạp MIS với `so_hieu` = 113/VBHN-VPQH, `ngay_hieu_luc` = 2025-10-01 (Đ19 k1), `draft`. Chunk chỉ chứa đơn vị trong lát, không cả Điều. X1 chạy bằng khóa service của MIS (máy chạy không có phiên chuyên viên) → `pipeline_runs.nguoi_chay_id` null; entity và cạnh ở `cho_duyet` | §2.1; LAT_TNDN §6.1; PLAN §1.5 | Chủ repo giao 2/12: nạp + X1 trong đêm để sáng 3/12 có hàng chờ duyệt |
| 27 | **(a) S9 kết luận trên cả `muc_thue`** (phương án b, migration 011): giữ nguyên loại LLM trả về. Mức thuế không giao phòng, không soạn việc, không đếm là nghĩa vụ; dòng `diagnostics` luôn chưa gắn phòng. `mien_giam` (Đ18 k3) chưa vào. Làm kèm **R1**: nghĩa vụ không có phòng nhận → dòng "chưa gắn phòng". **(b) Siết bước 5 của S9:** chuyên viên xác nhận "có điều kiện" mà chỉ có chủ thể C0 nối vào → `thu_vien_chua_du`, không phải áp dụng mọi DN. **(c) Từ điển:** hỏi lại `loai_hinh_kinh_doanh` ở phần 1 (5 điều kiện đã khóa, nối với **10** nghĩa vụ Luật 108), không cho dùng trong điều kiện mới; bỏ lựa chọn `chua_co_ky_truoc`; nhãn câu doanh thu và nhóm thu nhập chép nguyên văn. **(d) Quy tắc:** mọi diễn giải luật phải đối chiếu nguyên văn trước khi vào `BO_CAU_HOI.md` hoặc báo cáo | §8, §9.2; CLAUDE.md §5, §7; KHUNG §10.2; LAT_TNDN §5 | Chủ repo 2/12: "Thuế suất 15% áp dụng đối với doanh nghiệp…" không phải hành vi; đổi loại để engine chạy được là ghi phân loại sai, vĩnh viễn. (b) phát hiện khi soạn hướng dẫn duyệt Đ5 k1 |
| 28 | **(a)** Cổng 2 tỷ / 80 tỷ: giữ thước đo "nghĩa vụ khác nhau" làm kết quả chính; "kết luận khác nhau" là thước phụ, hậu nghiệm. **(b)** TNDN Đ18 k3 để ngoài đợt này (giới hạn của X1). **(c)** Form còn 4 trường hỏi được; 6 trường khác `phan` = null (migration 011). **(d)** Cạnh ngoại lệ: chủ repo tạo, Huyền Anh duyệt; làm ô tạo cạnh **sau** phiên 3/12. Cạnh cần nếu bật Đ10: **Đ18 k4 → Đ10 k2, k3** (bác bỏ) và **Đ10 k2, k3 → Đ10 k1** (thay thế); trước đó phải bỏ cạnh X1 nối Đ18 k4 vào chủ thể "nộp thuế theo phương pháp kê khai". **(e)** Quy tắc viết câu hỏi: `BO_CAU_HOI.md` §0 | LAT_TNDN §5; KHUNG §10.2–10.3, §12, §13; BO_CAU_HOI §0 | Chủ repo 2/12: đổi thước đo sau khi thấy kết quả xấu là đúng thứ việc định trước ra đời để chặn |
| 29 | **Cổng cứng trước khi doanh nghiệp thật nhận kết quả:** hai cạnh bác bỏ Đ18 k4 → Đ10 k2, k3 đã duyệt, và cạnh X1 nối nhầm Đ18 k4 vào chủ thể "kê khai" đã bỏ. Đến 7/12 chưa đủ thì lùi ngày gửi, không gửi kèm cảnh báo. Migration 011 thêm: grant tường minh `entity_du_dieu_kien_duyet`, revoke `kiem_tra_diagnostic`, guard quét cả điều kiện | PLAN §0.5; KHUNG §10.2e; BO_CAU_HOI §2 | Chủ repo 2/12: kết luận "áp dụng 15%" sai cho công ty con là lời khuyên thuế sai |
| 30 | **(a) TNDN Đ18 k1 gán C6, không C2**, vào cổng cứng. Sửa ví dụ ở §9.1 (trước đây lấy chính Đ18 k1 làm ví dụ C2). Căn cứ trong bộ mã hiện có: điều kiện còn đòi "thực hiện chế độ kế toán, hóa đơn, chứng từ", trường ngoài từ điển → C6 + `truong_ngoai_tu_dien` theo #19. **(b) Không thêm quy tắc "điều kiện cần mà chưa đủ thì không gán mã máy đọc".** Mã C0–C7 nói máy đọc được **một** điều kiện hay không, không nói các điều kiện đã đủ chưa; và quy tắc đó áp vào Đ10 k2 ("việc xác định tổng doanh thu … theo quy định của Chính phủ", ngoại lệ ở Đ18 k4) sẽ xóa luôn câu doanh thu. **(c)** Cổng cứng chặn việc cho doanh nghiệp **xem kết quả**, không chặn gửi câu hỏi. **(d)** Phiên kế toán: `PHIEN_KE_TOAN.md`, sớm nhất 7/12, hạn 9/12 | §9.1; PLAN §0.5; PHIEN_KE_TOAN; KHUNG §10.1 | Chủ repo 2/12 |
| 31 | **(a) Không chờ doanh nghiệp.** Nhóm chưa liên hệ được; hệ chạy end-to-end và demo trên hồ sơ mẫu `…0003`. Doanh nghiệp thật, phiên kế toán là điểm cộng; báo cáo viết để đứng được khi không có. **(b) Cổng cứng** chặn mọi người ngoài nhóm xem kết luận, gồm ban giám khảo. **(c)** Đính chính: đề xuất từ chối cả hai điều kiện của Đ10 k1 là sai; giữ điều kiện "ưu đãi Điều 13" (C6). Số mức thuế đổi theo doanh thu là 2, không phải 3. **(d)** Loại cạnh LLM sai bằng "sửa rồi từ chối", không xóa | PLAN §0.5; PHIEN_KE_TOAN; KHUNG §10, §10.1; BO_CAU_HOI §2 | Chủ repo 2/12 (a, b); trợ lý phát hiện khi chọn hồ sơ demo (c, d); chủ repo xác nhận c vào cổng 2/12 |
| 32 | **Danh sách phát hiện chính thức** dựng từ repo: `research/bao-cao/DANH_SACH_PHAT_HIEN.md` (9 đo được, 12 quan sát, 6 hạn chế). Bỏ cách nói "bảy phát hiện". Ba ca Đ18 k4, Đ18 k1, Đ10 k1 gộp thành một mục (Q6); 16/20 không dùng làm số đỡ. Lời dẫn demo: `LOI_DAN_DEMO.md` | — | Chủ repo 2/12: con số bảy là đếm miệng ngày 23/11 |
| 33 | **Lĩnh vực DN theo dõi mà thư viện chưa có văn bản `active`: màn hình phải nói ra**, với mọi lĩnh vực và mọi hồ sơ, vĩnh viễn. Câu chữ nêu thư viện thiếu, không phải doanh nghiệp không có nghĩa vụ. Không sửa đầu vào của hồ sơ demo cho khớp năng lực hệ. Đ4 (18/25) là số nổi bật của báo cáo | §6; PLAN §0.5 bước 4; DANH_SACH_PHAT_HIEN §0 | Chủ repo 2/12: im lặng bị đọc sai theo hướng nguy hiểm |
| 34 | **Ngày thuyết trình / demo là 25/12/2026**, không phải 27/12 (thay ngày ở #24). Báo cáo vẫn nộp 23/12. Đóng băng thư viện sau phiên mở rộng Đ5 k1 + chụp gd3 (tối 14/12 hoặc sáng 15/12) | CLAUDE.md §8; PLAN.md §0.5; KE_HOACH_9-14_12.md | Chủ repo 14/12 |
