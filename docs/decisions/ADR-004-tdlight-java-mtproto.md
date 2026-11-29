# ADR-004: Chọn TDLight Java (MTProto) là Thư viện Telegram Ưu tiên

- **Trạng thái:** Pending Verification (Chờ Technical Spike ở Giai đoạn 1)
- **Ngày:** 2026-11-29

## Bối cảnh
Hệ thống bắt buộc hỗ trợ sao lưu file lớn (vượt ngưỡng 50 MB của HTTP Bot API chuẩn), chỉ dùng Bot Authentication (`Bot Token`, `API ID`, `API Hash`, `Group Chat ID`) và chạy hoàn toàn trong Java 21 Backend trên Windows.

## Quyết định
Chọn **TDLight Java** (`it.tdlight:tdlight-java`) làm ứng viên MTProto ưu tiên số 1. Tuy nhiên, **chưa chốt vĩnh viễn** cho đến khi hoàn thành Spike kiểm thử thực tế trên **Windows x64 + Java 21** (tải native DLL, Bot Auth, upload/download file > 50 MB, kiểm tra VC++ Redistributable).

Phương án dự phòng nếu TDLight Java gặp lỗi JNI không khắc phục được: sử dụng `telegram-bot-api` local server C++ kết hợp Java HTTP client (đánh đổi thêm 1 tiến trình con).

## Hệ quả
- **Tích cực:** Tận dụng engine C++ chính chủ TDLib cho upload/download đa phần tới 2 GB, hỗ trợ Bot Auth, có sẵn tiến độ byte-level (`UpdateFile`).
- **Đánh đổi:** Phụ thuộc native binary trên Windows; giới hạn kích thước tệp đơn lẻ của Bot MTProto là 2,000 MB (2 GB).
