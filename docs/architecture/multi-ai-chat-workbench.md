# MultiAiChat@LongLou — Không gian làm việc phát triển sản phẩm

**Vai trò:** workbench trung tâm để phối hợp nhiều AI, thu thập kết quả và hỗ trợ phát triển sản phẩm phần mềm.

## 1. Nền tảng

MultiAiChat@LongLou tiếp tục phát triển trên nền tảng desktop app hiện có: AI WebView/providers, adapters, workflow modes, cơ chế gửi/nhận, session và giao diện. IntelliJ IDEA, VS Code hoặc IDE khác là môi trường phát triển bên ngoài ứng dụng.

## 2. Workflow

`User Input → AI Selection & Task Assignment → Multi-AI Execution → Response Collection → Consolidation → Document/Artifact Output → Project Handoff → IDE Development → Build/Run/Test → Feedback`

Chi tiết tại [Product Development Workflow](../product-development-workflow.md).

## 3. Năng lực sản phẩm

| Năng lực | Mô tả |
|---|---|
| Project intake | Nhập mục tiêu, yêu cầu, bối cảnh và dữ liệu |
| AI selection | Chọn provider/model đã tích hợp |
| Task assignment | Giao nhiệm vụ riêng cho từng AI |
| Execution tracking | Theo dõi tiến độ, lỗi và phản hồi |
| Response collection | Thu thập kết quả theo AI và nhiệm vụ |
| Consolidation | So sánh và tổng hợp kết quả |
| Document/artifact output | Tạo DOCX, Markdown, đặc tả, thiết kế và file dự án |
| Universal Tool Connector | Kết nối MCP, API và agent adapters |
| Project handoff | Bàn giao dự án vào thư mục hoặc GitHub |
| IDE handoff | Mở dự án trong IntelliJ IDEA, VS Code hoặc IDE khác |
| Development feedback | Tiếp nhận kết quả build/run/test để tiếp tục cải tiến |

## 4. Thành phần

- **MultiAiChat:** giao diện và workflow trung tâm.
- **AI WebView/providers:** thực hiện nhiệm vụ theo phân công.
- **Universal Tool Connector:** kết nối các công cụ, API và agent.
- **Collector/Consolidator:** thu nhận, so sánh và tổng hợp kết quả.
- **IDE + AI assistant:** triển khai code, build, run, debug và test.
- **Người dùng:** lựa chọn nhiệm vụ, công cụ và hướng phát triển.

## 5. Tích hợp đang nghiên cứu

Connector adapters, GitHub integration, Project Viewer, IDE/agent integration, filesystem và build/test automation được mô tả trong tài liệu nghiên cứu tương ứng. Tình trạng từng năng lực được cập nhật trong [Factory State](../operations/factory-state.md).
