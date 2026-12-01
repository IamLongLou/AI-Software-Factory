# Tooling Landscape — AI Software Factory

**Cập nhật:** 2026-12-01 · **Nguồn chuẩn:** danh mục công cụ/provider, trạng thái xác minh, điều kiện lựa chọn và nguồn tham khảo.  
**Trạng thái kiến trúc:** Paperclip + LangGraph đã chọn cho Tầng 5; chưa cài/PoC. Agent, Runtime, Provider/Model, quota, Gateway/Router, Bridge và SDLC cần xác minh. Tầng 4 chuẩn bị nền tảng; không làm sản phẩm. Execution Gateway chưa triển khai.

**File sở hữu:** [Vision](../overview/vision-and-direction.md) sở hữu mục đích; [Organization Blueprint](../architecture/tiers/tier-5/organization-and-departments.md) sở hữu role/department; [Factory State](../operations/factory-state.md) sở hữu trạng thái; file này sở hữu tooling và provider.

## 1. Baseline và lựa chọn kiến trúc

| Lĩnh vực | Công cụ/phương án | Trạng thái |
|---|---|---|
| IDE Tầng 4 | IntelliJ IDEA ưu tiên; VS Code khi phù hợp | Cần inventory OS/version |
| Local setup agents | Cline + Roo Code; Copilot fallback | PoC; provenance, compatibility, entitlement, quota, permission/Gateway cần xác minh |
| Organization Control Plane | Paperclip | Đã chọn kiến trúc; chưa cài/PoC |
| Workflow/Agent Orchestration | LangGraph | Đã chọn kiến trúc; chưa cài/PoC; SDLC chưa chốt |
| Paperclip–LangGraph | Integration Bridge | Cần thiết kế/PoC; không giả định adapter native |
| Agent Workforce | Role/department pool trong Paperclip | Mô hình đã xác định; instance/capability chưa khảo sát hết |
| Agent Runtime | Gemini CLI là ứng viên PoC đầu tiên | Chưa chốt; auth, quota, resume, Windows fit, sandbox cần test |
| Provider/Model | Gemini, Qwen, DeepSeek, Kimi và nguồn khác | Pool khảo sát; terms/quota/access/data policy cần xác minh |
| AI Provider Gateway/Router | Routing, allowlist, fallback, usage/quota/cost | Nhu cầu đã xác định; implementation chưa chọn |
| QA / Quality Gates | LangGraph + Paperclip + GitHub checks + independent reviewers | Năng lực đã xác định; gates/criteria còn mở |
| Product Delivery | Acceptance, release readiness, package, docs/handover | Năng lực đã xác định; workflow chưa chốt |
| Workspace isolation | Container/VM/sandbox + Execution Gateway | Git worktree không phải OS sandbox; Gateway chưa triển khai |
| Work/code/evidence | GitHub Issues/Projects/PR/Actions | System of Record; Paperclip task mapping cần PoC/ADR |
| Builder | Google AI Studio Build (main PoC candidate); Bolt.new (conditional backup) | PROPOSED Tầng 3 shortlist; benchmark, free-tier/quota/export conditions chưa xác minh; xem [T3 Builder Research](ai-product-builder/tier-3-cloud-builder-research.md) |
| Research/knowledge | NotebookLM / Gemini Notebook | Hỗ trợ nghiên cứu; không thay GitHub source of truth |

### Tầng 4 — Platform Enablement

Inventory host/OS/IDE/SDK/Git/build/container/dependencies; setup Paperclip/LangGraph/Bridge/Runtime/Provider/tools/GitHub/storage/logging; thiết lập workspace isolation, Gateway-only execution, Restricted GUI, least privilege, allowlist, approval, audit, pause/stop/revoke; test readiness bằng synthetic/public data.

**Không thuộc Tầng 4:** backlog sản phẩm, feature, bug fix hoặc hoàn thiện source. Mọi system change cần approval/rollback. Không tự nâng quyền, tắt Defender/Firewall/antivirus, tạo API key hoặc mở billing. Gateway chưa triển khai; không mở L1–L3 trên máy thật trước khi có Gateway/sandbox kiểm chứng.

## 2. Tầng 2 — Web-tab provider pool

PO chốt pool khởi đầu: ChatGPT, Gemini, DeepSeek, Qwen, Kimi. **Mặc định dùng Web tab do người dùng tự mở/đăng nhập.**

| Provider | Trạng thái |
|---|---|
| ChatGPT | Đã dùng thủ công; tab manager/connector chưa kiểm chứng |
| Gemini | Đã chọn pool; Web tab/automation cần thử |
| DeepSeek | Đã chọn pool; Web tab/automation cần thử |
| Qwen | Đã chọn pool; Web tab/automation cần thử |
| Kimi | Đã chọn pool; Web tab/automation cần thử |

Một tab bound + available = một Web participant active. Số lượng phụ thuộc tab thực tế, không hard-code 3/5. Nhiều tab cùng account không nhân quota. API là channel tùy chọn, cần approval/credential/quota/billing/data policy riêng; ChatGPT Web subscription không gồm OpenAI API usage.

