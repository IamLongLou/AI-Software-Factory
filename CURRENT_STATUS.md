# CURRENT_STATUS.md — Trạng thái hiện tại của dự án

- **Cập nhật lần cuối:** 2026-11-29 (Sau tiếp nhận đánh giá độc lập & chuẩn bị Spike)
- **Giai đoạn hiện tại:** Hoàn thành **Bước 1 & Bước 2**, hoàn tất **Hiệu chỉnh QA (`QA_CORRECTIONS.md`)** và **Chuẩn bị Kế hoạch Technical Spike (`docs/development/technical-spike-plan.md` + `backend/java/pom.xml`)**.
- **Trạng thái cổng chuyển bước:** **Đang dừng và chờ người dùng duyệt** trước khi bắt đầu thực thi Giai đoạn 1 (Technical Spike).

## 1. Những gì đã hoàn thành
- [x] Khắc phục toàn bộ 6 phát hiện từ đánh giá độc lập (xem chi tiết tại `QA_CORRECTIONS.md`):
  - Bỏ tuyên bố atomic xuyên Telegram + SQLite; bổ sung `correlation_id`, `UPLOAD_UNCONFIRMED` và cơ chế Crash Reconciliation.
  - Phân biệt rõ 3 cơ chế Telegram Bot (HTTP 50 MB / Bot API Local Server / TDLight MTProto) và bỏ khẳng định cứng 2 GB chưa xác minh.
  - Chuẩn hóa Single Source of Truth cho Frontend tại `apps/desktop/renderer/` (tránh trùng lặp với `/src/` template).
  - Tách biệt rõ các dependency/env mặc định của AI Studio (`@google/genai`, `express`, `dotenv`, `GEMINI_API_KEY`, `APP_URL`) khỏi sản phẩm desktop.
  - Siết chặt `.gitignore` và bổ sung quy trình kiểm tra trước khi commit/push.
  - Đồng bộ toàn bộ tài liệu gốc, ADR và sơ đồ Mermaid.
- [x] Chuẩn bị cấu hình Maven tối thiểu (`backend/java/pom.xml`) với Java 21, JUnit 5, SQLite JDBC, Jackson và JNA (chưa khóa version/classifier TDLight Java).
- [x] Lập kế hoạch chi tiết Technical Spike cho 4 phần A, B, C, D tại `docs/development/technical-spike-plan.md`.

## 2. Những gì CHƯA thực hiện (theo giới hạn phạm vi)
- [ ] Chưa xây dựng toàn bộ ứng dụng hay giao diện 8 trang.
- [ ] Chưa chạy kiểm thử Maven/TDLight Java/JNA thực tế trên Windows x64.
- [ ] Chưa triển khai upload Telegram thật và không sử dụng token thật.

## 3. Các vấn đề chưa thể xác minh (Bắt buộc đo kiểm ở Spike)
1. **TDLight Java trên Windows x64 + Java 21:** Tọa độ Maven + native Windows x64 DLL chính xác, phụ thuộc VC++ Redistributable, Bot Auth và Shutdown ổn định.
2. **Giới hạn kích thước tệp thực tế của TDLight Bot MTProto:** Chưa xác minh ngưỡng `> 50 MB`, `500 MB`, `2 GB`.
3. **Quyền `getChatHistory` của Bot trong Group:** Cần kiểm chứng thực tế ảnh hưởng của Privacy Mode/quyền Bot tới pha Crash Reconciliation.
4. **Windows Credential Manager / DPAPI qua JNA:** Cần xác minh vận hành dưới tài khoản Windows Standard User (không cần quyền Administrator).
5. **Đóng gói `jlink` Custom JRE + Electron Builder:** Cần đo dung lượng thực tế và kiểm tra hành vi Windows SmartScreen ở giai đoạn đóng gói.
