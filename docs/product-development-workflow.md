# Multi-AI Product Development Workflow

**Trạng thái:** Hướng phát triển do Product Owner xác định ngày 2026-12-03; Code Mode được chọn làm định hướng kiến trúc ngày 2026-12-04. Đây là định hướng; các tích hợp và tự động hóa phải được PoC trước khi tuyên bố đã hoạt động.

## Mục tiêu

Phát triển chính ứng dụng **MultiAiChat@LongLou** thành trung tâm phối hợp để người dùng dùng các AI WebView/provider đã tích hợp, giao việc riêng cho từng AI, thu nhận và tổng hợp kết quả thành bộ tài liệu/artefact, sau đó bàn giao sang repository và IDE để tiếp tục lập trình, chạy thử và hoàn thiện sản phẩm.

Không xây một Factory Orchestrator tách rời, không thay thế AI WebView hiện có bằng API model mới, không tạo thêm tầng kiến trúc và không dựng một IDE mới bên trong ứng dụng.

## Luồng làm việc đầu-cuối

1. **User Input** — Người dùng tạo yêu cầu/dự án, nhập mục tiêu, bối cảnh, dữ liệu, phạm vi và ràng buộc.
2. **AI & Task Assignment** — Người dùng chọn các mô hình AI hiện có trong workspace và giao nhiệm vụ cụ thể cho từng AI. Mỗi nhiệm vụ có mục tiêu, đầu vào, đầu ra mong muốn và quan hệ phụ thuộc nếu có.
3. **Multi-AI Execution** — MultiAiChat điều phối các AI qua WebView/adapters và workflow hiện có; theo dõi trạng thái, giữ nguyên phản hồi gốc và nhận biết lỗi/thiếu phản hồi. Có thể chạy song song hoặc theo thứ tự phù hợp.
4. **Tool Orchestration (optional Code Mode)** — Khi tác vụ cần phối hợp nhiều công cụ, workflow có thể dùng Code Mode SDK/runtime phía sau connector boundary để AI sinh code điều phối các typed tools được cấp. MCP vẫn là giao thức connector; direct MCP tiếp tục dùng cho công cụ nhỏ/chuyên biệt. Code Mode không thay workflow engine và không tự cấp quyền.
5. **Collect & Consolidate** — Thu thập câu trả lời, tài liệu, đề xuất, nội dung thiết kế và artefact từ từng AI/nhiệm vụ. Tổng hợp, đối chiếu mâu thuẫn, chỉ ra phần thiếu/chưa xác minh; phân biệt nội dung gốc, suy luận, đề xuất và nội dung người dùng chấp thuận.
6. **Document & Artifact Output** — Tạo bộ đầu ra có cấu trúc, có thể gồm DOCX/Markdown, yêu cầu, đặc tả sản phẩm, kiến trúc, UI/UX, kế hoạch triển khai, test plan, source hoặc file hỗ trợ. Không mặc định mọi dự án đều cần mọi tài liệu.
7. **Project Handoff** — Người dùng chọn đích bàn giao: thư mục local, repository GitHub mới hoặc repository hiện có. Hiển thị trước danh sách file/thay đổi và đích ghi. Không ghi đè, push, commit hay thay đổi branch từ một thao tác mơ hồ; yêu cầu xác nhận rõ khi có tác động lên repository.
8. **IDE Development** — Người dùng mở project/tài liệu trong IDE như IntelliJ IDEA hoặc VS Code. AI coding assistant sẵn có trong IDE được dùng để đọc đặc tả, triển khai code, sửa lỗi và phát triển tiếp. MultiAiChat không giả định WebView AI tự có quyền truy cập filesystem hoặc điều khiển IDE.
9. **Build, Run & Test** — Chạy ứng dụng trong IDE/môi trường dự án, quan sát kết quả, thực hiện test và ghi nhận lỗi/bằng chứng.
10. **Feedback Loop** — Người dùng có thể đưa lỗi, kết quả chạy, diff hoặc yêu cầu mới trở lại MultiAiChat; phân công lại cho các AI phân tích, phản biện và đề xuất vòng cải tiến tiếp theo.

## Bảo vệ quyền riêng tư mạng

