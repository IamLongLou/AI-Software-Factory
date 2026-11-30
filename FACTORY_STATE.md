# Trạng thái AI Software Factory

**Cập nhật lần cuối:** 2026-11-30  
**Phạm vi:** Toàn bộ AI Software Factory. Chi tiết từng project nằm trong PROJECT_STATE.md tương ứng.  
**Repository:** Public theo chủ ý của Product Owner.

## Trạng thái tổng thể

- Đã xác lập định danh AI Software Factory và sứ mệnh ưu tiên học hỏi.
- Đã thống nhất các nguyên tắc ưu tiên miễn phí, chống phụ thuộc quota, tiết kiệm token và ưu tiên cloud.
- Đã thiết lập bộ nhớ vận hành AI Team để lưu các quyết định, trạng thái, tài liệu kỹ thuật và kết quả đã được xác minh của Factory.
- Đã tài liệu hóa quy trình bàn giao ba giai đoạn ChatGPT Web → Google AI Studio Build → Orchestrator.
- Đã thống nhất cấu trúc khái niệm AI Provider Pool / AI Employee Registry / Factory Operations.
- Mô hình tổ chức kết hợp và lực lượng chuyên gia vẫn đang được thiết kế.
- PowerShell Orchestrator chưa được triển khai.
- Execution Gateway vẫn đang được thiết kế; chưa có cơ chế thực thi trên Windows hoặc điều khiển máy tính nào được triển khai.
- Đã chấp thuận định hướng YandexGPT làm Cố vấn AI số 2, kết hợp đánh giá độc lập và tranh biện, kích hoạt thủ công và tự động qua GitHub. Đây mới là thiết kế; chưa có tài khoản/API/workflow/secrets được cấu hình hoặc kiểm thử.

## Các ranh giới Execution Gateway đã được duyệt

Người dùng xác nhận:
1. Workspace isolation.
2. Gateway-only execution.
3. Restricted GUI.

Đây là ranh giới kiến trúc, không phải bằng chứng Gateway đã được triển khai. Windows ACL, restricted token, process supervision và UI automation chi tiết vẫn còn phải nghiên cứu.

## Tổ chức repository

- Việc chuyển sang Factory monorepo đã hoàn tất tại PR #4.
- Các quy tắc và tài liệu dùng chung nằm ở root; các project nằm dưới `projects/<project-id>/`.
- Dự án Telegram nằm tại `projects/telegram-auto-backup/`.

## Các project

- **Telegram Auto Backup – Desktop Edition:** project thử nghiệm đầu tiên, tại `projects/telegram-auto-backup/`. Xem PROJECT_STATE.md của project.
- Project và thử nghiệm mới phải nằm dưới `projects/` và đăng ký trong PROJECTS.md.

## Công cụ và AI đã sử dụng / đã kiểm chứng

- **ChatGPT Web:** cố vấn nghiên cứu, phân tích và thiết kế.
- **Google AI Studio Build:** công cụ dựng scaffold/prototype ban đầu từ brief đã duyệt.
- **Codex CLI:** công cụ AI hỗ trợ coding/review; việc xác thực trước đây đã được kiểm chứng trên một số profile, nhưng không công khai mã profile hoặc thông tin tài khoản.
- **Gemini API:** tích hợp REST trực tiếp qua module PowerShell đã được thử nghiệm thành công; model phản hồi trong lần kiểm tra được ghi nhận là `gemini-3.6-flash`.
- **YandexGPT:** đã chấp thuận vai trò Cố vấn AI số 2 và kiến trúc tích hợp; chưa được kết nối hoặc kiểm thử.
- **PowerShell Orchestrator:** đang được thiết kế, chưa triển khai.
- DeepSeek, Groq, Z.ai/GLM, Alibaba Qwen, Mistral, Cerebras, Cohere, Cloudflare Workers AI, OpenRouter và Ollama Cloud là các ứng viên nghiên cứu, không được coi là tích hợp đang hoạt động nếu chưa kết nối và kiểm thử.

Không công khai đường dẫn ổ đĩa cá nhân, tên profile tài khoản, vị trí secret hoặc thông tin máy cụ thể không cần thiết. Danh sách trên phân biệt công cụ đã dùng với provider mới chỉ là ứng viên.

## Công việc thiết kế tiếp theo của Factory

1. Tiếp tục thiết kế cơ chế thực thi ranh giới Workspace trên Windows cho Execution Gateway.
2. Xác định cơ cấu công ty, AI Employee Registry và quy trình SDLC/đảm bảo chất lượng.
3. Thiết kế định tuyến provider, kiểm soát quota và kiến trúc Orchestrator.
4. Chuẩn bị kiểm chứng Yandex Cloud account, model, API, billing và quota; sau đó mới triển khai thử YandexGPT manual review qua GitHub Actions.
5. Chỉ triển khai sau khi người dùng chấp thuận rõ ràng phạm vi tương ứng.


## Làm rõ định hướng Human-led Multi-Agent — 2026-11-30

Factory là workbench phát triển phần mềm do con người chỉ huy, dùng nhiều AI cố vấn và coding agent để tăng tốc hoàn thiện sản phẩm; không định vị thành hệ thống AI tự trị.

Mục tiêu kép: Product Output (sản phẩm, prototype, code, test và artifact kỹ thuật) + Learning Output (kiến thức, kỹ thuật, phương pháp luận, lý do lựa chọn, trade-off và bài học). Học hỏi là ưu tiên tối thượng.

- Reuse-first: ưu tiên framework, coding agent và công cụ mã nguồn mở phù hợp.
- Free-first phân biệt Chat AI Web, CLI/agent dùng tài khoản/subscription và Provider API; không coi quota giữa các phương thức là có thể chuyển đổi.
- Google AI Studio Build là builder tùy chọn.
- Có thể chạy nhiều task song song trên worktree độc lập; một workspace/branch chỉ có một writer.
- Task Continuity là tiêu chí ưu tiên hàng đầu khi đánh giá Orchestrator.

Ứng viên nghiên cứu: Paperclip, Armada, OpenHands SDK, MetaGPT, ChatDev, LangGraph, Temporal, LiteLLM và OmniRoute. Chưa công cụ nào được chọn/cài đặt/tích hợp qua cập nhật này. Xem [TOOLING_LANDSCAPE.md](docs/factory/TOOLING_LANDSCAPE.md).

**Chưa quyết định:** Orchestrator, workflow engine, provider/runtime mapping, concurrency limit và cloud/local worker topology.  
**Chưa triển khai:** không cài công cụ mới, không tạo credential, không thay đổi Windows hoặc runtime sản phẩm trong cập nhật tài liệu này.


## Nguyên tắc tối thượng — Tận dụng trước, tự xây sau, hướng tới tự chủ

Factory ưu tiên dùng framework, phần mềm, coding agent và dịch vụ đã có để tối ưu thời gian/tốc độ; dành công sức cho nghiên cứu, học hỏi và sản phẩm thay vì viết lại thành phần phổ biến.

Thứ tự ưu tiên: Adopt → Adapt → Build → Own. Chỉ tự xây khi có khoảng trống rõ hoặc yêu cầu đặc thù/kiểm soát/bảo mật không được giải pháp sẵn có đáp ứng. Tự chủ dài hạn là từng bước làm chủ dữ liệu, trạng thái, chính sách và khả năng thay thế/tự vận hành thành phần cốt lõi; không đồng nghĩa tự viết lại toàn bộ hay self-host bằng mọi giá.

Nguyên tắc này được bổ sung vào MEM-010 và tài liệu mô hình vận hành. Chưa lựa chọn/cài đặt công cụ mới trong lần cập nhật này.
