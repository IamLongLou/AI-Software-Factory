# ADR-006: Chiến lược Phiên bản Bất biến theo SHA-256 & LastWriteTime

- **Trạng thái:** Proposed (Chờ người dùng phê duyệt)
- **Ngày:** 2026-11-29

## Bối cảnh
Người dùng yêu cầu: không upload lại file không thay đổi, giữ nguyên file gốc trên máy, tạo phiên bản mới khi nội dung thay đổi mà không ghi đè bản cũ, dùng `LastWriteTime` xác định ngày phiên bản, nhiều phiên bản cùng ngày có hậu tố số riêng, và không tự động xóa bản cũ.

## Quyết định
1. Nhận diện thay đổi bằng **SHA-256** tính theo từng chunk `1 MB` (không dựa thuần túy vào timestamp vì timestamp có thể đổi giả hoặc giữ nguyên).
2. Chỉ upload khi file mới hoặc `sha256` khác với `latest_version_id` hiện tại của file đó.
3. Mỗi phiên bản mới nhận `version_date = YYYY-MM-DD` trích từ `LastWriteTime` của tệp nguồn, kèm `daily_sequence` tăng dần (`1, 2, 3...`) tạo nhãn `YYYY-MM-DD` (nếu `daily_sequence = 1`) hoặc `YYYY-MM-DD_v2`, `YYYY-MM-DD_v3`.
4. Cấm mọi thao tác xóa bản sao lưu cũ tự động trên cả SQLite và Telegram Group.

## Hệ quả
- **Tích cực:** Đảm bảo tính bất biến lịch sử, tiết kiệm băng thông nhờ deduplication theo nội dung thực, tránh đụng độ tên phiên bản khi file sửa nhiều lần trong ngày.
- **Đánh đổi:** Dung lượng lưu trữ trên Telegram Group tăng theo số lần file thực sự thay đổi nội dung (đúng với mục tiêu lưu giữ toàn bộ lịch sử).
