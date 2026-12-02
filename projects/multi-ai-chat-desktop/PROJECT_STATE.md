# Project State — Multi-AI Chat Desktop

**Project ID:** `multi-ai-chat-desktop`
**Cập nhật:** 2026-12-02
**Trạng thái:** SOURCE_IMPORT — đang chờ review PR và xác minh provenance.

## 1. Trạng thái hiện tại

- Source ứng dụng và tài liệu công khai đã được đưa vào project riêng dưới `projects/multi-ai-chat-desktop/`.
- Bản nguồn đầu vào không có `.git`, vì vậy không thể xác minh commit gốc hoặc đối chiếu lịch sử chính xác.
- `LICENSE` và `NOTICE.md` được giữ nguyên. Dependency, build output, file môi trường và tài liệu nội bộ được loại khỏi import.
- Các thay đổi gần đây trong source gồm cập nhật ghi công, URL NotebookLM và chuyển điều khiển provider/standby khỏi Settings.
- Branch và PR cần được Product Owner review; chưa merge hoặc phát hành.

## 2. Bằng chứng kiểm thử

Đã xác minh trên Windows trong project import, với `Node.js v26.14.0` và `pnpm 11.0.0`:

- `pnpm install --frozen-lockfile` — PASS.
- `pnpm verify` — PASS trên source snapshot ở commit `83005fce734dbce987dddfc1163423f602d91b4d`: injected bundles, typecheck, lint, 73 Vitest files/843 tests, 22 agent contract tests và adapter schema/seed checks.
- `git diff --cached --check` — PASS trước khi tạo commit import.
- Secret-pattern scan trên source, adapters, scripts và docs — không phát hiện token theo các định dạng phổ biến đã kiểm tra.

Snapshot nguồn ban đầu không có `.git`, nên commit upstream gốc chưa thể xác minh.

## 3. Việc cần làm tiếp

1. Review PR, danh sách file công khai, LICENSE/NOTICE và ranh giới project.
2. Xác minh commit/branch upstream của source trước khi xem import này là baseline chuẩn.
3. Cài dependency sạch trong project này và chạy lại các kiểm tra cần thiết; ghi commit SHA, runtime và kết quả.
4. Product Owner quyết định merge sau review.