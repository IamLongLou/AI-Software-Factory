# Kiến trúc AI Software Factory

**Mô hình hiện hành:** MultiAiChat@LongLou là công cụ trung tâm để phối hợp nhiều AI và điều hành workflow phát triển sản phẩm. Không sử dụng mô hình kiến trúc năm tầng.

## Kiến trúc sản phẩm

- **MultiAiChat@LongLou:** ứng dụng desktop hiện có; giữ WebView/providers, adapters, workflow modes, UI, session và cơ chế gửi/nhận.
- **Task Assignment:** người dùng chọn AI và giao nhiệm vụ riêng.
- **Response Collection & Consolidation:** thu thập phản hồi có nguồn gốc, đối chiếu, tổng hợp và giữ lại bất đồng.
- **Universal Tool Connector:** cung cấp typed capabilities qua MCP, API và agent adapters.
- **Optional Code Mode Runtime:** điều phối nhiều connector calls bằng code sinh trong sandbox; không thay MCP hoặc workflow engine. Cloudflare Dynamic Workers là executor ứng viên cho POC, không phải dependency bắt buộc.
- **Execution Gateway:** enforce quyền từng operation, approval, audit, giới hạn tài nguyên và pause/cancel/revoke.
- **Document & Artifact Output:** tạo bộ tài liệu và file phục vụ phát triển.
- **Project Handoff:** bàn giao có kiểm soát đến thư mục local hoặc repository GitHub.
- **IDE Development:** tiếp tục làm việc trong IntelliJ IDEA hoặc VS Code, tận dụng AI coding assistant có sẵn.
- **Build/Run/Test & Feedback:** chạy thử, ghi nhận lỗi và quay lại MultiAiChat để cải tiến.

## Workflow chuẩn

Xem [Multi-AI Product Development Workflow](../product-development-workflow.md).

## Quyền riêng tư mạng toàn hệ thống

- Dùng VPN full-tunnel ở cấp Windows làm lớp bảo vệ đường truyền dùng chung cho các workflow chạy cục bộ; không triển khai tunnel riêng cho từng workflow.
- Proton VPN Free là lựa chọn khuyến nghị ban đầu theo mục tiêu không phát sinh phí định kỳ, nhưng không phải dependency bắt buộc. Thiết kế provider-neutral để có thể thay VPN.
- Network Privacy Manager trong MultiAiChat chỉ đọc trạng thái VPN/route, hiển thị Connected/Disconnected/Unknown và cảnh báo; không cài, kết nối/ngắt kết nối hoặc sửa cấu hình VPN.
- VPN cấp desktop không bao phủ cloud executor; cloud egress phải có chính sách riêng.
- VPN không thay thế Egress Gateway, network enforcement hoặc MEM-007. Xem [System-wide Network Privacy](system-wide-network-privacy.md).

## Nguyên tắc kiến trúc

1. Không thay thế MultiAiChat bằng một hệ thống AI Builder khác.
2. Không tạo thêm tầng kiến trúc, workflow engine hoặc ứng dụng điều phối song song.
3. Không xây IDE riêng; IDE của người dùng là nơi phát triển và chạy sản phẩm.
4. MCP tiếp tục là connector protocol; Code Mode là năng lực tùy chọn phía trên typed connector.
5. Code Mode chỉ truy cập công cụ được inject; Gateway là điểm enforce quyền và phê duyệt side effect.
6. Cloudflare-specific executor phải nằm sau executor interface; direct MCP fallback vẫn được giữ.
7. Cloud execution không đồng nghĩa quyền local Windows/IDE/terminal. Local execution chỉ sau khi Gateway đạt MEM-007.
8. Tận dụng code và chức năng hiện có; chỉ bổ sung năng lực còn thiếu.
9. Chỉ coi tích hợp IDE, filesystem, GitHub write, terminal và build/run/test là đã có sau khi PoC thành công.
10. Giữ nguyên các project và source code hiện có trong monorepo.
11. Phân biệt system VPN (bảo vệ đường truyền), Egress Gateway (kiểm soát outbound/đích đến) và Execution Gateway/MEM-007 (quyền thực thi). Không dùng một lớp để thay thế lớp còn lại.
