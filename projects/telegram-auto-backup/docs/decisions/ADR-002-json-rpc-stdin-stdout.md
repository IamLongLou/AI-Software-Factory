# ADR-002: Giao tiếp Electron ↔ Java bằng JSON-RPC 2.0 (NDJSON) trên stdin/stdout

- **Trạng thái:** Proposed (Chờ người dùng phê duyệt)
- **Ngày:** 2026-11-29

## Bối cảnh
Electron Main cần điều khiển tiến trình Java Backend và nhận tiến độ sao lưu/khôi phục theo thời gian thực trên Windows.

## Lựa chọn đã cân nhắc
1. **HTTP/WebSocket Server nội bộ (localhost port):** Mở port TCP cục bộ, có nguy cơ đụng port, bị Windows Firewall hỏi quyền hoặc bị tiến trình khác trên máy gọi nhầm nếu không có token xác thực.
2. **JSON-RPC 2.0 (NDJSON) qua `stdin`/`stdout` (Đã chọn):** Tiến trình cha-con giao tiếp trực tiếp qua pipe chuẩn của hệ điều hành.

## Quyết định
Sử dụng **JSON-RPC 2.0 dạng NDJSON (UTF-8, mỗi dòng 1 JSON)** trên `stdin`/`stdout`. `stderr` tách riêng cho diagnostic logs. Tác vụ dài trả về `jobId` ngay và đẩy tiến độ qua Notification.

## Hệ quả
- **Tích cực:** Không mở port mạng, không kích hoạt cảnh báo Windows Firewall, bảo mật tiến trình tự nhiên (chỉ Electron Main mới ghi vào `stdin` của Java), và Java tự phát hiện `stdin` EOF để thoát nếu Electron crash.
- **Đánh đổi:** Phải kiểm soát tuyệt đối không để bất kỳ thư viện nào in text thường ra `System.out` (giải quyết bằng cách giữ tham chiếu `PrintStream` gốc cho JSON-RPC và redirect `System.out` mặc định sang `System.err`).
