# Trạng thái phiên AI Team — AI Software Factory

**Điểm lưu gần nhất:** 2026-11-30  
**Repository chuẩn:** \`IamLongLou/AI-Software-Factory\` (Public)  
**Mô hình repository:** Factory monorepo  
**Product Owner:** Người dùng  
**Trạng thái triển khai:** PowerShell Orchestrator và Execution Gateway chưa được triển khai.

## 1. Mô hình Factory

Factory tồn tại để học hỏi thông qua nghiên cứu, khám phá và thử nghiệm; prototype/sản phẩm được tạo khi hữu ích và khả thi. Telegram Auto Backup là sản phẩm thử nghiệm đầu tiên, không phải toàn bộ Factory.

- **Người dùng:** Commander / Founder / Product Owner và người quyết định cuối cùng.
- **ChatGPT Web:** cố vấn và đối tác thiết kế chính; hội thoại và prompt nội bộ nằm ở bộ nhớ Private.
- **Google AI Studio Build:** công cụ dựng scaffold/prototype ban đầu sau khi được duyệt.
- **PowerShell Orchestrator:** lớp điều khiển Factory đang được lên kế hoạch.
- **AI Agent:** nhân sự chuyên môn hóa, chịu ràng buộc về phạm vi và quyền thực thi.

## 2. Cấu trúc Monorepo

- Quy tắc và danh mục Factory dùng chung: README.md, AI_CONTEXT.md, PROJECTS.md và FACTORY_STATE.md tại root.
- Quy trình điều phối, mẫu bàn giao và bộ nhớ vận hành AI Team: \`ai-coordination/\`.
- Mã nguồn, trạng thái và artifact kỹ thuật của từng sản phẩm/thử nghiệm: \`projects/<project-id>/\`.
- Sản phẩm thử nghiệm đầu tiên: \`projects/telegram-auto-backup/\`.
- Bộ nhớ thảo luận ChatGPT là repository Private riêng; Orchestrator/Agent không được truy cập.

Việc chuyển sang monorepo đã được merge trong PR #4. Merge commit: \`4353e18fd59646e8c43b4d0796c4382c94582601\`. Cấu trúc mới là cấu trúc chuẩn hiện tại.

## 3. Quy tắc quản trị đã được chấp thuận

- Người dùng là người ra quyết định cuối cùng.
- Không ghi trực tiếp lên main, auto-merge/deploy hoặc thao tác Telegram thật nếu chưa được duyệt.
- Ưu tiên suy luận từ xa; không chạy model cục bộ theo mặc định.
- Dành quota Codex khan hiếm cho công việc quan trọng; mặc định chỉ một coding agent hoạt động tại một thời điểm.
- Free-first không có nghĩa là vô hạn; tuân thủ giới hạn và điều khoản provider.
- Tách Bộ nhớ thảo luận ChatGPT Private khỏi Bộ nhớ vận hành AI Team Public; chỉ chuyển nội dung đã duyệt và làm sạch.
- MEM-007: người dùng đã chọn ba ranh giới Execution Gateway — Workspace isolation, Gateway-only execution và Restricted GUI. Cơ chế Windows chi tiết vẫn còn mở; chưa có Gateway được triển khai.
- MEM-008: đã chấp thuận ranh giới monorepo và thư mục riêng cho từng project.

## 4. Công cụ AI đã sử dụng và trạng thái kiểm chứng

- ChatGPT Web: được sử dụng làm cố vấn nghiên cứu, phân tích và thiết kế.
- Google AI Studio Build: được sử dụng cho việc dựng scaffold/prototype ban đầu.
- Codex CLI: đã được dùng làm công cụ hỗ trợ coding/review. Không lưu mã profile, tên tài khoản hoặc thông tin xác thực vào repository Public.
- Gemini API: tích hợp gọi REST trực tiếp đã được thử nghiệm thành công; một lần kiểm tra ghi nhận model \`gemini-3.6-flash\`.
- PowerShell Orchestrator: đang thiết kế, chưa triển khai.
- Execution Gateway: đang thiết kế, chưa triển khai.

DeepSeek, Groq, Z.ai/GLM, Alibaba Qwen, Mistral, Cerebras, Cohere, Cloudflare Workers AI, OpenRouter và Ollama Cloud là ứng viên để đánh giá, không phải tích hợp đã hoạt động. Cần kiểm tra lại tính khả dụng, giá, quota, năng lực model và điều khoản trước khi kết nối.

Không đưa đường dẫn ổ đĩa cá nhân, vị trí secret, tên profile tài khoản hoặc cấu hình máy cụ thể lên repository Public. Chi tiết môi trường cục bộ chỉ nên được lưu ở nơi riêng tư và tối thiểu cần thiết.

## 5. Project hiện tại

- **Telegram Auto Backup – Desktop Edition:** xem \`projects/telegram-auto-backup/PROJECT_STATE.md\`.
- Kế hoạch Technical Spike đã chuẩn bị nhưng đang chờ Product Owner phê duyệt rõ ràng.
- Chưa có bằng chứng xác minh runtime Windows x64 trong TEST_REPORT.md.
- Project và thử nghiệm tương lai phải đăng ký trong PROJECTS.md và được cô lập dưới \`projects/<project-id>/\`.

## 6. Những thành phần chưa triển khai

- PowerShell Orchestrator.
- Kết nối/danh mục AI Provider Pool và tự động định tuyến.
- AI Employee Registry và hoạt động điều phối lực lượng nhân sự.
- Execution Gateway, thực thi ranh giới Workspace trên Windows, restricted process token, process supervisor và GUI adapter bị giới hạn.
- Đồng bộ tự động giữa hội thoại ChatGPT Private và bộ nhớ vận hành AI Team Public.

## 7. Bước tiếp theo

1. Tiếp tục nghiên cứu cơ chế thực thi ranh giới Workspace trên Windows cho Execution Gateway.
2. Tiếp tục thiết kế Company Structure, AI Employee Registry và quy trình SDLC.
3. Xác định chính sách định tuyến provider, quota và kiến trúc Orchestrator.
4. Chỉ bắt đầu Technical Spike của project hoặc triển khai hệ thống khi có phê duyệt rõ ràng từ Product Owner.
