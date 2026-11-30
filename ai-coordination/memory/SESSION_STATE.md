# Trạng thái phiên AI Team — AI Software Factory

**Điểm lưu gần nhất:** 2026-11-30  
**Repository chuẩn:** `IamLongLou/AI-Software-Factory` (Public)  
**Mô hình repository:** Factory monorepo  
**Product Owner:** Người dùng  
**Trạng thái triển khai:** PowerShell Orchestrator, Execution Gateway và tích hợp YandexGPT chưa được triển khai.

## 1. Mô hình Factory

Factory tồn tại để học hỏi thông qua nghiên cứu, khám phá và thử nghiệm; prototype/sản phẩm được tạo khi hữu ích và khả thi. Telegram Auto Backup là sản phẩm thử nghiệm đầu tiên, không phải toàn bộ Factory.

- **Người dùng:** Commander / Founder / Product Owner và người quyết định cuối cùng.
- **ChatGPT Web:** cố vấn nghiên cứu, phân tích và thiết kế.
- **YandexGPT:** Cố vấn AI số 2 đã được chấp thuận về định hướng; thực hiện đánh giá độc lập trước, sau đó tranh biện với quan điểm ChatGPT. Chưa kết nối API.
- **Google AI Studio Build:** công cụ dựng scaffold/prototype ban đầu sau khi được duyệt.
- **PowerShell Orchestrator:** lớp điều khiển Factory đang được lên kế hoạch.
- **AI Agent:** nhân sự chuyên môn hóa, chịu ràng buộc về phạm vi và quyền thực thi.

## 2. Cấu trúc Monorepo

- Quy tắc và danh mục Factory dùng chung: README.md, AI_CONTEXT.md, PROJECTS.md và FACTORY_STATE.md tại root.
- Quy trình điều phối, mẫu bàn giao và bộ nhớ vận hành AI Team: `ai-coordination/`.
- Mã nguồn, trạng thái và artifact kỹ thuật của từng sản phẩm/thử nghiệm: `projects/<project-id>/`.
- Sản phẩm thử nghiệm đầu tiên: `projects/telegram-auto-backup/`.

Việc chuyển sang monorepo đã được merge trong PR #4. Merge commit: `4353e18fd59646e8c43b4d0796c4382c94582601`. Cấu trúc mới là cấu trúc chuẩn hiện tại.

## 3. Quy tắc quản trị đã được chấp thuận

- Người dùng là người ra quyết định cuối cùng.
- Không ghi trực tiếp lên main, auto-merge/deploy hoặc thao tác Telegram thật nếu chưa được duyệt.
- Ưu tiên suy luận từ xa; không chạy model cục bộ theo mặc định.
- Dành quota Codex khan hiếm cho công việc quan trọng; mặc định chỉ một coding agent hoạt động tại một thời điểm.
- Free-first không có nghĩa là vô hạn; tuân thủ giới hạn và điều khoản provider.
- Chỉ công bố tài liệu kỹ thuật/vận hành, trạng thái và kết quả đã được duyệt; không công khai credential hoặc dữ liệu cá nhân.
- MEM-007: người dùng đã chọn ba ranh giới Execution Gateway — Workspace isolation, Gateway-only execution và Restricted GUI. Cơ chế Windows chi tiết vẫn còn mở; chưa có Gateway được triển khai.
- MEM-008: đã chấp thuận ranh giới monorepo và thư mục riêng cho từng project.
- MEM-009: đã chấp thuận YandexGPT làm Cố vấn AI số 2, với independent review trước và debate/counter-review sau; hỗ trợ kích hoạt thủ công và tự động qua GitHub. Đây là phê duyệt định hướng/kiến trúc, chưa phải phê duyệt phát sinh chi phí hoặc triển khai workflow.

## 4. Công cụ AI đã sử dụng và trạng thái kiểm chứng

- ChatGPT Web: được sử dụng làm cố vấn nghiên cứu, phân tích và thiết kế.
- Google AI Studio Build: được sử dụng cho việc dựng scaffold/prototype ban đầu.
- Codex CLI: đã được dùng làm công cụ hỗ trợ coding/review. Không lưu mã profile, tên tài khoản hoặc thông tin xác thực vào repository Public.
- Gemini API: tích hợp gọi REST trực tiếp đã được thử nghiệm thành công; một lần kiểm tra ghi nhận model `gemini-3.6-flash`.
- YandexGPT: vai trò và thiết kế đã được chấp thuận, tài liệu nằm tại `ai-coordination/providers/YANDEXGPT_ADVISOR_DESIGN.md`; chưa xác minh tài khoản, billing, model, quota, API key hoặc kết nối GitHub.
- PowerShell Orchestrator: đang thiết kế, chưa triển khai.
- Execution Gateway: đang thiết kế, chưa triển khai.