### Web-tab operation

- Người dùng tự mở/đăng nhập/bind/unbind; connector chỉ thao tác tab được chọn.
- Web Peer là role, không gắn với provider cố định.
- Các tab không tự chia sẻ history; Manager chuyển context/phản hồi có chọn lọc.
- Khi UI/provider không cho phép automation ổn định, dùng copy/paste thủ công.
- Không lấy cookie/password/session token, dùng private endpoint, bypass CAPTCHA/anti-bot/rate limit hoặc né quota.

### Quota/status

Quota thuộc account/provider, không thuộc tab. Chỉ ghi quota chính xác khi provider cung cấp; nếu không, UNKNOWN.

Status: AVAILABLE, BUSY, NEEDS_USER_ACTION, RATE_LIMITED, DISCONNECTED, ERROR, UNKNOWN. Khi lỗi/hết quota, giữ room history, đánh dấu unavailable, báo PO; chờ hoặc chọn provider đã allowlist. Không xoay account/bật billing.

### Tài nguyên AI đã dùng/thử — lịch sử tham chiếu

| Tài nguyên | Trạng thái cần hiểu đúng |
|---|---|
| ChatGPT Web / Advisor 01 | Đã sử dụng thủ công; nay là participant Web, không phải API |
| YandexGPT Independent API Reviewer | MEM-009 đã duyệt về thiết kế; account/model/API/billing/quota/workflow chưa xác minh; không phải Web participant |
| Gemini API / Gehihi 01 | Từng gọi REST thành công; không có nghĩa credential/connector mới đã có |
| Cline / Roo Code | Đã chọn PoC Tầng 4; install/provenance/permission/Gateway chưa xác minh |
| Gemini Free | Định hướng model source cho Cline/Roo Code; chưa tạo API key; quota/terms/data policy cần xác minh; khác Gemini Web |
| GitHub Copilot | Coding fallback Tầng 4; entitlement/quota/permission cần xác minh |
| Codex CLI profiles 01/02/08 | Đã từng dùng; phải xác minh auth/quota/runtime trước khi phụ thuộc |
| Google AI Studio Build | Đã dùng; Builder tùy chọn, không phải AI Conversation Manager |
| Gemini Web | Từng là Web Peer candidate; nay thuộc pool. Connector, quota, context và GitHub capability cần thử |
| Claude Web | Không thuộc pool khởi đầu; chỉ xem xét sau đánh giá/approval mới |

Tiêu chí Web Peer: chất lượng suy luận, quota đủ cho phiên, context Project/Live Discussion/Work State, hoạt động độc lập/song song, GitHub integration chính thức khi có quyền phù hợp. Không coi free tier vô hạn; không gửi code private tới provider chưa đánh giá data policy.

## 3. Provider/service candidates cần benchmark

Các mục này là candidate cho Tầng 4/5 hoặc API use case; **không phải channel mặc định Tầng 2**.

| Provider/service | Use case tiềm năng | Cần xác minh |
|---|---|---|
| Groq Cloud | Hosted inference tốc độ cao | Model catalog, rate limit, context |
| Z.ai / GLM Flash | Short tasks/coding/reasoning | Model ID, API compatibility, quota, benchmark |
| Mistral | General reasoning/coding/docs | Model, API terms, free/trial |
| Cerebras | Fast inference | Catalog, rate limit, context, availability |
| Cloudflare Workers AI | Hosted inference/auxiliary tasks | Neurons quota, catalog, account, price |
| Cohere Trial | Embedding/reranking/RAG; Command tasks | Trial expiry, retrieval quality, data terms |
| OpenRouter | Unified API routing | Provider/model route, price, rate limit, data policy |
| NVIDIA NIM | Hosted/self-host inference | Entitlement, deployment type, price |
| SambaNova | Hosted inference | Trial/free availability, quota, model |
| Hugging Face Inference | Model discovery/hosted inference | Endpoint, cold start, quota, privacy, billing |
| SiliconFlow | Multi-model API | Availability, region, credit/quota, terms |
| Ollama Cloud | Hosted model access | Terms, quota, billing; phân biệt Ollama local |

Tên provider không chứng minh capability. Benchmark model/runtime trên task thật với acceptance criteria và evidence.

## 4. Tầng 5 — đã chọn và chưa chọn

### Lựa chọn chính

| Công nghệ | Vai trò | Trạng thái |
|---|---|---|
| Paperclip | AI Organization Control Plane | Đã chọn kiến trúc; chưa cài/PoC |
| LangGraph | Workflow & Agent Orchestration | Đã chọn kiến trúc; chưa cài/PoC |
| Integration Bridge | Mapping/event/state/approval/evidence | Cần thiết kế/PoC; chưa giả định adapter native |
| Agent Runtime | Thực thi Agent và tool session | Chưa chốt; Gemini CLI là PoC candidate |
| Provider/Model | Inference theo capability, terms, quota, data policy | Chưa chốt cụ thể |

### Chưa chọn làm thành phần bổ sung

