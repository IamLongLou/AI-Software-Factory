# React Renderer Module (`apps/desktop/renderer`)

> **Trạng thái:** Đã khởi tạo cấu trúc theo Bước 2. Giao diện sẽ được triển khai ở **Giai đoạn 5**.

## Ngăn xếp công nghệ
- React + TypeScript + Vite
- Tailwind CSS + `shadcn/ui` + Lucide Icons
- Hỗ trợ Dark Mode và Light Mode

## Danh sách 8 trang cần xây dựng ở Giai đoạn 5
1. **Dashboard:** Trạng thái Telegram Bot, thống kê tổng dung lượng/tệp đã sao lưu, lịch chạy tiếp theo.
2. **Backup:** Quản lý thư mục theo dõi (`watch_roots`), quy tắc loại trừ (`exclusion_rules`), chạy sao lưu thủ công/lịch tự động.
3. **Task Manager:** Hàng đợi upload/restore thời gian thực, progress bar, tốc độ, ETA, trạng thái FloodWait/Retry.
4. **History:** Lịch sử các `backup_jobs` và chi tiết tệp mới/thay đổi/bỏ qua/lỗi.
5. **Restore:** Duyệt tệp/thư mục đã sao lưu, chọn phiên bản theo `LastWriteTime`, khôi phục 1 file hoặc cả thư mục với xác nhận chống ghi đè.
6. **Telegram Configuration:** Cấu hình Bot Token, API ID, API Hash, Group Chat ID và kiểm tra kết nối.
7. **Settings:** Theme (Light/Dark), System Tray, khởi động cùng Windows, Rate Limit, thư mục tạm.
8. **Logs:** Xem và lọc `operation_logs` (đã che thông tin bí mật).
