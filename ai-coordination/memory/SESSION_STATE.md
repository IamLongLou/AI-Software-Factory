# Trạng thái vận hành AI Team — AI Software Factory

**Mục đích:** Snapshot ngắn để khôi phục bối cảnh vận hành giữa các phiên. Đây không phải sổ quyết định hoặc bản sao toàn bộ Factory State.  
**Cập nhật:** 2026-11-30  
**Repository:** `IamLongLou/AI-Software-Factory` — Public monorepo  
**Product Owner:** Người dùng  
**Nguồn trạng thái toàn Factory:** [`FACTORY_STATE.md`](../../FACTORY_STATE.md)  
**Nguồn quyết định đã duyệt:** [`APPROVED_DECISIONS.md`](APPROVED_DECISIONS.md)

## 1. Mục tiêu và triết lý

AI Software Factory là workbench phát triển phần mềm đa AI do con người chỉ huy, phục vụ nhiều project. Hai đầu ra là Product Output và Learning Output; **học hỏi là ưu tiên tối thượng**.

Nguyên tắc tối thượng: **Adopt → Adapt → Build → Own**. Ưu tiên dùng giải pháp có sẵn, tích hợp mỏng, chỉ tự xây phần thiếu đã được chứng minh và từng bước làm chủ dữ liệu, task state, policy, interface cùng khả năng thay thế.

## 2. Quyền quyết định và ranh giới

- Product Owner giữ quyền cuối cùng về mục tiêu, phạm vi, ưu tiên, ngân sách, quyền thực thi, merge, release và deploy.
- Không coi AI tự báo cáo là bằng chứng; xác minh bằng diff, commit, test và artifact.
- Free-first nhưng tuân thủ quota, fair-use và terms; phân biệt Chat AI Web, coding CLI/subscription và Provider API.
- Ưu tiên cloud inference, local-light; không giả định free tier là vô hạn hoặc phát sinh billing ngoài phê duyệt.
- Không auto-merge, auto-release hoặc auto-deploy.
- MEM-007 giữ hiệu lực: Workspace isolation, Gateway-only execution và Restricted GUI. **Execution Gateway chưa được triển khai**; không cho agent có đường shell/filesystem/Git/package/GUI bypass.

## 3. Baseline công cụ được chọn

| Lớp | Baseline | Trạng thái thực tế |
|---|---|---|
| Coding agent | IntelliJ IDEA + GitHub Copilot | Đã chọn hướng khởi đầu; cần PoC/quota/permission verification |
| Session/worktree | JetBrains Air | Ưu tiên đánh giá; chưa xác nhận cài đặt, entitlement hoặc Gateway compatibility |
| Task/portfolio | GitHub Issues + Projects + PR | Đã chọn làm nguồn chuẩn; cần cấu hình workflow |
| Automation/quality | GitHub Actions | Đã chọn lớp công cụ; workflow cụ thể chưa được xác minh |
| Builder | Google AI Studio Build | Tùy chọn, không bắt buộc |
| Research knowledge | NotebookLM/Gemini Notebook | Công cụ hỗ trợ; GitHub vẫn là source of truth |
| Orchestrator | Level 0 manual, Level 1 configuration-first | Chưa có Orchestrator riêng |

### Lộ trình

1. **Level 0:** điều phối thủ công bằng GitHub Issues/Projects/PR và IntelliJ + Copilot; đánh giá Air cho session/worktree.
2. **Level 1:** Issue templates, labels, Project fields, AGENTS.md, Actions quality gates và registry Markdown/YAML.
3. **Level 2:** chỉ tạo thin PowerShell/Node.js script/CLI khi có bottleneck lặp lại, đo được.
4. **Level 3:** chỉ đánh giá framework/control plane/durable workflow sau PoC. Paperclip, Armada, OpenHands SDK, LangGraph, Temporal, MetaGPT, ChatDev, LiteLLM và OmniRoute hiện là ứng viên nghiên cứu, không phải stack đã chọn/cài.

Không tự xây coding agent, task database, CI server hoặc multi-agent platform ngay từ đầu.

## 4. Advisors và provider pool

- ChatGPT Web / Advisor 01: cố vấn chính, đã sử dụng thủ công; không phải API endpoint.
- YandexGPT / Advisor 02: vai trò blind independent review rồi debate đã được chấp thuận ở cấp thiết kế; API/account/billing/quota/workflow chưa xác minh. Đây là luồng độc lập, không phải điều kiện chặn Level 0–1.
- Gemini API / Gehihi 01: đã từng gọi REST thành công; phải xác minh lại model ID, key storage, quota và terms trước khi phụ thuộc.
- Codex CLI: đã dùng trước đây; cần xác minh auth/quota/runtime hiện tại.
- DeepSeek API, Groq, Z.ai/GLM, Qwen, Mistral, Cerebras, Cloudflare Workers AI, Cohere Trial, OpenRouter, NVIDIA NIM, SambaNova, Hugging Face Inference, SiliconFlow và Ollama Cloud: ứng viên nghiên cứu.

Không xoay tài khoản né quota; không tự tạo API key, secret hoặc pay-as-you-go.

## 5. Cấu trúc Factory và project

- Root + `ai-coordination/`: chính sách, workflow, quyết định, registry và tài liệu dùng chung.
- `projects/<project-id>/`: source, yêu cầu, kiến trúc, task, test và trạng thái riêng của từng project.
- Telegram Auto Backup là project thử nghiệm đầu tiên; Technical Spike vẫn chờ Product Owner phê duyệt riêng.
- [`FILE_MAP.md`](../../FILE_MAP.md) là danh mục chức năng file Markdown; dùng để xác định đúng file cần đọc/sửa.
- File này chỉ là snapshot nhanh; không thay `FACTORY_STATE.md`, `APPROVED_DECISIONS.md` hoặc `PROJECT_STATE.md`.

## 6. Bước tiếp theo

1. PoC giới hạn cho IntelliJ + Copilot + Air: kiểm tra session/resume/worktree, feature parity, entitlement/quota và Gateway compliance.
2. Chuẩn hóa GitHub Issues/Projects, templates, labels, AGENTS.md và quality gates (Level 1).
3. Kiểm chứng Task Continuity trên workflow nhỏ; chỉ viết thin script nếu có bottleneck cụ thể.
4. Kiểm chứng Advisor 02 manual-first, tách biệt khỏi lộ trình Level 0–1.
5. Chỉ triển khai Gateway, credential, workflow, công cụ hoặc thay đổi Windows sau khi có phạm vi và phê duyệt tương ứng.

**Không được suy diễn rằng công cụ đã được cài, API đã kết nối, Gateway đã hoạt động hoặc Telegram Technical Spike đã được duyệt.**
