# Trạng thái AI Software Factory

**Cập nhật:** 2026-11-30  
**Phạm vi:** Toàn Factory  
**Repository:** `IamLongLou/AI-Software-Factory` — Public  
**Nguồn chuẩn:** tài liệu đã merge vào `main`; nội dung ở branch/PR chưa được xem là baseline chính thức.

## 1. Trạng thái tổng thể

AI Software Factory đã xác lập mô hình **Human-led Multi-Agent Software Development Workbench**. Con người giữ quyền chỉ huy; nhiều AI cố vấn và execution agent hỗ trợ nghiên cứu, xây dựng, kiểm thử và hoàn thiện sản phẩm.

Factory theo đuổi hai đầu ra:
- **Learning Output:** kiến thức, phương pháp, lý do lựa chọn, trade-off, kiểm chứng và bài học. Đây là ưu tiên tối thượng.
- **Product Output:** phần mềm, tính năng, prototype, code, test, tài liệu và artifact kỹ thuật.

Nguyên tắc chiến lược: **Adopt → Adapt → Build → Own**. Ưu tiên tận dụng công cụ có sẵn, tích hợp mỏng, chỉ tự xây phần thiếu và từng bước làm chủ thành phần cốt lõi.

## 2. Baseline đã được chấp thuận

- Người dùng là Commander / Product Owner và có quyết định cuối cùng.
- Factory không phải hệ thống AI tự trị hoặc công ty AI tự vận hành.
- Có thể phối hợp nhiều AI cố vấn và coding agent; vai trò logic không gắn cứng với model/provider.
- YandexGPT được chấp thuận làm Advisor 02: blind independent review trước, debate/counter-review sau; hỗ trợ kích hoạt thủ công và tự động qua GitHub ở cấp thiết kế.
- Google AI Studio Build là builder tùy chọn, không phải Orchestrator hoặc bước bắt buộc.
- Free-first phải phân biệt Chat AI Web, coding CLI/subscription và Provider API; không coi quota giữa các phương thức là có thể chuyển đổi và không né giới hạn provider.
- Task Continuity là tiêu chí kỹ thuật ưu tiên hàng đầu.
- Parallelism có kiểm soát: task độc lập có thể chạy trên worktree riêng; mỗi workspace/branch chỉ có một writer.
- Ưu tiên cloud inference, local-light, least privilege và human approval.
- Không auto-merge, auto-release hoặc auto-deploy.

## 3. Thành phần và mức độ sẵn sàng

| Thành phần | Trạng thái hiện tại |
|---|---|
| Factory monorepo và tài liệu dùng chung | Đã hợp nhất; xem PR #4 |
| GitHub làm không gian lưu mã nguồn, quyết định và artifact | Đang sử dụng |
| ChatGPT Web / Advisor 01 | Đã sử dụng cho tư vấn, nghiên cứu và thiết kế |
| YandexGPT / Advisor 02 | Đã thiết kế và chấp thuận vai trò; chưa xác minh account, billing, model, API, quota hoặc workflow |
| Google AI Studio Build | Đã sử dụng cho scaffold/prototype; chỉ là lựa chọn tùy tình huống |
| Codex CLI | Đã được sử dụng cho coding/review trong các phiên trước; cần xác minh runtime/auth hiện tại trước khi tự động hóa |
| Gemini API | Đã ghi nhận thử nghiệm gọi REST trực tiếp thành công; cần xác minh lại model, quota và cấu hình trước khi phụ thuộc |
| Orchestrator / Control Plane | Chưa chọn công cụ, chưa triển khai |
| Execution Gateway | Ba ranh giới cấp cao đã được chấp thuận; chưa triển khai cơ chế thực thi Windows |
| Provider routing / AI Agent Registry | Chưa triển khai thành hệ thống vận hành |
| Telegram Auto Backup | Project thử nghiệm đầu tiên; Technical Spike vẫn chờ Product Owner phê duyệt |

