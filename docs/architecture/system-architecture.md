# Kiến trúc tổng thể hệ thống (System Architecture)

Tài liệu chi tiết cho **Bước 1 — Mục 1 & 2**. Xem sơ đồ trực quan tại `system-architecture.mmd`.

## 1. Bức tranh tổng thể
**Telegram Auto Backup – Desktop Edition** được thiết kế theo mô hình **Multi-process Desktop Architecture** gồm 3 tầng tách biệt rõ ràng về vai trò:
1. **Presentation Layer (`React Renderer`):** Giao diện người dùng thuần túy, không chứa business logic hay quyền truy cập hệ thống tệp/mạng trực tiếp.
2. **Desktop Shell Layer (`Electron Main + Preload`):** Cầu nối hệ điều hành Windows (cửa sổ desktop gọn, System Tray, Windows Notifications, hộp thoại chọn thư mục, khởi động cùng Windows) và trình quản lý vòng đời tiến trình Java Backend.
3. **Core Engine Layer (`Java 21 Backend`):** Tiến trình nền độc lập thực thi toàn bộ nghiệp vụ sao lưu, băm SHA-256, quản lý phiên bản, SQLite, bảo mật credential và giao tiếp Telegram MTProto.

## 2. Chi tiết 8 thành phần kiến trúc

### 2.1. React Renderer (`apps/desktop/renderer`)
- **Công nghệ:** React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide Icons.
- **Nhiệm vụ:** Render 8 trang giao diện (`Dashboard`, `Backup`, `Task Manager`, `History`, `Restore`, `Telegram Configuration`, `Settings`, `Logs`), hỗ trợ Light/Dark mode, quản lý state hiển thị từ các sự kiện IPC.
- **Bảo mật:** Chạy trong sandbox với `contextIsolation: true`, `nodeIntegration: false`, chỉ gọi các hàm đã whitelist trên `window.backupApi`.

### 2.2. Electron Preload (`apps/desktop/electron/preload`)
- **Công nghệ:** TypeScript + Electron `contextBridge`.
- **Nhiệm vụ:** Định nghĩa hợp đồng IPC an toàn giữa Renderer và Main. Chặn mọi kênh IPC tùy ý; chỉ cho phép invoke các RPC command hợp lệ và đăng ký listener cho các sự kiện từ backend.

### 2.3. Electron Main (`apps/desktop/electron/main`)
- **Công nghệ:** TypeScript, Electron, Electron Builder.
- **Nhiệm vụ:**
  - Khởi tạo `BrowserWindow` kích thước gọn (ví dụ `1180x760`, không tự maximize).
  - Xử lý sự kiện đóng cửa sổ (`close` -> ẩn xuống **Windows System Tray** thay vì thoát hẳn, trừ khi người dùng chọn Quit từ Tray).
  - Bắn **Windows Toast Notifications** khi backup hoàn tất, gặp lỗi nghiêm trọng hoặc FloodWait kéo dài.
  - Mở hộp thoại native (`dialog.showOpenDialog`) để người dùng chọn thư mục theo dõi hoặc thư mục khôi phục.
  - Spawn tiến trình Java Backend (`jre/bin/java -jar backend.jar --ipc=stdio`), chuyển tiếp JSON-RPC trên `stdin`/`stdout`, bắt `stderr` để ghi log chẩn đoán (không parse làm JSON-RPC), và thực hiện graceful shutdown khi thoát.

### 2.4. Java 21 Backend (`backend/java`)
- **Công nghệ:** Java 21, Maven, Jackson (JSON), SQLite JDBC, JNA, JUnit 5.
- **Nhiệm vụ:** Điều phối toàn bộ domain nghiệp vụ, giữ nguyên tính nhất quán dữ liệu kể cả khi giao diện đóng xuống khay hệ thống hoặc máy tắt đột ngột.

### 2.5. Telegram MTProto Client
- **Ứng viên ưu tiên:** **TDLight Java** (`it.tdlight:tdlight-java`), đang ở trạng thái chờ Spike kiểm thử thực tế trên Windows x64 + Java 21 (chi tiết xem `mtproto-evaluation.md`).
- **Nhiệm vụ:** Xác thực bằng **Bot Token + API ID + API Hash**, tương tác với **Group Chat ID**, gửi/tải tài liệu kích thước lớn qua MTProto, trả về `message_id` và `file_id` bền vững.

### 2.6. SQLite Database
- **Cấu hình:** Chế độ `WAL` (Write-Ahead Logging), `foreign_keys = ON`, `synchronous = NORMAL`, `busy_timeout = 5000ms`.
- **Vị trí lưu:** `%LOCALAPPDATA%\TelegramAutoBackup\data\backup.db` (tách khỏi thư mục cài đặt chương trình để không mất dữ liệu khi cập nhật phiên bản).

### 2.7. Hệ thống quản lý file (Watch & Scanner)
- Hỗ trợ mọi đường dẫn hợp lệ trên Windows (mọi ổ đĩa `C:`, `D:`, `E:`, ổ gắn ngoài, UNC nếu người dùng chọn).
- Xử lý đường dẫn dài `> 260` ký tự bằng `java.nio.file.Path` và chuẩn hóa tiền tố khi cần.
- Lọc loại trừ (`exclusion_rules`) trước khi mở luồng đọc file để tính SHA-256.
- Không bao giờ sửa, di chuyển hay xóa tệp nguồn của người dùng.

### 2.8. Hệ thống sao lưu và khôi phục (Backup, Versioning & Restore)
- **Sao lưu:** Deduplication bằng `SHA-256`; Versioning gắn với `LastWriteTime` của tệp nguồn; nhiều phiên bản trong cùng ngày có hậu tố riêng; không ghi đè bản cũ.
- **Khôi phục:** Tải về file `.tmp`, kiểm tra `SHA-256`, phát yêu cầu xác nhận trước khi ghi đè file đích hiện có.
