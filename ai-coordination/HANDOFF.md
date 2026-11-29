# Handoff — Bàn giao dự án

## Trạng thái hiện tại
- **Sản phẩm:** Telegram Auto Backup – Desktop Edition.
- **Repository:** IamLongLou/SaoLuuTelegram (Private).
- **Nhánh ổn định:** main.
- **Kiến trúc mục tiêu:** React + TypeScript + Electron desktop shell + Java 21 backend nghiệp vụ + SQLite.
- **Telegram:** TDLight Java là ứng viên MTProto; chưa được xác minh thực tế trên Windows x64 + Java 21.
- **Giai đoạn:** Hoàn tất tài liệu/kiến trúc ban đầu và các hiệu chỉnh QA; đang chuẩn bị Technical Spike.

## Việc đã có theo tài liệu trong repository
- AI_CONTEXT.md, PROJECT_OVERVIEW.md, ARCHITECTURE.md, ROADMAP.md.
- CURRENT_STATUS.md, TECHNICAL_DECISIONS.md, NEXT_TASK.md, TEST_REPORT.md.
- QA_CORRECTIONS.md.
- Kế hoạch Technical Spike tại docs/development/technical-spike-plan.md.
- Cấu hình Maven khởi đầu tại backend/java/pom.xml (chưa được xác nhận build thực tế trên Windows qua tài liệu này).

## Việc tiếp theo
1. Product Owner xem xét bộ quy tắc phối hợp AI trong thư mục này.
2. Review/merge Pull Request thiết lập AI Coordination System nếu được chấp thuận.
3. Duyệt bắt đầu SPIKE-001 và chuẩn bị môi trường Windows/JDK 21/Maven.
4. Thực hiện từng spike, ghi bằng chứng vào TEST_REPORT.md và cập nhật ADR.
5. Chưa xây đủ giao diện 8 trang hoặc upload Telegram thật trước khi các spike liên quan được xác minh.

## Mẫu cập nhật bàn giao sau mỗi phiên
- Ngày/AI:
- Task ID:
- Repository/branch:
- Base commit:
- Commit mới:
- File đã thêm/sửa:
- Lệnh test đã chạy và kết quả:
- Finding còn mở:
- Quyết định cần Product Owner:
- Next task:

## Bảo mật
Không ghi Bot Token, API Hash, session, mật khẩu, thông tin cá nhân hoặc đường dẫn máy cá nhân vào tài liệu bàn giao.
