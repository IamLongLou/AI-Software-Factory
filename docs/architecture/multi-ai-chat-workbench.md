# MultiAiChat@LongLou — Product Development Workbench

**Vai trò:** ứng dụng hiện có là trung tâm tương tác, điều phối và tổng hợp nhiều AI để hỗ trợ phát triển sản phẩm phần mềm từ ý tưởng đến sản phẩm chạy thử.

## 1. Hướng thiết kế

Giữ nguyên nền tảng MultiAiChat hiện tại: desktop app, AI WebView/providers, adapters, workflow modes, send/receive, session và giao diện. Phát triển tiếp các năng lực còn thiếu trên chính nền tảng đó.

Không tổ chức hệ thống theo năm tầng. Không tạo Builder riêng, SDLC Orchestrator độc lập hoặc IDE thay thế. IDE như IntelliJ IDEA và VS Code vẫn là môi trường phát triển thực tế.

## 2. Workflow

`User Input → AI Selection & Task Assignment → Multi-AI Execution → Optional Tool Orchestration → Response Collection → Consolidation → Document/Artifact Output → Local/GitHub Handoff → IDE Development → Build/Run/Test → Feedback to MultiAiChat`

Chi tiết từng bước, vai trò và tiêu chí hoàn thành được mô tả tại [Product Development Workflow](../product-development-workflow.md).

## 3. Năng lực sản phẩm

| Năng lực | Mô tả |
|---|---|
| Project intake | Nhập mục tiêu, yêu cầu, bối cảnh và dữ liệu |
| AI selection | Chọn các provider/model đã tích hợp trong workspace |
| Task assignment | Giao nhiệm vụ khác nhau cho từng AI; xác định đầu ra |
| Execution tracking | Theo dõi tiến độ, lỗi, timeout và phản hồi |
| Response collection | Lưu phản hồi đúng AI, task và run |
| Consolidation | So sánh, đối chiếu, chỉ ra mâu thuẫn và tạo kết quả thống nhất |
| Document/artifact output | Tạo DOCX, Markdown, đặc tả, thiết kế, kế hoạch và file dự án |
| Universal Tool Connector | Kết nối typed capabilities qua MCP, API và agent adapters |
| Optional Code Mode | Sinh và chạy code điều phối nhiều connector calls trong sandbox |
| Execution Gateway | Enforce authorization, approval, audit, limits, pause/cancel/revoke |
| Project handoff | Chọn local folder hoặc GitHub repo/branch; xem trước file thay đổi |
| IDE handoff | Mở project/tài liệu trong IntelliJ IDEA hoặc VS Code |
| Development feedback | Nhận kết quả build/run/test và lỗi để tiếp tục giao việc cho AI |

## 4. Vai trò thành phần

- **MultiAiChat:** giao diện và workflow trung tâm; giữ nguyên providers, adapters và persistence hiện có.
- **AI WebView/providers:** thực hiện nhiệm vụ theo phân công.
- **Universal Tool Connector:** chuẩn hóa MCP, API và agent adapters thành các typed capabilities có phạm vi rõ.
- **Code Mode Runtime (optional):** cho phép AI phối hợp nhiều tool calls bằng code sinh trong sandbox; không thay workflow engine hoặc MCP.
- **Executor:** cung cấp môi trường cô lập; Cloudflare Dynamic Workers chỉ là ứng viên POC, sau executor interface.
- **Execution Gateway:** kiểm soát quyền từng operation, phê duyệt side effect, audit và giới hạn tài nguyên.
- **System VPN:** lớp VPN full-tunnel ở cấp Windows để bảo vệ đường truyền của mọi workflow chạy cục bộ; Proton VPN Free là lựa chọn ban đầu có thể thay thế.
- **Network Privacy Manager:** thành phần provider-neutral, mặc định chỉ đọc trạng thái VPN/route và cảnh báo; không cài đặt hoặc tự cấu hình VPN.
- **Collector/Consolidator:** thu nhận, truy xuất nguồn và tổng hợp.
- **IDE + AI assistant:** triển khai code, build, run, debug và test.
- **Người dùng/PO:** quyết định nhiệm vụ, kiểm tra kết quả, phê duyệt side effect và nghiệm thu.

## 5. Security and execution boundaries

- Code sinh chỉ gọi typed connector được inject; không cấp arbitrary `fetch`, network egress, shell, filesystem path hoặc credential.
- MCP tiếp tục được hỗ trợ; direct MCP là fallback khi Code Mode không phù hợp hoặc bị tắt.
- Cloud executor không có quyền mặc định vào Windows, IntelliJ, terminal hoặc local Git workspace.
- VPN trên Windows chỉ bảo vệ traffic chạy tại thiết bị; không bao phủ Worker/agent trên cloud. Môi trường cloud cần egress/privacy control riêng.
- VPN không thay thế Egress Gateway, network enforcement hoặc MEM-007; đây là các lớp bảo vệ với mục tiêu khác nhau.
- Không bundle VPN client hoặc lưu credential VPN trong MultiAiChat. Network Privacy Manager chỉ đọc trạng thái; Require VPN là chính sách người dùng tự bật.
- Local execution cần trusted local Gateway/Agent và chỉ được bật sau khi đạt MEM-007.
- Approval phải ràng buộc với user/workspace/task/run, operation plan, arguments và target; thay đổi operation cần approval mới.
- Không tự commit vào protected branch, merge, release hoặc deploy; PO giữ quyền review/approval/merge.

## 6. Tích hợp cần xác minh

Cloudflare Code Mode SDK/Dynamic Worker, connector adapters, Gateway, local agent, filesystem, GitHub write, terminal, build/test và Network Privacy Manager chưa được xem là khả năng đã triển khai chỉ dựa trên tài liệu thiết kế. Mỗi tích hợp cần POC, xác minh quyền, chi phí, giới hạn và fallback. Xem [Cloudflare Code Mode Integration](cloudflare-code-mode-integration.md) và [System-wide Network Privacy](system-wide-network-privacy.md).

## 7. Nguyên tắc

- Reuse-first; không tạo workflow engine hoặc orchestrator song song.
- Không ép một model hoặc vai trò AI cố định.
- Giữ nguyên phản hồi nguồn và traceability.
- Không che giấu mâu thuẫn giữa các AI.
- Không tự ghi đè repository hoặc push khi chưa xác nhận.
- Không gửi dữ liệu riêng/secret lên repository public.
