# Trạng thái phiên AI Team — AI Software Factory

**Cập nhật:** 2026-11-30  
**Repository:** `IamLongLou/AI-Software-Factory` (Public, Factory monorepo)  
**Product Owner:** Người dùng  
**Trạng thái triển khai:** Orchestrator, Execution Gateway và tích hợp YandexGPT chưa được triển khai.

## 1. Baseline hiện tại

Factory là workbench phát triển phần mềm đa AI do con người chỉ huy, không phải hệ thống AI tự trị. Product Owner giữ quyền quyết định cuối cùng.

Mục tiêu kép:
- **Learning Output:** học hỏi kỹ thuật, phương pháp luận, quyết định, trade-off, cách kiểm chứng và bài học — ưu tiên tối thượng.
- **Product Output:** sản phẩm, code, test, prototype, tài liệu và artifact có thể kiểm chứng.

Nguyên tắc tối thượng: **Adopt → Adapt → Build → Own**. Tận dụng công cụ có sẵn trước, tích hợp mỏng, chỉ tự xây phần thiếu và từng bước làm chủ những phần cốt lõi.

## 2. Vai trò

- **Commander / Product Owner:** người dùng.
- **Advisor 01:** ChatGPT Web trong hoạt động tư vấn hiện tại.
- **Advisor 02:** YandexGPT; thiết kế independent review trước, debate/counter-review sau đã được chấp thuận, nhưng chưa tích hợp.
- **Execution Agents:** coding/research/test/review/security/documentation theo yêu cầu từng task.
- **Orchestrator:** chưa chọn công cụ hoặc triển khai.
- **Builder:** Google AI Studio Build là lựa chọn tùy tình huống, không bắt buộc.
- **GitHub:** lưu mã nguồn, quyết định, branch, PR và bằng chứng đã được phép công khai.

## 3. Quyết định và quy tắc đã được chấp thuận

- Human-led; không AI nào tự quyết scope, ngân sách, quyền thực thi, merge hoặc release.
- Product Output + Learning Output; học hỏi là ưu tiên tối thượng.
- Free-first phân biệt Chat AI Web, CLI/subscription và Provider API; quota tách biệt, tuân thủ điều khoản.
- Adopt → Adapt → Build → Own; ưu tiên reuse và tránh tự xây quá mức.
- Task Continuity là tiêu chí kỹ thuật ưu tiên hàng đầu.
- Có thể chạy song song task độc lập trên worktree riêng; một workspace/branch chỉ có một writer.
- Ưu tiên cloud inference và local-light.
- Ba ranh giới Execution Gateway đã được xác nhận ở cấp kiến trúc: Workspace isolation, Gateway-only execution và Restricted GUI. Gateway chưa được triển khai.
- Không auto-merge/deploy; mọi thay đổi vào main qua PR và Product Owner duyệt.

Các quyết định được tham chiếu trong `APPROVED_DECISIONS.md`, đặc biệt MEM-007 đến MEM-010. MEM-004 và MEM-005 có ghi chú làm rõ hiệu lực bởi MEM-010.

## 4. Công cụ và trạng thái xác minh

- ChatGPT Web: đã sử dụng làm cố vấn chính.
- Google AI Studio Build: đã sử dụng cho scaffold/prototype, nhưng chỉ là builder tùy chọn.
- Codex CLI: đã được dùng trong các phiên trước; cần xác minh auth/runtime hiện tại trước khi tự động hóa.
- Gemini API: đã ghi nhận thử nghiệm gọi REST trực tiếp; phải xác minh lại model/quota trước khi phụ thuộc.
- YandexGPT: chưa xác minh account, billing, model, endpoint, quota, API key hoặc kết nối GitHub.
- Paperclip, Armada, OpenHands SDK, MetaGPT, ChatDev, LangGraph, Temporal, LiteLLM và OmniRoute: ứng viên nghiên cứu, chưa lựa chọn/cài đặt.
- PowerShell Orchestrator, provider routing, AI Agent Registry và Execution Gateway: chưa triển khai.

## 5. Repository và project

- Quy tắc Factory và bộ nhớ AI Team: root và `ai-coordination/`.
- Mỗi sản phẩm/thử nghiệm nằm dưới `projects/<project-id>/`.
- Telegram Auto Backup – Desktop Edition là project thử nghiệm đầu tiên tại `projects/telegram-auto-backup/`.
- Technical Spike của Telegram vẫn chờ Product Owner phê duyệt; việc thiết kế Factory không tự động cấp phép bắt đầu spike.

## 6. Trạng thái tài liệu và bước tiếp theo

- Đồng bộ baseline Public đã hoàn tất tại PR #12, merge commit `30781250323fffc8db3d7ccaa805c73de0b8d80c`.
- Đồng bộ bộ nhớ Private đã hoàn tất tại PR #3, merge commit `7cd4505626315969de2a2011f948d866ceb8c033`.
- Public repo vẫn Public; Private repo vẫn Private.

**Tiếp theo:** bắt đầu kiểm chứng Advisor 02 theo hướng manual-first: xác minh Yandex Cloud account, API/model, billing, quota, giá và điều khoản. Chưa tạo credential/secret hoặc workflow trong bước xác minh. Chỉ thử API tối thiểu khi điều kiện tài khoản/chi phí phù hợp và phạm vi được Product Owner cho phép. Đánh giá independent review rồi debate trước khi xem xét tự động hóa GitHub.

Sau Advisor 02 mới quay lại PoC Orchestrator/Task Continuity. Telegram Technical Spike vẫn cần phê duyệt riêng.
