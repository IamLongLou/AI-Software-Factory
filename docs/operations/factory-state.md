# Trạng thái DevForge

**Cập nhật:** 2026-12-04  
**Định hướng hiện tại:** DevForge phát triển theo hai phân hệ Software Factory và Open Science. MultiAiChat@LongLou thuộc Software Factory; Open Science đang ở giai đoạn định hướng. VPN toàn tuyến (full-tunnel) ở cấp Windows được chọn làm định hướng bảo vệ đường truyền dùng chung cho các quy trình chạy trên máy người dùng. Proton VPN Free là lựa chọn được khuyến nghị ban đầu; Network Privacy Manager chưa được triển khai.

## Nền tảng hiện tại

Quy trình làm việc đang hướng tới:

`Người dùng nhập yêu cầu → Chọn AI và giao nhiệm vụ → Các AI thực hiện → Thu thập phản hồi → Tổng hợp → Xuất tài liệu/sản phẩm → Bàn giao vào máy hoặc GitHub → Phát triển trong IDE → Biên dịch/Chạy/Kiểm thử → Tiếp nhận phản hồi`

Chi tiết: [Quy trình phát triển sản phẩm](../product-development-workflow.md) · [Bảo vệ quyền riêng tư mạng toàn hệ thống](../architecture/system-wide-network-privacy.md).

## Các phân hệ hiện tại

- **Software Factory:** MultiAiChat@LongLou là sản phẩm hiện có. Hai bản mã nguồn đang được giữ tại `projects/software-factory/multi-ai-chat-desktop-v2/` và `projects/software-factory/multi-ai-chat-legacy-import/`; chưa hợp nhất.
- **Open Science:** đã có tài liệu định hướng tại `projects/open-science/README.md`; chưa xác minh có chương trình thu thập dữ liệu, kho tài liệu hoặc trình đọc.
- **Tầm nhìn liên kết:** xem [Định hướng hệ sinh thái](../ecosystem-direction.md).

## Dự án hiện có

- MultiAiChat@LongLou và Telegram Auto Backup được liệt kê tại [Danh mục dự án](projects-index.md). Mỗi dự án tiếp tục giữ mã nguồn và trạng thái riêng.

## Trạng thái năng lực

| Năng lực | Trạng thái |
|---|---|
| AI WebView/nhà cung cấp AI và quy trình hiện có | Có trong dự án; xem tài liệu trạng thái riêng |
| Giao nhiệm vụ riêng cho từng AI | Cần thiết kế hoặc bổ sung |
| Thu thập phản hồi kèm khả năng truy vết | Cần đánh giá và bổ sung |
| Tổng hợp kết quả thành tài liệu | Cần thiết kế hoặc bổ sung |
| Xuất DOCX/Markdown/sản phẩm đầu ra | Cần xác minh mã nguồn thực tế |
| Bộ kết nối công cụ dùng chung (MCP/API/bộ kết nối tác tử) | Định hướng; cần khảo sát và thử nghiệm mẫu (PoC) |
| Cổng thực thi (Execution Gateway) | Ranh giới bảo mật bắt buộc; cần đánh giá mức độ sẵn sàng và phần triển khai |
| Thực thi tác vụ qua tác tử cục bộ/Windows/IntelliJ/CLI | Chưa bật; bị chặn bởi yêu cầu MEM-007 |
| Định hướng VPN toàn hệ thống | Đã chọn; sử dụng VPN toàn tuyến độc lập ở cấp Windows, chưa tích hợp vào ứng dụng |
| Proton VPN Free | Ứng dụng VPN được khuyến nghị ban đầu; là dịch vụ bên ngoài, không phải thành phần bắt buộc |
| Network Privacy Manager | Mới là định hướng; chưa triển khai; cần thử nghiệm đọc trạng thái/tuyến mạng và kiểm tra quyền riêng tư trước khi chạy |
| Bàn giao vào máy/GitHub | Cần thử nghiệm mẫu |
| Mở dự án trong IntelliJ/VS Code | Cần thử nghiệm mẫu |
| Tiếp nhận phản hồi từ biên dịch/chạy/kiểm thử | Cần thử nghiệm mẫu |

Không đánh dấu tính năng là hoàn thành khi chưa có bằng chứng chạy thực tế. VPN toàn hệ thống là lựa chọn vận hành bên ngoài; không tuyên bố Network Privacy Manager hoặc tích hợp VPN trong ứng dụng đã được triển khai. Chi tiết: [Bảo vệ quyền riêng tư mạng toàn hệ thống](../architecture/system-wide-network-privacy.md).

## Quy tắc bảo toàn

- Không thay đổi mã nguồn của dự án khi chỉ cập nhật tài liệu cấp Factory.
- Không ghi trực tiếp lên nhánh `main`; sử dụng nhánh riêng và yêu cầu hợp nhất (Pull Request).
- Không đưa khóa bí mật, hội thoại riêng tư hoặc dữ liệu người dùng thật vào kho mã nguồn công khai.
- Product Owner (PO) là người duy nhất phê duyệt và hợp nhất thay đổi sản phẩm; không tự động hợp nhất.
