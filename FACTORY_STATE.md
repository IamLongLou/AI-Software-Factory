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
- Factory là workbench, không phải hệ thống AI tự trị.
- Learning Output + Product Output; học hỏi là ưu tiên tối thượng.
- Adopt → Adapt → Build → Own; reuse-first; không tự xây hệ thống lớn khi công cụ có sẵn đáp ứng.
- Free-first trong giới hạn terms/fair-use; phân biệt Chat AI Web, coding CLI/subscription và Provider API; không giả định quota vô hạn, không né quota.
- Cloud-first inference, local-light; không tự chạy model local mặc định.
- Task Continuity là tiêu chí kiến trúc ưu tiên hàng đầu.
- Parallelism có kiểm soát: task độc lập có thể dùng worktree riêng; mỗi workspace/branch chỉ có một writer.
- Không auto-merge, auto-release hoặc auto-deploy.
- MEM-007: Workspace isolation, Gateway-only execution, Restricted GUI. Đây là các ranh giới bắt buộc; Gateway kỹ thuật chưa được triển khai.

## 3. Stack khởi đầu và trạng thái

| Lớp | Lựa chọn/định hướng hiện tại | Trạng thái |
|---|---|---|
| Human command/advisory | Product Owner + ChatGPT Advisor 01; YandexGPT Advisor 02 theo thiết kế | Human-led đã duyệt; Advisor 02 chưa xác minh/tích hợp |
| Builder | Google AI Studio Build | Tùy chọn, đã từng sử dụng; không phải Orchestrator |
| Coding agent | GitHub Copilot trong IntelliJ IDEA | Đã chọn làm hướng khởi đầu; cần kiểm tra entitlement, quota và quyền |
| Session/worktree management | Ưu tiên đánh giá JetBrains Air | Được chọn làm hướng PoC; chưa xác nhận đã cài/đáp ứng |
| Work management | GitHub Issues + Projects + PR | Đã chọn làm nguồn chuẩn; cần cấu hình |
| Automation/quality | GitHub Actions | Đã chọn làm quality/automation layer; workflow cụ thể chưa được xác minh |
| Knowledge/research | GitHub docs + NotebookLM/Gemini Notebook | Notebook là công cụ hỗ trợ; GitHub vẫn là nguồn chuẩn |
| Orchestration | Level 0 manual; sau đó cấu hình và thin scripts nếu cần | Chưa có Orchestrator riêng |
| Execution security | MEM-007 / Execution Gateway | Ranh giới đã duyệt; Gateway chưa triển khai |
| Provider/model registry | Markdown/YAML trong repo khi cần | Chưa có registry runtime hoặc router hoạt động |
| Telegram Auto Backup | Project đầu tiên/case study | Technical Spike vẫn chờ Product Owner phê duyệt |

Không coi lựa chọn công cụ là xác nhận đã cài, kết nối tài khoản, cấp quyền, có quota miễn phí hoặc đã vượt qua PoC. Riêng Air và Copilot phải được kiểm tra feature parity, quyền thực thi và tương thích Gateway trước khi dùng cùng nhau.

## 4. Orchestrator: lộ trình được chọn

Không tự xây multi-agent platform ngay từ đầu. Thực hiện tuần tự:

1. **Level 0 — Manual orchestration:** GitHub Issues/Projects/PR + IntelliJ Copilot; thử Air nếu đáp ứng; Product Owner điều phối và phê duyệt thủ công.
2. **Level 1 — Configuration-first:** Issue templates, labels, Project fields, `AGENTS.md`, GitHub Actions quality gates, YAML/Markdown registry và handoff conventions.
3. **Level 2 — Thin automation:** PowerShell/Node.js CLI hoặc script nhỏ chỉ khi có bottleneck lặp lại, đo được; không tạo task database riêng.
4. **Level 3 — Advanced platform:** chỉ đánh giá Paperclip, Armada, OpenHands SDK, LangGraph, Temporal hoặc giải pháp khác sau PoC chứng minh có nhu cầu.

Các công cụ Level 3 là ứng viên nghiên cứu, không phải stack đã chọn/cài. Google AI Studio Build là builder tùy chọn, không phải Orchestrator. GitHub Issues/Projects là nguồn task/portfolio chuẩn giai đoạn đầu.

## 5. Task Continuity và kiểm chứng

Task Continuity giữ cho công việc có thể tiếp tục sau gián đoạn bằng trạng thái và bằng chứng, không phải chuyển hidden reasoning. Tối thiểu phải theo dõi task ID, mục tiêu, acceptance criteria, dependency, repo/branch/worktree, base commit, diff, trạng thái, test evidence, attempt, lỗi, side effect và handoff.

PoC sau này phải kiểm tra worker crash, mất mạng, quota/rate limit, retry, takeover, single-writer và khả năng pause/stop. Không hứa exactly-once cho mọi side effect.

## 6. Provider pool

Factory đang có một số tài nguyên đã dùng/thử và danh sách ứng viên cần benchmark. Trạng thái xác minh, model cụ thể, quota, terms, data policy và chi phí được quản lý tập trung trong [TOOLING_LANDSCAPE.md](docs/factory/TOOLING_LANDSCAPE.md), không lặp danh sách provider tại đây.

- ChatGPT Web / Advisor 01: cố vấn thủ công; không phải API endpoint.
- YandexGPT / Advisor 02: vai trò đã duyệt ở cấp thiết kế; chưa xác minh tài khoản, model, API, billing, quota hoặc workflow.
- Gemini API / Gehihi 01: đã từng gọi REST thành công; cần xác minh lại model ID, key storage, quota và terms.
- GitHub Copilot / IntelliJ: coding agent khởi đầu đã chọn; cần PoC và xác minh plan/quota/quyền.
- Codex CLI: đã dùng trước đây; cần xác minh auth, quota và runtime hiện tại.

Không provider/model nào được coi là đã tích hợp hoặc được duyệt billing chỉ vì xuất hiện trong tài liệu. Không xoay tài khoản né quota; không phát sinh chi phí ngoài phê duyệt.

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

1. Hoàn tất đồng bộ tài liệu nền và onboarding.
2. Thiết kế PoC có giới hạn cho IntelliJ + Copilot và JetBrains Air, trước hết kiểm tra khả năng quản lý session/worktree, feature parity và Gateway compliance; chưa tự ý cài hoặc cấp quyền ngoài phạm vi.
3. Chuẩn hóa GitHub Issues/Projects, templates, labels, `AGENTS.md` và quality gates phù hợp.
4. Kiểm chứng Task Continuity trong workflow nhỏ trước khi chọn framework orchestration.
5. Xác minh Advisor 02/provider/API theo manual-first; không tạo secret, workflow hoặc billing nếu chưa có phê duyệt riêng.
6. Chỉ tăng mức tự động hóa khi có bottleneck lặp lại và PoC chứng minh lợi ích.

**Không có công cụ, credential, workflow, Gateway, Orchestrator hoặc thay đổi Windows nào được triển khai chỉ bởi việc cập nhật tài liệu này.**
