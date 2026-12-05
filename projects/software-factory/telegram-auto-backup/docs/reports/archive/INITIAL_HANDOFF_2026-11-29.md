> HỒ SƠ BÀN GIAO LỊCH SỬ — Không sử dụng tệp này làm trạng thái hoặc chỉ dẫn hiện tại. Tên repository, trạng thái branch/PR và đường dẫn bên dưới phản ánh lần bàn giao đầu tiên ngày 2026-11-29. Nguồn trạng thái hiện tại: `projects/telegram-auto-backup/PROJECT_STATE.md`.

# Hồ sơ bàn giao dự án (lịch sử)

## Trạng thái hiện tại
- **Sản phẩm:** Telegram Auto Backup – Desktop Edition.
- **Repository tại thời điểm bàn giao:** IamLongLou/SaoLuuTelegram (tên repository cũ trước khi chuyển sang Factory monorepo).
- **Nhánh ổn định:** main.
- **Kiến trúc mục tiêu:** React + TypeScript + Electron desktop shell + Java 21 backend nghiệp vụ + SQLite.
- **Telegram:** TDLight Java là ứng viên MTProto; chưa được xác minh thực tế trên Windows x64 + Java 21.
- **Giai đoạn:** Hoàn tất tài liệu/kiến trúc ban đầu và các hiệu chỉnh QA; đang chuẩn bị Technical Spike.
- **AI Coordination System:** Đã thêm trên branch `chore/ai-coordination-system`; PR ở trạng thái nháp #1 đang chờ Product Owner xem xét, chưa merge.

## Những nội dung đã có theo tài liệu trong repository
- AI_CONTEXT.md, PROJECT_OVERVIEW.md, ARCHITECTURE.md, ROADMAP.md.
- CURRENT_STATUS.md, TECHNICAL_DECISIONS.md, NEXT_TASK.md, TEST_REPORT.md.
- QA_CORRECTIONS.md.
- Kế hoạch Technical Spike tại docs/development/technical-spike-plan.md.
- Cấu hình Maven khởi đầu tại backend/java/pom.xml (chưa được xác nhận build thực tế trên Windows qua tài liệu này).
- Bộ điều phối AI tại `ai-coordination/` (đang chờ merge PR #1).

## Công việc tiếp theo tại thời điểm bàn giao
1. Product Owner xem xét PR ở trạng thái nháp #1: https://github.com/IamLongLou/SaoLuuTelegram/pull/1.
2. Nếu nội dung đúng, merge PR #1; nếu chưa, yêu cầu chỉnh sửa trên branch riêng.
3. Sau khi merge, duyệt bắt đầu SPIKE-001 và chuẩn bị môi trường Windows/JDK 21/Maven.
4. Thực hiện từng spike, ghi bằng chứng vào TEST_REPORT.md và cập nhật ADR.
5. Chưa xây đủ giao diện 8 trang hoặc upload Telegram thật trước khi các spike liên quan được xác minh.

## Mẫu cập nhật bàn giao sau mỗi phiên
- Ngày / AI:
- Task ID:
- Repository/branch:
- Base commit:
- Commit mới:
- File đã thêm/sửa:
- Lệnh test đã chạy và kết quả:
- Finding còn mở:
- Quyết định cần Product Owner:
- Task tiếp theo:

## Bảo mật
Không ghi Bot Token, API Hash, session, mật khẩu, thông tin cá nhân hoặc đường dẫn máy cá nhân vào tài liệu bàn giao.
