# Hồ sơ cầu nối — BRG-2026-11-30-execution-gateway-boundaries

- **Bridge ID:** BRG-2026-11-30-execution-gateway-boundaries
- **Nguồn:** Xác nhận thiết kế của Product Owner, ngày 2026-11-30.
- **Project:** AI Software Factory
- **Tiêu đề:** Execution Gateway — ba ranh giới kiểm soát đã xác nhận
- **Trạng thái:** ĐÃ CHẤP THUẬN (phạm vi giới hạn)
- **Ngày chuyển:** 2026-11-30
- **Đích:** `ai-coordination/memory/APPROVED_DECISIONS.md`, MEM-007

## Ghi chú chấp thuận của Product Owner

Người dùng đã chọn:
- Workspace isolation.
- Gateway-only execution.
- Restricted GUI.

## Nội dung đã được chấp thuận

1. Agent chỉ được làm việc trong Workspace dự án/lần chạy được cấp quyền rõ ràng, không được tự do truy cập toàn bộ ổ đĩa.
2. Mọi hành động trên máy tính phải đi qua Execution Gateway; Agent không được có đường shell/filesystem/GUI riêng để vượt Gateway.
3. Tự động hóa GUI chỉ được thao tác trong ứng dụng/cửa sổ được cho phép rõ ràng; không mặc định điều khiển toàn bộ Desktop.

## Nội dung bị loại khỏi phạm vi chấp thuận

Hồ sơ này **không** chấp thuận toàn bộ bản thiết kế Execution Gateway v0.2, cơ chế triển khai kỹ thuật, ngôn ngữ/framework, cấu hình Windows ACL hoặc restricted token, Job Objects, chi tiết UI Automation, chính sách mạng, cài package hoặc bất kỳ thay đổi hệ thống Windows nào.

Hồ sơ này chỉ ghi nhận ba ranh giới đã được Product Owner chấp thuận. Các phương án kỹ thuật khác chưa được chấp thuận không được xem là quyết định triển khai. Không đưa secret, dữ liệu cá nhân hoặc credential vào hồ sơ.