- Dùng VPN full-tunnel cấp hệ điều hành Windows làm lớp bảo vệ đường truyền dùng chung cho mọi workflow chạy cục bộ; không tạo VPN riêng cho từng workflow.
- Proton VPN Free là lựa chọn ban đầu theo định hướng không phát sinh phí định kỳ, không phải dependency bắt buộc. Người dùng cài/cấu hình VPN độc lập; ứng dụng không bundle client, lưu credential hoặc tự thay đổi cấu hình mạng.
- Network Privacy Manager là thành phần dùng chung, provider-neutral, mặc định chỉ đọc trạng thái VPN/route và cảnh báo. Không kết luận full-tunnel chỉ từ sự tồn tại của VPN adapter; trạng thái không xác minh được phải là Unknown.
- Khi VPN full-tunnel hoạt động, WebView, API, MCP, GitHub và media process chạy local sử dụng đường truyền hệ điều hành. VPN Windows không bao phủ Worker/agent chạy trên cloud; cloud egress phải được bảo vệ riêng.
- VPN không thay thế HTTPS, bảo vệ tài khoản, Egress Gateway, network enforcement hoặc MEM-007. VPN bảo vệ đường truyền tới VPN exit; Egress Gateway vẫn kiểm soát đích đến và chống bypass/SSRF.
- Cho phép người dùng bật chính sách Require VPN để cảnh báo/chặn workflow local khi trạng thái không đạt điều kiện. Không tự bật chính sách này hoặc làm gián đoạn workflow ngoài lựa chọn của người dùng.
- Chi tiết cấu hình, giới hạn, tiêu chí xác minh và lộ trình tại [System-wide Network Privacy](architecture/system-wide-network-privacy.md).

## Vai trò của các thành phần

| Thành phần | Vai trò |
|---|---|
| MultiAiChat@LongLou | Trung tâm nhập yêu cầu, chọn AI, giao việc, điều phối, thu thập và tổng hợp |
| AI WebView/providers hiện có | Nghiên cứu, phân tích, thiết kế, phản biện và tạo nội dung theo nhiệm vụ |
| Workflow Engine | Quản lý luồng công việc, task/run state và trải nghiệm người dùng hiện có |
| Universal Tool Connector | Kết nối MCP, API và agent adapters bằng typed capabilities |
| Code Mode Runtime (optional) | Điều phối nhiều typed tool calls bằng code sinh trong sandbox |
| Executor | Thực thi code trong môi trường cô lập, có giới hạn; Cloudflare Dynamic Workers là ứng viên POC |
| Execution Gateway | Enforce authorization từng operation, approval, audit, giới hạn tài nguyên, pause/cancel/revoke |
| System VPN | Mã hóa đường truyền Internet của máy Windows cho các workflow chạy cục bộ |
| Network Privacy Manager | Đọc trạng thái VPN/route, cảnh báo và thực hiện Privacy Preflight theo chính sách người dùng |
| Collector & Consolidator | Lưu phản hồi theo từng AI/nhiệm vụ, đối chiếu và tạo đầu ra hợp nhất |
| Document/Artifact output | Tài liệu và file có thể kiểm tra, chỉnh sửa, xuất hoặc bàn giao |
| Local folder / GitHub | Nơi lưu dự án, tài liệu, source và lịch sử phiên bản |
| IntelliJ IDEA / VS Code | IDE thực thi phát triển, build, run, debug và test |
| Người dùng / Product Owner | Chọn nhiệm vụ, kiểm tra kết quả, phê duyệt side effect và nghiệm thu |

## Nguyên tắc thiết kế

