# PROJECT_OVERVIEW.md — Tổng quan sản phẩm

## 1. Mục tiêu sản phẩm
**Telegram Auto Backup – Desktop Edition** là phần mềm Windows desktop độc lập giúp người dùng không chuyên dễ dàng sao lưu an toàn các thư mục và tệp quan trọng lên Telegram, quản lý nhiều phiên bản tệp theo thời gian và khôi phục chính xác về máy tính khi cần.

## 2. Đối tượng sử dụng & Trải nghiệm mục tiêu
- **Đối tượng:** Người dùng Windows phổ thông, không rành CLI hay cấu hình server phức tạp.
- **Trải nghiệm:** Giao diện desktop hiện đại, cửa sổ gọn gàng (không tự chiếm toàn màn hình), hỗ trợ thu nhỏ xuống **System Tray**, thông báo Windows trực quan, hỗ trợ **Dark Mode / Light Mode**, thao tác đơn giản qua 8 màn hình rõ ràng.

## 3. Phạm vi chức năng cốt lõi

### 3.1. Quản lý thư mục (Watch & Exclusion Management)
- Cho phép chọn một hoặc nhiều thư mục bất kỳ trên mọi ổ đĩa (không cố định ổ C hay D).
- Quét đệ quy toàn bộ thư mục con.
- Thêm, sửa, bật/tắt, xóa thư mục theo dõi.
- Cấu hình danh sách đường dẫn hoặc mẫu tệp loại trừ (exclusions).

### 3.2. Sao lưu lên Telegram (Backup & Versioning)
- **Lần đầu:** Sao lưu toàn bộ tệp hợp lệ trong các thư mục đã chọn.
- **Các lần sau:** Chỉ sao lưu tệp mới hoặc tệp có nội dung thay đổi.
- **Nhận diện thay đổi:** Dùng **SHA-256** (tính dạng streaming) để xác định nội dung tệp, không upload lại tệp không đổi.
- **Quản lý phiên bản bất biến:**
  - Nếu tệp thay đổi nội dung, tạo phiên bản mới, **không ghi đè** bản cũ.
  - Giữ nguyên hoàn toàn tệp gốc trên máy người dùng.
  - Sử dụng `LastWriteTime` của tệp nguồn để xác định ngày phiên bản.
  - Nhiều phiên bản trong cùng một ngày có hậu tố số thứ tự riêng (ví dụ `2026-11-29_v1`, `2026-11-29_v2`).
- Hỗ trợ tệp kích thước lớn (qua MTProto), theo dõi tiến độ theo thời gian thực và xử lý lỗi bền bỉ.

### 3.3. Khôi phục dữ liệu (Restore & Verification)
- Khôi phục một tệp đơn lẻ hoặc toàn bộ thư mục.
- Cho phép chọn đúng phiên bản cần khôi phục.
- Tải về tệp tạm, **kiểm tra SHA-256** khớp với bản lưu trước khi hoàn tất.
- **Không ghi đè** tệp hiện có tại thư mục đích nếu chưa có xác nhận rõ ràng của người dùng.

### 3.4. Quản lý dữ liệu, An toàn & Ổn định
- Lưu trữ lịch sử, trạng thái hàng đợi upload, phiên bản và mã băm bằng **SQLite** cục bộ.
- Có khả năng khôi phục trạng thái (crash recovery) nếu ứng dụng bị đóng đột ngột.
- Không bao giờ tự động xóa bản sao lưu cũ.
- Ghi nhật ký hoạt động (Operation Logs) phục vụ tra cứu và gỡ lỗi (có lọc/che bí mật).
- Áp dụng Rate Limiter, Retry có kiểm soát, tôn trọng `FloodWait` của Telegram.
- Bảo đảm giao dịch nguyên tử (atomic state commit): lỗi cập nhật DB không làm thất thoát bản đã upload thành công.

### 3.5. Xác thực Telegram (Bot Authentication)
- Chỉ sử dụng: **Bot Token**, **API ID**, **API Hash**, và **Group Chat ID**.
- Không yêu cầu số điện thoại, OTP hay đăng nhập tài khoản cá nhân.
- Bí mật được bảo vệ bằng **Windows Credential Manager / DPAPI**, không ghi vào log hay repository.

## 4. Các màn hình giao diện (8 Pages)
1. **Dashboard:** Tổng quan dung lượng đã sao lưu, trạng thái kết nối Telegram, tác vụ gần nhất, lịch chạy kế tiếp.
2. **Backup:** Quản lý thư mục theo dõi, quy tắc loại trừ, kích hoạt sao lưu thủ công hoặc cấu hình lịch tự động.
3. **Task Manager:** Theo dõi hàng đợi đang upload/restore, tiến độ từng tệp (progress bar, tốc độ, ETA), trạng thái FloodWait/Retry, tạm dừng/hủy an toàn.
4. **History:** Danh sách các phiên sao lưu đã chạy, chi tiết tệp mới/thay đổi/bỏ qua/lỗi.
5. **Restore:** Duyệt cây thư mục đã sao lưu, chọn phiên bản theo `LastWriteTime`, chọn nơi khôi phục, xác nhận ghi đè khi trùng tệp.
6. **Telegram Configuration:** Nhập và kiểm tra kết nối Bot Token, API ID, API Hash, Group Chat ID.
7. **Settings:** Giao diện (Light/Dark), khởi động cùng Windows, thu nhỏ xuống System Tray, giới hạn băng thông/rate limit, thư mục tạm.
8. **Logs:** Xem nhật ký hoạt động theo mức độ (INFO/WARN/ERROR), lọc theo thời gian/module, xuất file log an toàn (đã che bí mật).

## 5. Ngăn xếp công nghệ bắt buộc
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide Icons.
- **Desktop Shell:** Electron (Main & Preload bằng TypeScript), Electron Builder, Windows System Tray, Windows Notifications.
- **Backend Core:** Java 21, Maven, SQLite, JUnit 5, TDLight Java (ứng viên MTProto ưu tiên, đang chờ spike xác minh).
