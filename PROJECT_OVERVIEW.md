# PROJECT_OVERVIEW.md — Tổng quan sản phẩm

## 1. Mục tiêu sản phẩm
**Telegram Auto Backup – Desktop Edition** là phần mềm Windows desktop độc lập giúp người dùng không chuyên dễ dàng sao lưu an toàn các thư mục và tệp quan trọng lên Telegram, quản lý nhiều phiên bản tệp theo thời gian và khôi phục chính xác về máy tính khi cần.

## 2. Đối tượng sử dụng & Trải nghiệm mục tiêu
- **Đối tượng:** Người dùng Windows phổ thông, không rành CLI hay cấu hình server phức tạp, chạy dưới tài khoản Windows thông thường (không yêu cầu quyền Administrator cho tác vụ hằng ngày).
- **Trải nghiệm:** Giao diện desktop hiện đại, cửa sổ gọn gàng (không tự chiếm toàn màn hình), thu nhỏ xuống **System Tray**, thông báo Windows trực quan, hỗ trợ **Dark Mode / Light Mode**, 8 màn hình rõ ràng.

## 3. Phạm vi chức năng cốt lõi
- **Quản lý thư mục:** Chọn một hoặc nhiều thư mục bất kỳ trên mọi ổ đĩa, quét đệ quy, thêm/sửa/xóa thư mục theo dõi, cấu hình đường dẫn loại trừ.
- **Sao lưu Telegram:** Lần đầu sao lưu toàn bộ; lần sau chỉ sao lưu file mới hoặc đổi nội dung theo `SHA-256`; tạo phiên bản mới dựa trên `LastWriteTime` (nhiều phiên bản cùng ngày có hậu tố riêng); giữ nguyên file gốc; hỗ trợ file lớn (ngưỡng tối đa thực tế được xác lập sau Spike TDLight Java).
- **Khôi phục:** Khôi phục 1 file hoặc cả thư mục theo phiên bản, kiểm tra `SHA-256` sau tải về, không ghi đè file hiện có khi chưa được người dùng đồng ý.
- **Quản lý dữ liệu & Ổn định:** SQLite (WAL) lưu lịch sử, hàng đợi, phiên bản, hash và log; hỗ trợ **Crash Reconciliation** (đối soát `correlation_id` để phục hồi trạng thái sau tắt đột ngột và hạn chế upload trùng); Rate Limiter, Retry, tôn trọng `FloodWait`; không tự xóa bản sao lưu cũ.
- **Telegram Auth & Bảo mật:** Bot Token, API ID, API Hash, Group Chat ID (chỉ Bot Auth, không SĐT/OTP); lưu qua Windows Credential Manager / DPAPI; **không** sử dụng Gemini API Key hay dịch vụ AI ngoài.

## 4. Các màn hình giao diện (8 Pages)
1. Dashboard | 2. Backup | 3. Task Manager | 4. History | 5. Restore | 6. Telegram Configuration | 7. Settings | 8. Logs

## 5. Ngăn xếp công nghệ của sản phẩm Desktop
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide Icons (nguồn duy nhất tại `apps/desktop/renderer/`).
- **Desktop Shell:** Electron (Main & Preload TypeScript), Electron Builder, Windows System Tray, Windows Notifications.
- **Backend Core:** Java 21, Maven, SQLite, JUnit 5, JNA, TDLight Java (ứng viên MTProto ưu tiên — đang chờ Spike xác minh).
