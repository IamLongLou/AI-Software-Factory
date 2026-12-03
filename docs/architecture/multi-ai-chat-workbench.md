# MultiAiChat@LongLou — Product Development Workbench

**Vai trò:** ứng dụng hiện có là trung tâm tương tác, điều phối và tổng hợp nhiều AI để hỗ trợ phát triển sản phẩm phần mềm từ ý tưởng đến sản phẩm chạy thử.

## 1. Hướng thiết kế

Giữ nguyên nền tảng MultiAiChat hiện tại: desktop app, AI WebView/providers, adapters, workflow modes, send/receive, session và giao diện. Phát triển tiếp các năng lực còn thiếu trên chính nền tảng đó.

Không tổ chức hệ thống theo năm tầng. Không tạo Builder riêng, SDLC Orchestrator độc lập hoặc IDE thay thế. IDE như IntelliJ IDEA và VS Code vẫn là môi trường phát triển thực tế.

## 2. Workflow

`User Input → AI Selection & Task Assignment → Multi-AI Execution → Response Collection → Consolidation → Document/Artifact Output → Local/GitHub Handoff → IDE Development → Build/Run/Test → Feedback to MultiAiChat`

Chi tiết từng bước, vai trò và tiêu chí hoàn thành được mô tả tại [Product Development Workflow](../product-development-workflow.md).

## 3. Năng lực sản phẩm

| Năng lực | Mô tả |
|---|---|
| Project intake | Nhập mục tiêu, yêu cầu, bối cảnh và dữ liệu |
| AI selection | Chọn các provider/model đã tích hợp trong workspace |
| Task assignment | Giao nhiệm vụ khác nhau cho từng AI; xác định đầu ra |
| Execution tracking | Theo dõi tiến độ, lỗi, timeout và phản hồi |
| Response collection | Lưu phản hồi đúng AI, task và lượt chạy |
| Consolidation | So sánh, đối chiếu, chỉ ra mâu thuẫn và tạo kết quả thống nhất |
| Document/artifact output | Tạo DOCX, Markdown, đặc tả, thiết kế, kế hoạch và file dự án |
| Project handoff | Chọn local folder hoặc GitHub repo/branch; xem trước file thay đổi |
| IDE handoff | Mở project/tài liệu trong IntelliJ IDEA hoặc VS Code |
| Development feedback | Nhận kết quả build/run/test và lỗi để tiếp tục giao việc cho AI |

## 4. Vai trò thành phần

- **MultiAiChat:** giao diện và điều phối trung tâm.
- **AI WebView/providers:** thực hiện nhiệm vụ theo phân công.
- **Collector/Consolidator:** thu nhận, truy xuất nguồn và tổng hợp.
- **Document/Artifact output:** kết quả có thể kiểm tra, chỉnh sửa và bàn giao.
- **GitHub/local project:** lưu tài liệu và source.
- **IDE + AI assistant:** triển khai code, build, run, debug và test.
- **Người dùng:** quyết định nhiệm vụ, kiểm tra kết quả, xác nhận ghi file/push và nghiệm thu.

## 5. Tích hợp cần xác minh

Các phương thức kết nối IDE, local filesystem, GitHub, terminal và build/test chưa được xem là khả năng đã triển khai chỉ dựa trên tài liệu thiết kế. Mỗi tích hợp cần PoC, xác minh quyền và ghi nhận giới hạn thực tế.

## 6. Nguyên tắc

- Reuse-first; giữ chức năng hiện có.
- Không ép một model hoặc vai trò AI cố định.
- Giữ nguyên phản hồi nguồn và traceability.
- Không che giấu mâu thuẫn giữa các AI.
- Không tự ghi đè repository hoặc push khi chưa xác nhận.
- Không gửi dữ liệu riêng/secret lên repository public.
