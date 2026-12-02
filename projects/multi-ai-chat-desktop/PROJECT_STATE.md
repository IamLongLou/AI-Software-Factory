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

## 2. Bằng chứng kiểm thử sẵn có

Theo kết quả được xác nhận trước khi import, trên source snapshot:

- `pnpm test` — PASS, 73 test files và 843 tests.
- `pnpm lint` — PASS.
- `pnpm typecheck` — PASS.
- `node scripts/check-adapters.mjs` — PASS.
- Các test mục tiêu sau chỉnh sửa cuối — PASS, 16 tests.

Các lệnh trên chưa được chạy lại trong checkout của branch import này. Source revision, commit SHA và runtime Node chính xác của lần chạy trước không được ghi nhận.

## 3. Việc cần làm tiếp

1. Review PR, danh sách file công khai, LICENSE/NOTICE và ranh giới project.
2. Xác minh commit/branch upstream của source trước khi xem import này là baseline chuẩn.
3. Cài dependency sạch trong project này và chạy lại các kiểm tra cần thiết; ghi commit SHA, runtime và kết quả.
4. Product Owner quyết định merge sau review.