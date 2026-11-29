# Trạng thái AI Software Factory

**Cập nhật lần cuối:** 2026-11-30  
**Phạm vi:** Toàn bộ AI Software Factory. Chi tiết từng project nằm trong PROJECT_STATE.md tương ứng.  
**Repository:** Public theo chủ ý của Product Owner.

## Trạng thái tổng thể

- Đã xác lập định danh AI Software Factory và sứ mệnh ưu tiên học hỏi.
- Đã thống nhất các nguyên tắc ưu tiên miễn phí, chống phụ thuộc quota, tiết kiệm token và ưu tiên cloud.
- Đã thiết lập hai không gian bộ nhớ có ranh giới riêng: Bộ nhớ thảo luận ChatGPT Private và bộ nhớ vận hành AI Team trong repository Factory Public, chỉ nhận nội dung đã được duyệt và làm sạch.
- Đã tài liệu hóa quy trình bàn giao ba giai đoạn ChatGPT Web → Google AI Studio Build → Orchestrator.
- Đã thống nhất cấu trúc khái niệm AI Provider Pool / AI Employee Registry / Factory Operations.
- Mô hình tổ chức kết hợp và lực lượng chuyên gia vẫn đang được thiết kế.
- PowerShell Orchestrator chưa được triển khai.
- Execution Gateway vẫn đang được thiết kế; chưa có cơ chế thực thi trên Windows hoặc điều khiển máy tính nào được triển khai.

## Các ranh giới Execution Gateway đã được duyệt

Người dùng xác nhận:
1. Workspace isolation.
2. Gateway-only execution.
3. Restricted GUI.

Đây là ranh giới kiến trúc, không phải bằng chứng Gateway đã được triển khai. Windows ACL, restricted token, process supervision và UI automation chi tiết vẫn còn phải nghiên cứu.

## Tổ chức repository

- Việc chuyển sang Factory monorepo đã hoàn tất tại PR #4.
- Merge commit: \`4353e18fd59646e8c43b4d0796c4382c94582601\`.
- Các quy tắc và tài liệu dùng chung nằm ở root; các project nằm dưới \`projects/<project-id>/\`.
- Dự án Telegram nằm tại \`projects/telegram-auto-backup/\`.

## Các project

- **Telegram Auto Backup – Desktop Edition:** project thử nghiệm đầu tiên, tại \`projects/telegram-auto-backup/\`. Xem PROJECT_STATE.md của project.
- Project và thử nghiệm mới phải nằm dưới \`projects/\` và đăng ký trong PROJECTS.md.

## Công cụ và AI đã sử dụng / đã kiểm chứng

- **ChatGPT Web:** cố vấn nghiên cứu, phân tích và thiết kế.
- **Google AI Studio Build:** công cụ dựng scaffold/prototype ban đầu từ brief đã duyệt.
- **Codex CLI:** công cụ AI hỗ trợ coding/review; việc xác thực trước đây đã được kiểm chứng trên một số profile, nhưng không công khai mã profile hoặc thông tin tài khoản.
- **Gemini API:** tích hợp REST trực tiếp qua module PowerShell đã được thử nghiệm thành công; model phản hồi trong lần kiểm tra được ghi nhận là \`gemini-3.6-flash\`.
- **PowerShell Orchestrator:** đang được thiết kế, chưa triển khai.
- DeepSeek, Groq, Z.ai/GLM, Alibaba Qwen, Mistral, Cerebras, Cohere, Cloudflare Workers AI, OpenRouter và Ollama Cloud là các ứng viên nghiên cứu, không được coi là tích hợp đang hoạt động nếu chưa kết nối và kiểm thử.

Không công khai đường dẫn ổ đĩa cá nhân, tên profile tài khoản, vị trí secret hoặc thông tin máy cụ thể không cần thiết. Danh sách trên phân biệt công cụ đã dùng với provider mới chỉ là ứng viên.

## Công việc thiết kế tiếp theo của Factory

1. Tiếp tục thiết kế cơ chế thực thi ranh giới Workspace trên Windows cho Execution Gateway.
2. Xác định cơ cấu công ty, AI Employee Registry và quy trình SDLC/đảm bảo chất lượng.
3. Thiết kế định tuyến provider, kiểm soát quota và kiến trúc Orchestrator.
4. Chỉ triển khai sau khi người dùng chấp thuận rõ ràng phạm vi tương ứng.