| Công nghệ | Vai trò có thể phù hợp | Gate xem xét |
|---|---|---|
| Temporal | Durable workflow/retry/recovery | Chỉ nếu LangGraph + Paperclip thiếu durability cụ thể |
| CrewAI / AutoGen | Multi-agent framework | Tránh chồng lấn LangGraph |
| n8n | Automation/service integration | Phụ trợ trigger/notification; không thay control plane/SDLC |
| Flowise | Visual AI workflow | Cần chứng minh nhu cầu visual authoring và license |
| OpenHands / SDK | Coding agent/runtime | Chỉ nếu runtime hiện tại có gap |
| Armada | Orchestration/runtime | Chỉ khi có gap cụ thể |
| LiteLLM / OmniRoute | API gateway/routing | Chỉ khi API use case được duyệt |

Không thêm framework thứ ba theo mặc định. Discover → Evaluate → PoC → approval.

Nguồn chính thức: [Paperclip](https://github.com/paperclipai/paperclip) · [Paperclip Docs](https://docs.paperclip.ing/) · [LangGraph](https://github.com/langchain-ai/langgraph) · [LangGraph Docs](https://docs.langchain.com/oss/python/langgraph/overview) · [Temporal](https://docs.temporal.io/) · [CrewAI](https://github.com/crewAIInc/crewAI) · [Flowise](https://github.com/FlowiseAI/Flowise) · [OpenHands](https://github.com/All-Hands-AI/OpenHands).

## 5. Nguyên tắc lựa chọn và kiểm chứng

**Adopt → Adapt → Build → Own:** dùng sản phẩm/framework có sẵn → cấu hình/adapter mỏng → chỉ tự xây phần thiếu được chứng minh → làm chủ data/state/policy/interface và khả năng thay thế.

Đánh giá từng lựa chọn theo:
1. Task Continuity, session resume, recovery.
2. Workspace isolation, Gateway, least privilege, Restricted GUI.
3. Human approval, pause/stop/revoke; không auto-merge/release/deploy.
4. Windows fit, dependency, setup/upgrade/maintenance, CPU/RAM.
5. Provider/model, auth và runtime compatibility.
6. Quota/rate/cost, data policy, region, license.
7. Evidence, benchmark, Learning Output.
8. Lock-in và total lifecycle cost.

## 6. Lộ trình kiểm chứng

1. **Environment inventory:** OS/host/IDE/SDK/Git/build/container/workspace trước khi cài.
2. **Security readiness:** isolation, Gateway/sandbox, CLI/filesystem/GUI mediation, approval, audit, pause/stop/revoke.
3. **Paperclip PoC:** org, Agent, delegation, project/task, budget/approval, audit, pause/stop/recovery.
4. **LangGraph PoC:** synthetic graph, state/checkpoint, branch/parallel, retry, interrupt, quality gate, rework.
5. **Runtime/provider PoC:** auth, model, quota, resume, terms, privacy, cost, sandbox. Gemini CLI không đồng nghĩa Gemini Web quota.
6. **Bridge PoC:** ID mapping, idempotency, state/event, retry, audit, recovery.
7. **Pilot:** sau khi PO duyệt SDLC + security readiness; project nhỏ, synthetic/public data, independent reviewer.
8. **Decision gate:** chỉ mở rộng khi quality, recovery, cost/quota, security và operations effort đạt.

### Hai loại Gateway

- **Execution Gateway / Security Gateway (MEM-007):** kiểm soát filesystem, CLI/PowerShell, Git, package manager và GUI; isolation, least privilege, allowlist, approval, audit, pause/stop/revoke.
- **AI Provider Access Gateway / Router:** routing Provider/Model, fallback, concurrency và usage/cost signal khi access mode hỗ trợ.

Hai chức năng không thay thế nhau. API Router không thay Execution Gateway; Execution Gateway không tự cung cấp model routing. Web/CLI account có thể không expose telemetry; nếu không có usage signal, dùng cap thủ công/concurrency limit/hard-stop.

## 7. Quota, chi phí và dữ liệu

- Ưu tiên free/trial hợp lệ; quota có thể đổi/hết hạn/rate-limit.
- Web, CLI/subscription và API có auth/quota/billing riêng.
- Không xoay account, bypass fair-use hoặc dùng credential trái phép.
- Hết quota thì dừng hoặc chuyển provider allowlist; không tự bật pay-as-you-go.
- Không gửi private memory, secret, personal data hoặc private repo khi chưa được PO cho phép.
- Trước khi dùng làm dependency, ghi provider/model, nguồn/ngày xác minh, quota/cost, terms, region và benchmark.

## 8. Phạm vi và lịch sử

[Tier 2 AI Conversation](../architecture/tiers/tier-2-ai-conversation.md) là nguồn chuẩn cho Web-tab first. Không gộp Gemini Free model source Tầng 4 với Gemini Web tab Tầng 2.

Landscape này là shortlist, không phải benchmark, security approval hoặc quyết định cài đặt. Khi có PoC/baseline mới, cập nhật file này và snapshot ngắn ở [Factory State](../operations/factory-state.md); không sao chép danh mục provider sang tài liệu khác.