PowerShell có thể được xem xét như công cụ local/integration nếu phù hợp; chưa được chọn làm toàn bộ nền tảng Orchestrator.

## 4. Orchestrator và Task Continuity

Chưa chọn giữa tự xây, framework Multi-Agent, Hybrid hoặc Hybrid + Durable Workflow Engine. Cũng chưa chọn Paperclip, Armada, OpenHands SDK, LangGraph, Temporal, database-backed task engine hay giải pháp khác.

Shortlist hiện tại:
- Paperclip — Control Plane / agent management.
- Armada — coding orchestration / mission / worktree.
- OpenHands SDK — execution runtime.
- MetaGPT, ChatDev — tham khảo workflow nhiều vai trò.
- LangGraph — agent graph/checkpoint.
- Temporal — durable workflow.
- LiteLLM, OmniRoute — API gateway/routing.

Đây là ứng viên nghiên cứu, không phải stack được chọn/cài đặt. Chỉ lựa chọn sau khi kiểm tra tài liệu hiện hành, license, bảo mật, adapter/runtime, Windows/cloud fit và PoC thực tế.

Task Continuity cần được kiểm chứng qua worker crash, mất mạng, quota/rate limit, retry/side effect, takeover, single-writer và quyền pause/stop.

## 5. Quy tắc an toàn và quản trị

- Mọi hành động chỉ trong phạm vi được giao và quyền tối thiểu cần thiết.
- Không tắt Defender, Firewall, antivirus hoặc làm yếu bảo mật Windows.
- Không tự nâng quyền, xóa dữ liệu ngoài workspace hoặc triển khai thay đổi hệ thống khi chưa duyệt.
- Không ghi secret hoặc dữ liệu nhạy cảm vào repo, log hay prompt.
- Mọi thay đổi vào `main` qua PR; Product Owner phê duyệt merge.
- Đánh giá bằng diff, commit, test evidence, log đã lọc secret và artifact thực tế.

## 6. Project hiện tại

**Telegram Auto Backup – Desktop Edition** nằm tại `projects/telegram-auto-backup/`. Kiến trúc và kế hoạch Technical Spike đã được chuẩn bị. Technical Spike vẫn ở trạng thái chờ phê duyệt; không tự động bắt đầu từ việc phát triển Factory.

Xem `projects/telegram-auto-backup/PROJECT_STATE.md` để biết trạng thái chi tiết của project.

## 7. Trạng thái tài liệu và bước tiếp theo

**Đã hoàn tất đồng bộ baseline tài liệu ngày 2026-11-30:**
- Public PR #12 đã merge vào `main`; merge commit `30781250323fffc8db3d7ccaa805c73de0b8d80c`.
- Private memory PR #3 đã merge vào `main`; merge commit `7cd4505626315969de2a2011f948d866ceb8c033`.
- Repo Public vẫn là Public; repo bộ nhớ vẫn là Private.
- Các tài liệu hiện hành đã được đồng bộ theo Human-led Multi-Agent, Learning-first và Adopt → Adapt → Build → Own.

**Bước tiếp theo — Tham mưu số 02 (YandexGPT), manual-first:**
1. Xác minh Yandex Cloud account, billing, model/API khả dụng, quota, giá và điều khoản hiện hành.
2. Chưa tạo API key, GitHub Secret hoặc workflow trong bước xác minh.
3. Chỉ khi account/quota/cost phù hợp và phạm vi triển khai được chấp thuận, thực hiện một API request tối thiểu trong môi trường an toàn.
4. Đánh giá chất lượng independent review trước; sau đó thử debate/counter-review có người chuyển tiếp.
5. Chỉ cân nhắc GitHub Actions tự động sau khi manual MVP chứng minh có giá trị thực tế.

Orchestrator/Task Continuity PoC tiếp tục được xếp sau giai đoạn kiểm chứng Advisor 02. Không phát sinh chi phí, tạo credential, cài công cụ hoặc thay đổi Windows khi chưa được duyệt riêng.
