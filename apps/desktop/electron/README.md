# Electron Shell Module (`apps/desktop/electron`)

> **Trạng thái:** Đã khởi tạo cấu trúc theo Bước 2. Mã nguồn TypeScript sẽ được triển khai ở **Giai đoạn 1 (Spike IPC)** và **Giai đoạn 4**.

## Phạm vi trách nhiệm
- **Main Process (`main/`):**
  - Quản lý cửa sổ desktop (`BrowserWindow` kích thước gọn, không tự động full-screen).
  - Quản lý **Windows System Tray** (thu nhỏ xuống khay hệ thống khi đóng cửa sổ, menu nhanh).
  - Hiển thị **Windows Notifications** cho trạng thái sao lưu, lỗi và FloodWait.
  - Mở hộp thoại native (`dialog.showOpenDialog`) chọn thư mục bất kỳ trên mọi ổ đĩa.
  - Quản lý vòng đời tiến trình Java 21 Backend (`spawn`, heartbeat, graceful shutdown qua `system.shutdown`).
  - Cầu nối **JSON-RPC 2.0 (NDJSON)** qua `stdin`/`stdout` (xem `docs/architecture/ipc-json-rpc.md`).
- **Preload (`preload/`):**
  - Expose `window.backupApi` qua `contextBridge` với `contextIsolation: true` và `nodeIntegration: false`.

## Ràng buộc
- **Không** xử lý quét file, tính SHA-256, kết nối Telegram hay đọc/ghi SQLite trực tiếp trong Electron/Node.js.
