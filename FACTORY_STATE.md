# Trạng thái AI Software Factory

**Cập nhật:** 2026-11-30  
**Phạm vi:** Toàn Factory  
**Repository:** `IamLongLou/AI-Software-Factory` — Public  
**Nguồn chuẩn:** tài liệu đã merge vào `main`; branch/PR chưa merge là đề xuất hoặc thay đổi đang chờ hợp nhất.

## 1. Factory là gì?

AI Software Factory là workbench phát triển phần mềm do con người chỉ huy, phối hợp AI advisors, coding agents và công cụ kỹ thuật để phát triển nhiều project. **Learning Output là ưu tiên tối thượng**, đồng thời hướng tới Product Output có ích.

Nguyên tắc chiến lược: **Adopt → Adapt → Build → Own**. Tận dụng giải pháp có sẵn trước, tích hợp mỏng, chỉ tự xây phần thiếu đã được chứng minh và từng bước làm chủ dữ liệu, policy, task state cùng khả năng thay thế.

Đọc [VISION_AND_DIRECTION.md](docs/factory/VISION_AND_DIRECTION.md) để hiểu ý đồ, mục đích và hướng phát triển; đây là tài liệu onboarding cho người mới. Tra [FILE_MAP.md](FILE_MAP.md) để biết mỗi tài liệu trong repository chịu trách nhiệm cho nội dung nào.

## 2. Các quyết định nền tảng đã được chấp thuận

- Human-led: Product Owner giữ quyền cuối cùng về mục tiêu, phạm vi, rủi ro, chi phí, quyền thực thi, merge/release/deploy.
- Tầng 1 đã chốt AI Conversation Web-tab first; provider pool khởi đầu ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Số participant active phụ thuộc số tab Web được người dùng mở/bind và còn khả dụng.
- Factory là workbench, không phải hệ thống AI tự trị.
- Learning Output + Product Output; học hỏi là ưu tiên tối thượng.
- Adopt → Adapt → Build → Own; reuse-first; không tự xây hệ thống lớn khi công cụ có sẵn đáp ứng.
- Free-first trong giới hạn terms/fair-use; phân biệt Chat AI Web, coding CLI/subscription và Provider API; không giả định quota vô hạn, không né quota.
- Cloud-first inference, local-light; không tự chạy model local mặc định.
- Task Continuity là tiêu chí kiến trúc ưu tiên hàng đầu.
- Parallelism có kiểm soát: task độc lập có thể dùng worktree riêng; mỗi workspace/branch chỉ có một writer.
- Không auto-merge, auto-release hoặc auto-deploy.
- MEM-007: Workspace isolation, Gateway-only execution, Restricted GUI. Đây là các ranh giới bắt buộc; Gateway kỹ thuật chưa được triển khai.

## 3. Kiến trúc bốn tầng và stack khởi đầu

Kiến trúc chuẩn nằm tại [FACTORY_ARCHITECTURE.md](docs/factory/FACTORY_ARCHITECTURE.md); đặc tả Tầng 1 là [TIER_1_AI_CONVERSATION.md](TIER_1_AI_CONVERSATION.md). Tầng 3 theo MEM-012 hướng tới coding agents trực tiếp thực hiện công việc kỹ thuật trong quyền được cấp, dưới sự giám sát và phê duyệt của Product Owner.

| Tầng / lớp | Lựa chọn hiện tại | Trạng thái |
|---|---|---|
| Tầng 1 — AI Conversation (Web-tab first) | Founder/Product Owner + Conversation Manager + tab ChatGPT, Gemini, DeepSeek, Qwen, Kimi do người dùng mở/bind | Thiết kế provider pool đã chốt; tab manager/connector chưa triển khai hoặc xác minh |
| Tầng 2 — Builder (optional) | Google AI Studio Build hoặc tương đương | Tùy chọn; đầu ra qua intake riêng, branch/commit và review |
| Tầng 3 — Local Engineering Execution | IntelliJ IDEA + Cline + Roo Code + Gemini Free; GitHub Copilot dự phòng | Hướng PoC đã chốt; chưa cài/xác minh hoàn tất, chưa tạo API key |
| Tầng 4 — Orchestrated Product Factory | Orchestrator + Functional Departments + Project Squads; GitHub Issues/Projects/PR/Actions | Kiến trúc mục tiêu; tiếp nhận handover từ Tầng 3 và điều phối agent hoàn thiện sản phẩm; chưa triển khai |
| GitHub | Issues + Projects + Pull Requests + Actions | System of record cho task, source, review, CI và evidence; không phải Orchestrator |
| Execution Security | MEM-007 / Execution Gateway | Ranh giới xuyên suốt; Gateway kỹ thuật chưa triển khai |
| Execution Security | MEM-007 / Execution Gateway | Ranh giới đã duyệt; Gateway kỹ thuật chưa triển khai |

JetBrains Air không thuộc baseline bắt buộc của Tầng 3 hiện tại; có thể đánh giá lại sau. Không coi lựa chọn công cụ là xác nhận đã cài, có entitlement, quota, credential hoặc khả năng thực thi đã được kiểm chứng.

## 4. Orchestrator: lộ trình được chọn

Orchestrator là bộ điều phối của Tầng 4, không điều hành Tầng 1–3. Product Owner trực tiếp quản lý ba tầng đầu; sau khi nhận Product Handover Package đạt DoR từ Tầng 3, Orchestrator mới gọi các agent/phòng ban và điều phối quy trình hoàn thiện sản phẩm. Không cần tự xây multi-agent platform lớn ngay. Triển khai tuần tự:

