# Tóm tắt, bàn giao và duy trì tính liên tục của công việc

Tài liệu mô tả cách chuyển yêu cầu thành nhiệm vụ, theo dõi tiến độ và bàn giao kết quả giữa người dùng, AI và dự án.

## Quy trình làm việc

1. **Tiếp nhận:** ghi nhận vấn đề, mục tiêu và mã dự án.
2. **Tư vấn:** phân tích yêu cầu và lựa chọn hướng giải quyết.
3. **Chuẩn bị:** tạo bản mô tả sản phẩm/thử nghiệm hoặc đặc tả nhiệm vụ.
4. **Thực hiện:** giao công việc nghiên cứu, lập trình hoặc kiểm thử.
5. **Xác minh:** xem thay đổi mã, commit, kết quả build/kiểm thử và bằng chứng.
6. **Bàn giao:** cập nhật trạng thái, sản phẩm bàn giao, lỗi và bước tiếp theo.
7. **Tích hợp:** đưa thay đổi vào dự án và cập nhật tài liệu liên quan.

## Thông tin bắt buộc của nhiệm vụ/bàn giao

| Nhóm | Trường thông tin |
|---|---|
| Định danh | `task_id`, `project_id`, người phụ trách |
| Mục tiêu | `goal`, phạm vi, tiêu chí nghiệm thu |
| Phụ thuộc | Nhiệm vụ hoặc quyết định liên quan |
| Không gian làm việc | Kho mã, nhánh, worktree, `base_sha` |
| Thực thi | Nhà cung cấp/môi trường chạy/số lần thử, trạng thái, lỗi |
| Bằng chứng | Sản phẩm bàn giao, diff/commit, kết quả kiểm thử |
| Duy trì liên tục | Điểm lưu tiến độ, trở ngại, `next_action` |

## Các trạng thái tham chiếu

`DRAFT → READY → IN_PROGRESS → VERIFYING → REVIEW → COMPLETED`

Các trạng thái phụ có thể gồm `BLOCKED`, `PAUSED`, `CANCELLED` hoặc `FAILED`.

## Tài liệu liên quan

[AI_WORKFLOW.md](../AI_WORKFLOW.md) · [Sơ đồ tệp](../../../reference/file-map.md) · [Mẫu mô tả sản phẩm](templates/PRODUCT_BRIEF_TEMPLATE.md) · [Mẫu tiếp nhận của bộ điều phối](templates/ORCHESTRATOR_INTAKE_TEMPLATE.md) · [Yêu cầu dựng bằng AI Studio](templates/AI_STUDIO_BUILD_PROMPT.md).
