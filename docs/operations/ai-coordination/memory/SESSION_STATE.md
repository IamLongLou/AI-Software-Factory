# AI Team — Session State

**Cập nhật:** 2026-12-01 · **Repository:** `IamLongLou/AI-Software-Factory` (Public).  
Snapshot này hỗ trợ resume; không thay Factory State, Approved Decisions, PROJECT_STATE hoặc trạng thái Git thực tế.

Nguồn chuẩn: [Factory State](../../factory-state.md) · [Approved Decisions](APPROVED_DECISIONS.md) · [AI Context](../../../AI_CONTEXT.md) · [AI Workflow](../AI_WORKFLOW.md).

## 1. Điểm bàn giao

- Đang biên tập Markdown theo **Triết lý Tinh-gọn-mạnh** trên branch `docs/concise-markdown`; các thay đổi chưa merge.
- Phạm vi: BLUF, phân tầng thông tin, bỏ filler/repetition, chủ động, đoạn ngắn, bảng khi hữu ích; giữ đầy đủ decision, constraint, ID, ngày/version, URL, risk, dissent và evidence.
- Tài liệu cốt lõi, kiến trúc, workflow, README, template và provider design đang được tinh gọn; historical/evidence files (changelog, ADR, test report, QA corrections, transcript, bridge records) được bảo toàn.
- MEM-007 vẫn hiệu lực: Workspace Isolation, Gateway-only Execution, Restricted GUI. Execution Gateway chưa triển khai.

## 2. Resume

1. Kiểm tra trạng thái branch/commit/PR thực tế trên GitHub; không suy ra từ snapshot.
2. Đọc [AI_CONTEXT](../../../AI_CONTEXT.md) và [File Map](../../../reference/file-map.md).
3. Tiếp tục rà các Markdown chưa xử lý; kiểm tra relative links, duplicate source-of-truth và trạng thái/claim.
4. Append changelog cho đợt biên tập; không viết lại lịch sử cũ.
5. Tạo PR để PO review; không merge nếu chưa được yêu cầu.

## 3. Quy tắc duy trì

Chỉ ghi mốc, kết quả xác minh, blocker, risk và next action. Không chép lại provider matrix/decision/project state từ nguồn chuẩn. Không lưu secret, credential, private transcript hoặc dữ liệu người dùng thật.