1. **Level 0 — Manual orchestration:** Product Owner điều phối trực tiếp; dùng GitHub Issues/Projects/PR và công cụ sẵn có ở Tầng 3.
2. **Level 1 — Configuration-first:** Issue templates, labels, Project fields, `AGENTS.md`, GitHub Actions quality gates, YAML/Markdown registry và handoff conventions.
3. **Level 2 — Thin automation:** PowerShell/Node.js CLI hoặc script nhỏ chỉ khi có bottleneck lặp lại, đo được.
4. **Level 3 — Advanced platform:** chỉ đánh giá Paperclip, Armada, OpenHands SDK, LangGraph, Temporal hoặc giải pháp khác sau PoC chứng minh có nhu cầu.

GitHub Issues/Projects vẫn là nguồn chuẩn cho task/portfolio. Google AI Studio Build là Builder tùy chọn, không phải Orchestrator.

## 5. Task Continuity và kiểm chứng

Task Continuity giữ cho công việc có thể tiếp tục sau gián đoạn bằng trạng thái và bằng chứng, không phải chuyển hidden reasoning. Tối thiểu phải theo dõi task ID, mục tiêu, acceptance criteria, dependency, repo/branch/worktree, base commit, diff, trạng thái, test evidence, attempt, lỗi, side effect và handoff.

PoC sau này phải kiểm tra worker crash, mất mạng, quota/rate limit, retry, takeover, single-writer và khả năng pause/stop. Không hứa exactly-once cho mọi side effect. Với AI Advisor 02 Web peer, phải kiểm tra riêng khả năng dùng chung Project Context + Live Discussion + Work State, trả lời song song, tiếp tục khi đổi phiên chat và GitHub read/write permissions theo approval.

## 6. Provider pool

### Tầng 1 — AI Conversation (Web-tab first)
Provider pool khởi đầu: ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Người dùng tự mở/đăng nhập và bind từng tab vào room. Một tab hợp lệ tương ứng một participant Web active; số participant thực tế phụ thuộc số tab đã bind và còn khả dụng. Nhiều tab cùng account không nhân quota. Tab manager/extension chưa được triển khai hoặc kiểm chứng.

API chỉ là channel bổ sung tùy chọn, không phải mặc định; ChatGPT Web subscription không bao gồm OpenAI API usage. YandexGPT MEM-009 tiếp tục là Independent API Reviewer riêng ở cấp thiết kế, chưa tích hợp.

### Tầng 3 — Local Engineering Execution
Gemini Free là model source ưu tiên cho PoC Cline/Roo Code; đây là phạm vi riêng, không gộp với Gemini Web tab Tầng 1. GitHub Copilot là fallback.

Mọi quota/terms/data policy phải xác minh theo provider, account và channel. Không có cam kết unlimited; không dùng nhiều tab để né hạn mức và không tự bật billing.

## 7. An toàn và quản trị

- Mọi thao tác local phải tuân thủ MEM-007: workspace isolation, Gateway-only execution và Restricted GUI.
- Gateway chưa triển khai; không cho agent bypass bằng shell, filesystem, Git, package manager hoặc GUI riêng.
- Không tắt Defender/Firewall/antivirus, tự nâng quyền, truy cập/xóa dữ liệu ngoài workspace hoặc gửi secret/private data ra ngoài.
- Không ghi credentials vào repo, prompt hoặc log.
- Mọi thay đổi vào main qua PR; Product Owner quyết định merge.
- Đánh giá bằng diff, commit, test, log đã lọc bí mật và artifact thực tế.

## 8. Project hiện tại

**Telegram Auto Backup – Desktop Edition** tại `projects/telegram-auto-backup/` là project đầu tiên/case study. Tài liệu và kiến trúc đã được chuẩn bị; Technical Spike vẫn chờ phê duyệt riêng. Việc phát triển Factory không tự động phê duyệt bắt đầu Technical Spike.

## 9. Việc tiếp theo

1. Kiểm kê môi trường Windows/IntelliJ hiện có để tránh cài trùng; chưa cài đặt trong bước inventory.
2. Xác minh publisher, nguồn phát hành, tương thích IntelliJ và quyền của Cline/Roo Code; kiểm tra đường thực thi có thể bắt buộc qua Gateway.
3. Thiết kế/kiểm chứng Execution Gateway hoặc sandbox tuân thủ MEM-007 trước khi mở L1–L3.
4. Xác minh Gemini Free: model ID, quota, terms và data policy; chỉ tạo API key sau phê duyệt riêng.
5. Benchmark Cline/Roo Code trên synthetic project; Copilot được đánh giá làm fallback khi cần.
6. Chuẩn hóa GitHub Issues/Projects, templates, labels, `AGENTS.md` và Actions quality gates.
7. Đánh giá AI Advisor 02 Web peer theo bộ tiêu chí ở transcript 17: chất lượng/trải nghiệm, usage limit, context rollover, GitHub read/write và concurrent interaction; chưa chọn provider.
8. Telegram Technical Spike vẫn cần phê duyệt riêng.

**Không có công cụ, credential, workflow, Gateway, Orchestrator/phòng ban agent hoặc thay đổi Windows nào được triển khai chỉ bởi việc cập nhật tài liệu này.**
