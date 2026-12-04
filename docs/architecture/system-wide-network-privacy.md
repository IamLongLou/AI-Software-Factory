# Bảo vệ quyền riêng tư mạng cấp hệ thống

**Sản phẩm:** AI Software Factory / MultiAiChat@LongLou  
**Trạng thái:** Định hướng được PO yêu cầu ghi nhận; chưa triển khai trong ứng dụng.  
**Phạm vi:** Bảo vệ đường truyền Internet của toàn bộ máy Windows, áp dụng đồng nhất cho các workflow chạy cục bộ.

## 1. Quyết định

Dùng **VPN toàn hệ thống ở cấp hệ điều hành (full-tunnel system VPN)** làm lớp bảo vệ đường truyền dùng chung cho tất cả workflow của MultiAiChat@LongLou. Không tạo VPN riêng cho từng workflow và không nhúng một nhà cung cấp VPN vào ứng dụng.

Định hướng chi phí: ưu tiên phương án miễn phí, không phát sinh phí định kỳ. **Proton VPN Free là lựa chọn khuyến nghị ban đầu trên Windows**, nhưng chỉ là dịch vụ bên ngoài có thể thay thế, không phải dependency bắt buộc hay thành phần kiến trúc lõi.

Theo thông tin nhà cung cấp được kiểm tra ngày 2026-12-04, Proton VPN Free công bố không giới hạn dung lượng/băng thông, có DNS leak protection và Kill Switch/Always-on VPN; gói Free giới hạn một thiết bị, 10 quốc gia và tự chọn máy chủ phù hợp. Hiệu năng thực tế có thể thay đổi theo tải máy chủ. Điều kiện và tính năng cần được kiểm tra lại trước mỗi lần hướng dẫn/cài đặt; không cam kết chính sách miễn phí sẽ không bao giờ thay đổi.

## 2. Phạm vi bảo vệ

Khi VPN full-tunnel đang kết nối, không bật split tunneling hoặc loại trừ ứng dụng, lưu lượng Internet phát sinh trên máy Windows được định tuyến qua tunnel của hệ điều hành, bao gồm:

- AI Provider WebView: ChatGPT, Claude, Gemini, DeepSeek và các provider khác.
- API, MCP và Universal Tool Connector chạy cục bộ.
- GitHub và các dịch vụ Internet được workflow gọi từ máy.
- Media workflow, downloader, yt-dlp, FFmpeg và các tiến trình cục bộ khác khi chúng sử dụng network stack của Windows.

Việc này không yêu cầu từng workflow tự triển khai VPN. Ứng dụng không được giả định mọi traffic đã được bảo vệ chỉ vì phát hiện thấy một VPN adapter.

## 3. Ranh giới và điều VPN không giải quyết

VPN bảo vệ đường truyền giữa thiết bị và VPN exit server; nó không làm người dùng ẩn danh tuyệt đối và không che nội dung khỏi dịch vụ đích.

- Wi-Fi công cộng/ISP có thể nhận biết thiết bị đang kết nối tới VPN, thời gian và lượng traffic, nhưng không đọc được nội dung bên trong tunnel.
- Nhà cung cấp VPN trở thành bên trung gian mạng và có thể nhìn thấy metadata/đích kết nối tại điểm thoát; cần đánh giá chính sách, bảo mật và mức độ tin cậy của nhà cung cấp.
- AI provider, GitHub, website/API đích vẫn nhận nội dung, tài khoản, request và dữ liệu mà người dùng gửi cho họ.
- VPN không thay thế HTTPS/TLS, mã hóa dữ liệu đầu cuối, bảo vệ tài khoản, quản lý secret hoặc quyền truy cập.
- VPN chạy trên Windows **không bao phủ** Code Mode/Worker/agent thực thi trên Cloudflare hoặc máy chủ từ xa. Môi trường cloud phải có chính sách egress và bảo vệ riêng.
- VPN không thay thế Egress Gateway của Media. VPN là lớp bảo vệ đường truyền tới VPN provider; Egress Gateway + network enforcement là lớp kiểm soát đích đến, chống SSRF và chống tiến trình tải media kết nối trực tiếp để bypass Gateway.

## 4. Tích hợp trong MultiAiChat

Bổ sung định hướng **Network Privacy Manager** như một thành phần dùng chung, độc lập nhà cung cấp VPN.

Chức năng giai đoạn đầu:

1. Đọc trạng thái kết nối mạng/VPN ở mức hệ điều hành và hiển thị trạng thái: Connected, Disconnected hoặc Unknown.
2. Kiểm tra định tuyến mặc định có đi qua tunnel hay không ở mức có thể xác minh; phân biệt rõ “có VPN adapter” với “đã xác minh full-tunnel”.
3. Cảnh báo khi VPN mất kết nối hoặc không thể xác minh phạm vi bảo vệ.
4. Cung cấp kiểm tra thủ công về default route, DNS và IPv4/IPv6 leak; chỉ báo kết quả đã kiểm tra, không tự tuyên bố an toàn nếu thiếu bằng chứng.
5. Cho phép người dùng bật chính sách tùy chọn **Require VPN**. Khi bật, workflow chạy cục bộ chỉ được bắt đầu nếu trạng thái đạt mức kiểm tra mà chính sách yêu cầu; nếu Disconnected/Unknown thì cảnh báo hoặc chặn theo lựa chọn đã xác nhận của người dùng.

Giới hạn quyền:

