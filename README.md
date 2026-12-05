# DevForge

**DevForge là hệ sinh thái gồm hai phân hệ Software Factory và Open Science, phát triển độc lập nhưng có khả năng liên kết.**

## Hướng phát triển hiện tại

DevForge phát triển từ mã nguồn Multi-AI Chat hiện có, đồng thời mở rộng theo các nhóm năng lực học tập, nghiên cứu, quy trình dành cho nhà phát triển và xây dựng phần mềm. Quy trình phối hợp AI hiện có:

1. Người dùng nhập yêu cầu và dữ liệu dự án.
2. Chọn các AI được tích hợp thông qua WebView/nhà cung cấp.
3. Giao nhiệm vụ riêng cho từng AI.
4. Phân hệ Multi-AI Chat của DevForge điều phối, thu thập phản hồi và tổng hợp.
5. Tạo tài liệu hoặc sản phẩm đầu ra như DOCX, Markdown, bản đặc tả, thiết kế, kế hoạch và tệp dự án.
6. Người dùng chọn nơi bàn giao: thư mục trên máy hoặc kho mã nguồn GitHub.
7. Mở dự án/tài liệu bằng IntelliJ IDEA hoặc VS Code; tiếp tục phát triển với trợ lý lập trình AI có sẵn trong IDE.
8. Biên dịch, chạy, kiểm thử và đưa kết quả trở lại DevForge để cải tiến.

**Không còn sử dụng mô hình kiến trúc 5 tầng. Không xây dựng Builder/Orchestrator tách rời hoặc IDE riêng.** Tận dụng ứng dụng và quy trình hiện có; chỉ phát triển những chức năng còn thiếu.

**Quyền riêng tư mạng:** định hướng sử dụng VPN toàn tuyến (full-tunnel) ở cấp Windows để bảo vệ đường truyền cho mọi quy trình chạy cục bộ. Proton VPN Free là lựa chọn khuyến nghị ban đầu, không phải thành phần bắt buộc. Network Privacy Manager trong ứng dụng chỉ đọc trạng thái và cảnh báo, không quản lý VPN. VPN không thay thế MEM-007 và không bao phủ dịch vụ hoặc tiến trình chạy trên hạ tầng từ xa. Xem [Bảo vệ quyền riêng tư mạng toàn hệ thống](docs/architecture/system-wide-network-privacy.md).

Chi tiết: [Quy trình phát triển sản phẩm](docs/product-development-workflow.md).

## Cấu trúc kho mã nguồn

| Đường dẫn | Vai trò |
|---|---|
| `projects/` | Mã nguồn và tài liệu của các dự án hiện có |
| `docs/product-development-workflow.md` | Quy trình phát triển sản phẩm mới |
| `docs/architecture/system-wide-network-privacy.md` | Định hướng VPN toàn hệ thống, Network Privacy Manager và ranh giới bảo vệ mạng |
| `docs/operations/` | Hướng dẫn vận hành còn hiệu lực và danh mục dự án |

## Các phân hệ

- [Software Factory](projects/software-factory/README.md) — nghiên cứu, phân tích, tái tạo và phát triển phần mềm; **MultiAiChat@LongLou** là sản phẩm hiện có thuộc phân hệ này.
- [Open Science](projects/open-science/README.md) — định hướng thư viện và quy trình nghiên cứu khoa học mở; hiện ở giai đoạn định hướng, chưa có chức năng triển khai được xác minh.
- [Định hướng hệ sinh thái](docs/ecosystem-direction.md) — lộ trình phát triển độc lập và kết nối hai phân hệ.

Hai dự án hiện tại đã được đặt dưới `projects/software-factory/`: MultiAiChat@LongLou và Telegram Auto Backup. Bản MultiAiChat nhập từ kho cũ được giữ riêng tại `projects/software-factory/multi-ai-chat-legacy-import/` để đối chiếu; chưa xóa hay hợp nhất mã nguồn.

Xem [Danh mục dự án](docs/operations/projects-index.md) để biết chi tiết.

## Nguyên tắc thay đổi

- Giữ nguyên mã nguồn, lịch sử Git, giấy phép, thông báo bản quyền, cấu hình biên dịch và kiểm thử của từng dự án.
- Không ghi trực tiếp lên nhánh `main`; mọi thay đổi được thực hiện qua nhánh riêng và yêu cầu hợp nhất (Pull Request).
- Kho mã nguồn công khai không chứa thông tin xác thực, cookie, token, phiên đăng nhập, dữ liệu cá nhân hoặc nội dung hội thoại riêng.
- Không tuyên bố chức năng tích hợp IDE hoặc tự động hóa GitHub đã hoạt động nếu chưa kiểm chứng.
