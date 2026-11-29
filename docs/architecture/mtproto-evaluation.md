# Phân tích và Đánh giá Thư viện Telegram MTProto Java

Tài liệu chi tiết cho **Bước 1 — Mục 6**.

## 1. Tại sao bắt buộc phải dùng MTProto thay vì Telegram HTTP Bot API chuẩn?
- Telegram HTTP Bot API mặc định (`api.telegram.org`) giới hạn tải lên tối đa **50 MB** và tải xuống tối đa **20 MB**.
- Yêu cầu sản phẩm bắt buộc hỗ trợ **sao lưu và khôi phục tệp kích thước lớn**.
- Giao thức **MTProto** cho phép Bot Authentication gửi và nhận tài liệu lên đến **2,000 MB (2 GB)** trực tiếp qua mạng Telegram mà không cần thuê server trung gian hay tự dựng thêm dịch vụ bên ngoài.

## 2. Đánh giá các ứng viên Java

### Ứng viên #1 (Ưu tiên): **TDLight Java** (`it.tdlight:tdlight-java`)
- **Kiến trúc:** Java wrapper (JNI) bao bọc thư viện **TDLib (Telegram Database Library)** chính chủ bằng C++.
- **Điểm mạnh:**
  - Hỗ trợ **Bot Authentication** chính thống (`checkAuthenticationBotToken`) kết hợp `api_id` và `api_hash` — không cần số điện thoại hay OTP.
  - Hỗ trợ đầy đủ layer MTProto mới nhất của Telegram, tự động xử lý mã hóa, kết nối lại, phân mảnh upload/download file lớn (lên tới 2 GB) ở tầng native C++ với hiệu năng cao và ít tốn RAM JVM.
  - Quản lý local file cache/session trong thư mục riêng, có cơ chế báo tiến độ upload/download (`UpdateFile`) rất phù hợp để đẩy `task.progress` về Electron.
  - Tích hợp sẵn trên Maven Central (kèm native artifacts cho Windows `amd64`).
- **Rủi ro & Điểm CHƯA được xác minh (Cần Spike ở Giai đoạn 1):**
  1. **Tương thích Java 21 + Windows x64:** Cần kiểm thử thực tế việc tải `tdjni.dll` và các DLL phụ thuộc (OpenSSL, zlib) trên Windows 10/11 với JDK 21.
  2. **Phụ thuộc runtime Windows:** Cần xác định máy người dùng cuối có cần cài sẵn *Microsoft Visual C++ Redistributable (x64)* hay không, hoặc có thể bundle DLL cần thiết cùng `electron-builder`.
  3. **Hành vi `FloodWait` và giới hạn Group Bot:** Cần đo thực tế tốc độ upload file > 50 MB và kiểm tra format lỗi trả về khi chạm rate limit.
  4. **Trạng thái kết luận:** **Ưu tiên số 1, NHƯNG chưa được khẳng định tương thích hoàn toàn trước khi hoàn thành Spike SPK-01 và SPK-02.**

### Ứng viên #2 (Loại bỏ): **Pure-Java MTProto cũ (Kotlogram / TelegramApi)**
- **Lý do loại:** Dự án mã nguồn mở đã ngừng duy trì lâu năm, không theo kịp các thay đổi MTProto schema mới của Telegram, dễ lỗi xác thực DC migration hoặc gãy upload file lớn, tốn chi phí tự bảo trì rất cao.

### Ứng viên #3 (Phương án dự phòng): **Telegram Bot API Local Server (C++ binary) + Java HTTP Client**
- **Cơ chế:** Chạy binary `telegram-bot-api` chính thức của Telegram tại `127.0.0.1` với `--api-id` và `--api-hash`, khi đó giới hạn upload tăng lên 2 GB qua HTTP local.
- **Ưu điểm:** Java chỉ cần gọi HTTP/Multipart chuẩn, không phụ thuộc JNI trong JVM.
- **Nhược điểm (Vì sao chỉ là dự phòng):** Electron phải quản lý **2 tiến trình con native** (Java + `telegram-bot-api.exe`), tăng độ phức tạp build/packaging và phòng vệ Windows Firewall/SmartScreen, đồng thời khó theo dõi tiến độ tải từng part tốt bằng TDLib `UpdateFile`.
- **Khi nào kích hoạt:** Chỉ sử dụng nếu Spike Giai đoạn 1 chứng minh TDLight Java gặp lỗi JNI không thể khắc phục trên Windows x64 + Java 21.

## 3. Tiêu chí kiểm chứng bắt buộc ở Giai đoạn 1 (Technical Spike)
1. Biên dịch và khởi chạy thành công `TDLight Java` trên **Java 21 + Windows x64** thông qua Maven.
2. Xác thực Bot thành công bằng `Bot Token`, `API ID`, `API Hash` (không yêu cầu SĐT/OTP).
3. Upload thành công một tệp `>= 100 MB` vào `Group Chat ID` test và nhận được `message_id` + `file_id`.
4. Download lại tệp đó về đĩa và kiểm tra **SHA-256 khớp 100%**.
5. Đóng ứng dụng gọn gàng không bị `EXCEPTION_ACCESS_VIOLATION` từ JNI khi shutdown.
