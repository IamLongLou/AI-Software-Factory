# Project State — Multi-AI Chat Desktop

**Project ID:** `multi-ai-chat-desktop`
**Cập nhật:** 2026-12-02
**Trạng thái:** SOURCE_IMPORT + UI_UPDATE — PR #51 đang chờ review; chưa merge/phát hành.

## 1. Trạng thái hiện tại

- Source ứng dụng và tài liệu công khai đã được đưa vào project riêng dưới `projects/multi-ai-chat-desktop/`.
- Bản nguồn đầu vào không có `.git`, vì vậy không thể xác minh commit gốc hoặc đối chiếu lịch sử chính xác.
- `LICENSE` và `NOTICE.md` được giữ nguyên. Dependency, build output, file môi trường và tài liệu nội bộ được loại khỏi import.
- Các thay đổi gồm cập nhật ghi công, URL NotebookLM, chuyển chọn provider/standby ra ngoài Settings, nhãn tiếng Việt cho sáu chế độ và popover giải thích từng chế độ.
- PR #51 trên `feat/add-multi-ai-chat-desktop` đang chờ Product Owner review; chưa merge hoặc phát hành.

## 2. Bằng chứng kiểm thử

Đã xác minh trên Windows trong project import, với `Node.js v26.14.0` và `pnpm 11.0.0`:

- `pnpm install --frozen-lockfile` — PASS.
- `pnpm build` — PASS.
- `pnpm verify` — PASS trên commit `4dc34d0`: injected bundles, typecheck, lint, 73 Vitest files/846 tests, 22 agent contract tests và adapter schema/seed checks.
- `git diff --cached --check` — PASS trước khi tạo commit `4dc34d0`.
- Secret-pattern scan trên source, adapters, scripts và docs — không phát hiện token theo các định dạng phổ biến đã kiểm tra.

Snapshot nguồn ban đầu không có `.git`, nên commit upstream gốc chưa thể xác minh.

## 3. Việc cần làm tiếp

1. Review PR #51, danh sách file công khai, LICENSE/NOTICE và ranh giới project.
2. Xác minh commit/branch upstream của source trước khi xem import này là baseline chuẩn.
3. Product Owner quyết định merge sau review.