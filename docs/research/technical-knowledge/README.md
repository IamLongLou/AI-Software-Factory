# Technical Knowledge Records

**Nguồn:** MEM-012 · **Phạm vi:** tri thức kỹ thuật dùng chung toàn Factory.

Lưu vấn đề kỹ thuật có giá trị tái sử dụng, gồm OPEN/tồn đọng/đang nghiên cứu và RESOLVED/VERIFIED. Không ghi transcript hoặc hội thoại vụn vặt; không thay ADR, Issue, test report hay project state.

## Quy tắc

- Tìm record/Issue/PR hiện có trước khi tạo; ưu tiên cập nhật hồ sơ gốc.
- Mỗi record có slug ổn định, ngày, Project ID (hoặc `factory`), status, problem/context, finding/giả thuyết, nguồn/evidence, độ tin cậy, quyết định/approval, câu hỏi mở, next action và liên kết Git.
- Status: `OPEN`, `INVESTIGATING`, `BLOCKED`, `RESOLVED`, `VERIFIED`, `SUPERSEDED`. `RESOLVED` không tự động có nghĩa `VERIFIED`.
- Project-specific research lưu tại `projects/<project-id>/docs/research/`; Factory-wide chỉ lưu tri thức dùng chung.
- Chỉ push nội dung đã redacted. Branch/PR cũng cần được xử lý như nội dung có thể công khai; PO review/merge. AI không tự merge.

## Record template

```markdown
# [KNOW-<slug>] <Concise title>

- Date: YYYY-MM-DD
- Project: <factory | project-id>
- Status: OPEN | INVESTIGATING | BLOCKED | RESOLVED | VERIFIED | SUPERSEDED
- Confidence: FACT | SRC-SUPPORTED | INFERENCE | ASSUMPTION | UNVERIFIED
- Related: <issue/PR/commit/ADR/test report>

## Problem / Context

## Findings / Hypotheses

## Evidence / Sources

## Decision / Approval

## Open Questions / Risks

## Next Action
```

Không ghi `APPROVED` nếu PO chưa chấp thuận; không ghi `VERIFIED` nếu thiếu evidence xác nhận.