- **Reuse-first:** giữ nguyên ứng dụng, WebView/provider adapters, các chế độ workflow, cơ chế gửi/nhận và UI hiện có; chỉ bổ sung phần còn thiếu.
- **User-directed assignment:** người dùng chọn AI và phân công; hệ thống không tự áp đặt danh sách mô hình hay vai trò cố định.
- **Traceable outputs:** mỗi phần tổng hợp phải truy ngược được về AI/nhiệm vụ/phản hồi nguồn; không làm mất câu trả lời gốc.
- **No false consensus:** phát hiện và thể hiện mâu thuẫn; không tự biến nhiều ý kiến khác nhau thành một kết luận giả.
- **Human-controlled handoff:** xem trước nội dung và đích đến trước khi ghi file/push Git.
- **MCP-compatible:** MCP vẫn được giữ; Code Mode là lớp tùy chọn phía trên connector, không phải giao thức thay thế.
- **Least privilege:** code sinh chỉ gọi typed connector được inject; không có arbitrary network, shell, filesystem hoặc credential trực tiếp.
- **Gateway-enforced:** Gateway xác thực từng operation; approval phải gắn với đúng user/workspace/task/run, kế hoạch, tham số và target. Thay đổi đáng kể phải xin duyệt lại.
- **Cloud/local separation:** Cloudflare Worker không có quyền mặc định vào Windows, IntelliJ, terminal hoặc local Git workspace. Local execution cần trusted local Gateway/Agent riêng.
- **MEM-007:** chưa cho local process/filesystem/IDE execution đến khi có workspace isolation, gateway-only execution, least privilege, approval, audit, pause/stop/revoke và recovery.
- **System network privacy:** VPN full-tunnel là lớp bảo vệ đường truyền ở cấp OS; không phải Egress Gateway và không cấp thêm quyền thực thi.
- **Capability honesty:** mọi khả năng kết nối, tự động ghi file, mở IDE, chạy lệnh hoặc lấy kết quả phải được PoC trên môi trường thật. Nếu chưa xác minh thì ghi rõ là chưa triển khai/chưa xác minh.
- **Keep project code intact:** thay đổi định hướng Factory không được xóa, di chuyển hoặc viết lại source code của các project đang có.
- **Security:** không đưa credential, cookie, token, session secret, dữ liệu cá nhân hoặc transcript riêng vào repository public. Tôn trọng quyền truy cập và điều khoản của từng AI provider.

## Các năng lực cần phát triển trong MultiAiChat

1. Task assignment UI: chọn AI, tạo nhiệm vụ riêng, xác định đầu ra và theo dõi trạng thái.
2. Response collection: thu thập phản hồi đầy đủ, gắn với đúng AI, task và lượt chạy.
3. Consolidation workspace: xem từng kết quả, so sánh, xử lý mâu thuẫn và tạo bản tổng hợp.
4. Document/artifact generation: xuất DOCX/Markdown và các file dự án phù hợp.
5. Universal Tool Connector: typed adapters cho MCP, API và agent runtime.
6. Optional Code Mode: khám phá và phối hợp tool calls trong sandbox; giữ direct MCP fallback.
7. Execution Gateway: policy enforcement, approval, audit, quotas, timeout, cancellation và revocation.
8. Project destination: chọn local folder hoặc GitHub repo/branch, xem trước file thay đổi.
9. IDE handoff: mở đúng project/thư mục/tài liệu trong IDE; xác minh phương thức tích hợp trên IntelliJ và VS Code.
10. Feedback import: đưa kết quả build/test, lỗi và diff trở lại workspace.
11. Network Privacy Manager: hiển thị trạng thái VPN/route, cảnh báo và Privacy Preflight theo lựa chọn của người dùng.

## Phạm vi chưa được mặc định

Code Mode SDK, Cloudflare Dynamic Worker, MCP/API adapters, Execution Gateway, local agent, filesystem/terminal/IDE access, GitHub write và Network Privacy Manager chưa được xem là đã triển khai. Cần POC riêng về API maturity, security, cost, limits, failure handling và fallback. Cloudflare-specific executor phải nằm sau executor interface để có thể thay thế; direct MCP vẫn hoạt động khi Code Mode tắt.

## Tiêu chí hoàn thành một vòng phát triển

- Người dùng giao được các nhiệm vụ riêng cho các AI đã chọn.
- Workspace thu được phản hồi đúng AI/nhiệm vụ và giữ được nguồn gốc.
- Có bản tổng hợp thể hiện điểm chung, khác biệt, mâu thuẫn và phần còn mở.
- Xuất được tài liệu/artefact để người dùng kiểm tra.
- Bàn giao đúng thư mục/repository/branch mà người dùng chọn.
- Mở được project trong IDE mục tiêu và tiếp tục làm việc bằng AI assistant trong IDE.
- Có thể chạy thử, ghi nhận kết quả và quay lại workspace để cải tiến.
- Nếu bật Code Mode, mọi tool operation phải qua connector và Gateway; test được quyền hạn, approval, audit, cancellation, limits và direct-MCP fallback.
