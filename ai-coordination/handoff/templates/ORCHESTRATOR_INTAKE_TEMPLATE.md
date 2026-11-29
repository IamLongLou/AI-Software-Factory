# Biên nhận tiếp nhận của Orchestrator

## Thông tin chung

- Handoff ID: \`<handoff-id>\`
- Product ID: \`<product-id>\`
- Thời điểm tiếp nhận: \`<ISO-8601>\`
- Repository chuẩn: \`<owner/repo>\`
- Repository intake: \`<owner/repo>\`
- Branch nguồn: \`<branch>\`
- Commit SHA nguồn đã quan sát: \`<full-sha>\`
- Commit SHA nền của repository chuẩn: \`<full-sha>\`
- Trạng thái tiếp nhận: \`READY_FOR_ORCHESTRATION | BLOCKED | NEEDS_OWNER_REVIEW\`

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
| Không có transcript/prompt nội bộ hoặc dữ liệu riêng tư trong artifact Public | PASS / FAIL | ... |

## 2. Quyết định nhập

- Có cần nhập không: \`YES | NO\`
- Branch nhập: \`<branch>\`
- Worktree: \`<path>\`
- Tệp được chấp nhận:
  - ...
- Tệp bị loại:
  - ...
- Danh sách ghi đè/xung đột:
  - ...
- Pull Request: \`<url hoặc pending>\`

Không tự động ghi đè tệp chuẩn đang xung đột. Dừng và yêu cầu Product Owner quyết định khi việc ghi đè còn mơ hồ.

## 3. Kết quả AI Planner

Ghi mục tiêu tiếp theo do Product Owner giao, phân rã task, provider/model được chọn, lý do lựa chọn và phương án dự phòng.

| Task ID | Task | Provider/model được giao | Worktree/branch | Trạng thái |
|---|---|---|---|---|
| ... | ... | ... | ... | READY / IN_PROGRESS / BLOCKED |

## 4. Kiểm soát tài nguyên và chi phí

- Có dùng suy luận model cục bộ: \`NO\` theo mặc định.
- Số coding agent chạy đồng thời: \`1\` theo mặc định.
- Lời gọi provider/model: ...
- Metadata token/chi phí: ...
- Có chạm giới hạn quota/chi phí: ...
- Có dùng phương án dự phòng: ...

## 5. Trở ngại và quyết định cần Product Owner

Chỉ liệt kê quyết định thực sự cần Product Owner. Không xin duyệt cho các bước lập kế hoạch thường ngày, có thể đảo ngược và rủi ro thấp.

## 6. Điểm lưu tiếp theo

Nêu sản phẩm bàn giao có thể xác minh tiếp theo và bằng chứng cần có trước khi review.
