# Quy trình phát triển sản phẩm bằng MultiAiChat

**MultiAiChat@LongLou** là workbench thuộc phân hệ Software Factory. Ứng dụng phối hợp các AI WebView/provider hiện có, thu thập kết quả và hỗ trợ người dùng phát triển sản phẩm.

## Luồng làm việc

1. **User Input:** nhập mục tiêu, bối cảnh, dữ liệu và yêu cầu.
2. **AI & Task Assignment:** chọn AI và giao nhiệm vụ cụ thể.
3. **Multi-AI Execution:** chạy workflow qua WebView/adapters hiện có.
4. **Collect & Consolidate:** thu thập phản hồi, so sánh kết quả và nhận diện điểm khác biệt.
5. **Document & Artifact Output:** tạo tài liệu, đặc tả, thiết kế, kế hoạch, mã nguồn hoặc tệp hỗ trợ.
6. **Project Handoff:** bàn giao sản phẩm vào thư mục hoặc repository.
7. **IDE Development:** tiếp tục phát triển bằng IntelliJ IDEA, VS Code hoặc IDE phù hợp.
8. **Build, Run & Test:** biên dịch, chạy và kiểm thử dự án.
9. **Feedback Loop:** đưa lỗi, kết quả và yêu cầu mới về MultiAiChat để tiếp tục cải tiến.

## Thành phần

| Thành phần | Vai trò |
|---|---|
| MultiAiChat@LongLou | Workbench phối hợp AI |
| AI WebView/providers | Nghiên cứu, phân tích, thiết kế và phản biện |
| Workflow Engine | Quản lý task và trạng thái workflow |
| Universal Tool Connector | Kết nối MCP, API và agent adapters |
| Collector & Consolidator | Thu thập, so sánh và tổng hợp phản hồi |
| Document/Artifact output | Tạo tài liệu và tệp dự án |
| Local folder / GitHub | Nơi lưu dự án và lịch sử phiên bản |
| IntelliJ IDEA / VS Code | Môi trường phát triển, build, run và test |

## Các năng lực đang được nghiên cứu

- Giao nhiệm vụ riêng cho từng AI và theo dõi tiến độ.
- Thu thập phản hồi, lưu nguồn gốc và tạo bản tổng hợp.
- Xuất DOCX/Markdown và các định dạng dự án.
- Kết nối MCP, API và coding agent.
- Bàn giao dự án và đồng bộ với IDE.
- Nhập kết quả build/test và tiếp tục vòng cải tiến.

Các tích hợp đang ở giai đoạn nghiên cứu hoặc thử nghiệm được ghi trạng thái tương ứng trong tài liệu dự án.
