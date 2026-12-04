# Project State — DevForge

**Project ID:** `multi-ai-chat-desktop-v2`
**Cập nhật:** 2026-12-05
**Trạng thái:** SOURCE_IMPORT merged; UI_UPDATE merged and verified; technical docs reconciled; no V2 release generated.

## 1. Định danh sản phẩm

- Tên và định vị sản phẩm đã thống nhất: **DevForge**.
- Thông điệp: **Tri thức là tài sản chung của nhân loại.**
- Mô tả: nền tảng phát triển phần mềm tích hợp AI, tập trung vào học tập, nghiên cứu công nghệ, phân tích mã nguồn, xây dựng ứng dụng và phát triển phần mềm mã nguồn mở.
- Nhóm năng lực định hướng: Multi-AI Chat, Developer Workflows và Software Building.
- Website UI Clone là workflow đề xuất, chưa được tích hợp.
- Thay đổi hiện tại chỉ cập nhật tài liệu nhận diện/định hướng; không đổi Project ID `multi-ai-chat-desktop-v2`, đường dẫn thư mục, tên package, mã nguồn hay nhãn giao diện.

## 2. Trạng thái hiện tại

- Source gốc được import vào `projects/multi-ai-chat-desktop/` qua PR #51; thư mục project gốc được đổi tên thành `projects/Du-an-mau/` ở commit `ffe507d`. Bản V2 độc lập hiện nằm tại `projects/multi-ai-chat-desktop-v2/`.
- Project ID của bản gốc là `multi-ai-chat-desktop`; Project ID của bản V2 là `multi-ai-chat-desktop-v2`. Không dùng tên/thư mục của bản gốc làm đường dẫn hiện tại của V2.
- Bản nguồn đầu vào không có `.git`, vì vậy không thể xác minh commit gốc hoặc đối chiếu lịch sử chính xác.
- `LICENSE` và `NOTICE.md` được giữ nguyên. Dependency, build output, file môi trường và tài liệu nội bộ được loại khỏi import.
- Các thay đổi gồm cập nhật ghi công, URL NotebookLM, chuyển chọn provider/standby ra ngoài Settings, nhãn tiếng Việt cho sáu chế độ và popover giải thích từng chế độ.
- Source import PR #51 đã được merge vào `main` tại `337d5771316a449ed99e3f1c66f52a749cd9d8df`.
- UI được cập nhật theo bố cục IDE: activity rail, status bar, responsive preset grid, điều chỉnh bố cục panel và JetBrains run configurations. PR #57 được merge vào `main` tại `72d781b`.
- Sidebar bổ sung quản lý phiên (đổi tên, chuyển phiên, xóa); mô tả và trạng thái sẵn sàng của preset được hiển thị trực tiếp, với yêu cầu tối thiểu hai provider sẵn sàng cho các preset không phải Free.
- Adapter và quyền provider không nằm trong phạm vi thay đổi; chưa tạo release.
- `package.json` hiện ghi phiên bản source `1.9.9-beta.1`; release ổn định công khai gần nhất được README nêu là `v1.9.8`. Phiên bản beta không đồng nghĩa đã phát hành V2.

## 3. Bằng chứng kiểm thử

Đã xác minh trên Windows trong project import, với `Node.js v26.14.0` và `pnpm 11.0.0`:

- `pnpm install --frozen-lockfile` — PASS.
- `pnpm build` — PASS.
- `pnpm verify` — PASS trên source cập nhật ngày 2026-12-03: injected bundles, typecheck, lint, 75 Vitest files/874 tests, 22 agent contract tests và adapter schema/seed checks.
- `git diff --cached --check` — PASS trước khi tạo commit `4dc34d0`.
- Secret-pattern scan trên source, adapters, scripts và docs — không phát hiện token theo các định dạng phổ biến đã kiểm tra.

Snapshot nguồn ban đầu không có `.git`, nên commit upstream gốc chưa thể xác minh.

## 4. Giới hạn đã biết

- Snapshot nguồn đầu vào không có `.git`; không thể xác minh commit upstream ban đầu.
- `pnpm verify` kiểm chứng build và automated tests, không khẳng định mọi provider đăng nhập/gửi/nhận end-to-end.
- Chưa tạo release hoặc installer.