DeepSeek, Groq, Z.ai/GLM, Alibaba Qwen, Mistral, Cerebras, Cohere, Cloudflare Workers AI, OpenRouter và Ollama Cloud là ứng viên để đánh giá, không phải tích hợp đã hoạt động. Cần kiểm tra lại tính khả dụng, giá, quota, năng lực model và điều khoản trước khi kết nối.

Không đưa đường dẫn ổ đĩa cá nhân, vị trí secret, tên profile tài khoản hoặc cấu hình máy cụ thể lên repository Public.

## 5. Project hiện tại

- **Telegram Auto Backup – Desktop Edition:** xem `projects/telegram-auto-backup/PROJECT_STATE.md`.
- Kế hoạch Technical Spike đã chuẩn bị nhưng đang chờ Product Owner phê duyệt rõ ràng.
- Chưa có bằng chứng xác minh runtime Windows x64 trong TEST_REPORT.md gần nhất.
- Project và thử nghiệm tương lai phải đăng ký trong PROJECTS.md và được cô lập dưới `projects/<project-id>/`.

## 6. Những thành phần chưa triển khai

- PowerShell Orchestrator.
- Kết nối/danh mục AI Provider Pool và tự động định tuyến.
- AI Employee Registry và hoạt động điều phối lực lượng nhân sự.
- Execution Gateway, thực thi ranh giới Workspace trên Windows, restricted process token, process supervisor và GUI adapter bị giới hạn.
- YandexGPT GitHub Actions adapter/workflows và quy trình tự động review/debate.
- Cơ chế đồng bộ trạng thái vận hành giữa các công cụ AI.

## 7. Bước tiếp theo

1. Kiểm tra Yandex Cloud account, billing, model khả dụng, API, quota và giá; chưa tạo secret hoặc bật workflow trong bước xác minh này.
2. Sau khi xác minh chi phí/quota và được Product Owner cho phép triển khai, thử gọi API YandexGPT tối thiểu từ môi trường an toàn.
3. Tiếp tục nghiên cứu cơ chế thực thi ranh giới Workspace trên Windows cho Execution Gateway.
4. Tiếp tục thiết kế Company Structure, AI Employee Registry, quy trình SDLC và chính sách định tuyến provider/quota cho Orchestrator.
5. Chỉ bắt đầu Technical Spike của project hoặc triển khai hệ thống khi có phê duyệt rõ ràng từ Product Owner.


## 8. Làm rõ định hướng Human-led Multi-Agent — 2026-11-30

Product Owner làm rõ Factory không nhằm trở thành công ty AI tự trị. Đây là workbench phát triển phần mềm do con người chỉ huy, dùng nhiều AI cố vấn và coding agent để tăng tốc nghiên cứu, xây dựng, kiểm thử và hoàn thiện sản phẩm.

Mục tiêu kép: Product Output (sản phẩm, prototype, code, test, tài liệu và artifact kỹ thuật) + Learning Output (kiến thức, kỹ thuật, phương pháp luận, lý do lựa chọn, trade-off và bài học). Học hỏi là ưu tiên tối thượng.

Nguyên tắc mới được làm rõ:
- Reuse-first: ưu tiên framework/coding agent/mã nguồn mở phù hợp trước khi tự xây.
- Free-first phân biệt Chat AI Web, CLI/subscription và Provider API; không coi quota các kênh này có thể chuyển đổi.
- Google AI Studio Build là builder tùy chọn.
- Có thể chạy nhiều agent trên worktree độc lập; mỗi workspace/branch chỉ có một writer.
- Task Continuity là tiêu chí kiến trúc ưu tiên hàng đầu.

Paperclip, Armada, OpenHands SDK, MetaGPT, ChatDev, LangGraph, Temporal, LiteLLM và OmniRoute chỉ là ứng viên nghiên cứu; chưa công cụ nào được chọn/cài đặt/tích hợp. Xem [OPERATING_MODEL.md](../../docs/factory/OPERATING_MODEL.md) và [TOOLING_LANDSCAPE.md](../../docs/factory/TOOLING_LANDSCAPE.md).

## 9. Bước tiếp theo

1. Đánh giá Paperclip và Armada theo human control, Task Continuity, coding CLI, Windows fit và mức dễ vận hành.
2. Làm PoC trong workspace mẫu; chưa cài đồng loạt công cụ hay thay đổi cấu hình máy.
3. Kiểm chứng riêng Chat AI Web, CLI subscription và API của từng provider.
4. Xác định cách xuất Product Output và Learning Output.
5. Chỉ chọn Orchestrator sau khi so sánh và có bằng chứng; ưu tiên tái sử dụng hơn tự xây.