- Thành phần này mặc định chỉ đọc trạng thái; không tự cài, bật/tắt, kết nối/ngắt kết nối, sửa route, đổi DNS hoặc thay cấu hình firewall/VPN của Windows.
- Không yêu cầu hay lưu mật khẩu, token hoặc thông tin đăng nhập Proton VPN.
- Không thu thập lịch sử duyệt web, nội dung traffic hoặc danh sách đích kết nối để “kiểm tra VPN”.
- Không bundle, phân phối lại hoặc âm thầm tải binary/client VPN. Người dùng cài và quản lý VPN độc lập từ nguồn chính thức.
- Không phụ thuộc vào tên adapter hoặc một chuỗi process cố định để kết luận đã bảo vệ. Khi không xác minh được, phải trả trạng thái Unknown.
- Không bắt buộc Proton VPN; thiết kế adapter/status abstraction để có thể nhận biết các VPN tương thích khác mà không sửa workflow.

## 5. Cấu hình vận hành khuyến nghị

Đối với Proton VPN trên Windows:

- Cài ứng dụng Windows chính thức riêng biệt và dùng gói Free nếu vẫn đáp ứng chính sách chi phí.
- Bật VPN toàn hệ thống; không bật split tunneling hoặc loại trừ WebView, helper process, API client, MCP hay media process.
- Bật Kill Switch; ưu tiên Permanent/Always-on Kill Switch nếu người dùng chấp nhận việc Internet bị chặn khi VPN không kết nối.
- Kiểm tra DNS và IPv6 leak; xác minh public IP và route sau khi kết nối.
- Không coi VPN Connected đơn thuần là bằng chứng đã bật full-tunnel hoặc không có leak.

Đây là cấu hình hướng dẫn cho người dùng, không phải thao tác ứng dụng được phép tự thực hiện.

## 6. Quan hệ với Gateway và MEM-007

Giữ riêng hai lớp bảo vệ:

| Lớp | Mục tiêu |
|---|---|
| System VPN | Mã hóa đường truyền từ Windows tới VPN exit; giảm khả năng Wi-Fi/ISP quan sát hoạt động mạng trực tiếp |
| Egress Gateway + network enforcement | Kiểm soát hostname/IP/redirect và ép tiến trình media đi qua Gateway; ngăn outbound bypass và SSRF |
| Execution Gateway / MEM-007 | Quyền thực thi, workspace isolation, approval, audit, pause/stop/revoke và recovery |

Không được dùng Proton VPN hoặc một VPN khác làm lý do bỏ Egress Gateway, network enforcement hay MEM-007. Ngược lại, Egress Gateway cũng không thay VPN toàn hệ thống nếu mục tiêu là bảo vệ đường truyền của tất cả workflow.

## 7. Tiêu chí chấp nhận trước khi coi là đã tích hợp

- Tài liệu và UI phân biệt được Connected, Disconnected và Unknown.
- Không kết luận full-tunnel chỉ từ trạng thái service/process hoặc sự tồn tại của adapter.
- Kiểm tra được default route và nêu rõ phần chưa thể xác minh; có hướng dẫn kiểm tra DNS/IPv4/IPv6 leak.
- Khi bật Require VPN, workflow local bị cảnh báo/chặn đúng chính sách nếu VPN mất hoặc trạng thái không đạt điều kiện.
- Kiểm thử khi VPN connect/disconnect, sleep/resume, đổi mạng, Windows khởi động/tắt và Kill Switch hoạt động.
- Cloud executor được nhận diện rõ là ngoài phạm vi VPN trên máy Windows.
- Không thu thập traffic, prompt, credentials hoặc lịch sử đích mạng để kiểm tra trạng thái.
- Không có cài đặt, kết nối hoặc thay đổi cấu hình VPN tự động.
- Các kiểm thử không được làm suy yếu Egress Gateway/MEM-007.

## 8. Kế hoạch theo giai đoạn

- **P0 — Hướng dẫn người dùng:** tài liệu cấu hình Proton VPN Free full-tunnel; chưa thay đổi ứng dụng.
- **P1 — Read-only status:** khảo sát API/trạng thái hệ điều hành đáng tin cậy và hiển thị Connected/Disconnected/Unknown.
- **P2 — Privacy Preflight:** kiểm tra route/DNS ở phạm vi hỗ trợ, cảnh báo và chính sách Require VPN do người dùng bật.
- **P3 — Provider-neutral support:** xác minh khả năng nhận biết các VPN khác qua abstraction chung.
- **P4 — Cloud execution:** thiết kế egress/privacy riêng cho Worker/agent từ xa; không kế thừa trạng thái VPN của desktop.

Mỗi giai đoạn cần PoC và bằng chứng kiểm thử trước khi ghi nhận đã triển khai. Không tự khởi động P1–P4 chỉ từ tài liệu định hướng.

## 9. Nguồn tham khảo đã kiểm tra ngày 2026-12-04

- [Proton VPN Free cho Windows](https://protonvpn.com/free-vpn/windows)
- [Proton VPN pricing và giới hạn gói Free](https://proton.me/pricing)
- [Hướng dẫn cài Proton VPN trên Windows](https://protonvpn.com/support/install-windows-vpn)
- [Proton VPN Windows app — mã nguồn GPL-3.0](https://github.com/ProtonVPN/win-app)
- [Proton VPN — Windows split tunneling](https://protonvpn.com/support/protonvpn-split-tunneling)
