# Biên nhận tiếp nhận của Orchestrator

> **BLUF:** ghi trạng thái READY/BLOCKED/NEEDS_OWNER_REVIEW và lý do chính trước; sau đó cung cấp bằng chứng. Áp dụng Tinh-gọn-mạnh, nhưng không bỏ SHA, path, conflict, quyền hoặc evidence.

## Thông tin chung

- Handoff ID: `<handoff-id>`
- Product ID: `<product-id>`
- Thời điểm tiếp nhận: `<ISO-8601>`
- Repository chuẩn: `<owner/repo>`
- Repository intake: `<owner/repo>`
- Branch nguồn: `<branch>`
- Commit SHA nguồn đã quan sát: `<full-sha>`
- Commit SHA nền của repository chuẩn: `<full-sha>`
- Trạng thái tiếp nhận: `READY_FOR_ORCHESTRATION | BLOCKED | NEEDS_OWNER_REVIEW`

## 1. Xác minh gói bàn giao

| Kiểm tra | Kết quả | Bằng chứng |
|---|---|---|
| Product Brief tồn tại và đã được duyệt | PASS / FAIL | ... |
| Báo cáo AI Studio tồn tại | PASS / FAIL | ... |
| Manifest hợp lệ | PASS / FAIL | ... |
| Đã xác định repository/branch/SHA nguồn | PASS / FAIL | ... |
| Đã rà soát sai lệch kiến trúc | PASS / FAIL | ... |
| Quét secret | PASS / FAIL / UNVERIFIED | ... |
| Đã rà soát thay đổi tệp và xung đột | PASS / FAIL | ... |
| Các tuyên bố test có bằng chứng | PASS / FAIL | ... |
| Nội dung bàn giao đã được rà soát quyền công bố và loại bỏ dữ liệu nhạy cảm | PASS / FAIL | ... |

## 2. Quyết định nhập

- Có cần nhập không: `YES | NO`
- Branch nhập: `<branch>`
- Worktree: `<path>`
- Tệp được chấp nhận:
  - ...
- Tệp bị loại:
  - ...
- Danh sách ghi đè/xung đột:
  - ...
- Pull Request: `<url hoặc pending>`

Không tự động ghi đè tệp chuẩn đang xung đột. Dừng và yêu cầu Product Owner quyết định khi việc ghi đè còn mơ hồ.

## 3. Kết quả AI Planner

Ghi goal/next action, task breakdown, provider/model, lý do lựa chọn và fallback; nêu dependency/blocker có ảnh hưởng.

| Task ID | Task | Provider/model được giao | Worktree/branch | Trạng thái |
|---|---|---|---|---|
| ... | ... | ... | ... | READY / IN_PROGRESS / BLOCKED |

## 4. Kiểm soát tài nguyên và chi phí

- Có dùng suy luận model cục bộ: `NO` theo mặc định.
- Số coding agent chạy đồng thời: `1` theo mặc định.
- Lời gọi provider/model: ...
- Metadata token/chi phí: ...
- Có chạm giới hạn quota/chi phí: ...
- Có dùng phương án dự phòng: ...

## 5. Trở ngại và quyết định cần Product Owner

Chỉ nêu quyết định cần PO, kèm tác động, deadline và phương án đề xuất. Không xin duyệt thao tác thường ngày, reversible và low-risk.

## 6. Điểm lưu tiếp theo

Nêu sản phẩm bàn giao có thể xác minh tiếp theo và bằng chứng cần có trước khi review.
