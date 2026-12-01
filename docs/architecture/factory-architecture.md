# Kiến trúc AI Software Factory — năm tầng

**Cập nhật:** 2026-12-01 · **Phạm vi:** Factory-wide, không gắn riêng project.  
**Trạng thái:** Ranh giới năm tầng và Paperclip + LangGraph đã được PO chấp thuận về kiến trúc; Tầng 4–5 chưa được triển khai đầy đủ. Cài đặt, tích hợp, quota, Gateway và quyền phải xác minh riêng.

## 1. Nguyên tắc

- **Human-led:** PO duyệt mục tiêu, scope, dữ liệu, quyền, rủi ro, chi phí, kiến trúc trọng yếu, acceptance, merge/release/deploy.
- **Adopt → Adapt → Build → Own:** ưu tiên công cụ có sẵn; chỉ xây phần thiếu đã chứng minh.
- **Evidence-based:** kết luận dựa trên nguồn, diff, commit, test và artifact, không dựa lời tự báo cáo.
- **Security-first:** least privilege, workspace isolation, approval, audit, pause/stop/revoke.
- **Quota-resilient:** tuân terms/fair-use/rate limit; không né quota hoặc tự bật billing.
- **Single-writer:** mỗi workspace/branch một writer; task độc lập chạy riêng.
- Không auto-merge, auto-release hoặc auto-deploy.

Paperclip quản trị tổ chức/Agent; LangGraph điều phối workflow. Agent role, Agent instance, Provider, Model, Runtime và Tool là các lớp riêng.

## 2. Sơ đồ tổng thể

~~~mermaid
flowchart TB
  PO["PRODUCT OWNER — khởi tạo, điều hành, phê duyệt"]
  PREP["TẦNG 1 — CHATBOT: tạo đồng thời P1 + P2"]
  P1["P1 — NBLM SRC Evidence Discovery"]
  P2["P2 — Council Debate & Evidence Review"]
  N["GEMINI NOTEBOOK / NBLM — SRC Evidence Pack"]
  C["TẦNG 2 — AI CONVERSATION"]
  MSG["Message to agents — delivery Round 3"]
  SUM["Gemini Web — Final Summary only"]
  DEC["PO REVIEW / APPROVAL"]
  GH["GITHUB — source, decisions, issues, PR, evidence"]
  L3["TẦNG 3 — BUILDER (optional)"]
  L4["TẦNG 4 — PLATFORM ENABLEMENT"]
  ORH["OPERATIONAL READINESS HANDOVER"]
  L5["TẦNG 5 — PAPERCLIP + LANGGRAPH + AGENT WORKFORCE"]
  PO --> PREP
  PREP --> P1
  PREP --> P2
  P1 --> N
  N -->|"PO kiểm tra; đặt vào Message to agents"| MSG
  P2 -->|"Conversation Topic"| C
  MSG -->|"Đầu Round 3"| C
  C --> SUM --> DEC --> GH
  GH --> L3 --> GH
  GH --> L5
  L4 --> ORH --> L5
~~~

Hai luồng hội tụ ở Tầng 5:
- **Product:** Tầng 1 → Tầng 2/PO approval → GitHub → Tầng 3 nếu cần → Product Intake.
- **Platform:** Tầng 4 → Operational Readiness → Tầng 5.

## 3. Tầng 1 — Idea & SRC Research

PO cung cấp vấn đề/context. Chatbot tạo đồng thời đúng hai prompt từ cùng Research Contract:
- **P1 — NBLM SRC Evidence Discovery:** chạy trước; tìm SRC, trích xuất bằng chứng, lập Claim–Source Map và Conflicts & Gaps.
- **P2 — AI Council Debate & Evidence Review:** tạo cùng P1; dùng làm Conversation Topic.

NBLM chỉ tạo SRC Evidence Pack, không viết proposal/kết luận/khuyến nghị kiến trúc. PO kiểm tra pack trước khi dùng. Đặt P1 vào NotebookLM/Gemini Notebook; sau đó đặt P2 vào Conversation Topic và SRC Evidence Pack vào Message to agents, delivery Round 3.

P1 mục tiêu 2.500–2.700 ký tự, ngưỡng nội bộ 3.200; không phải giới hạn chính thức Google. P2 tuân AI Rulebook, không có hard limit được xác minh.

[Đặc tả hai prompt](../research/prompts/TWO_PROMPT_GENERATION_SPEC.md) · [Workflow Tầng 1–2](tiers/tier-1-2-research-council-workflow.md) · [Hướng dẫn PO](../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).

## 4. Tầng 2 — AI Advisory Council

AI Conversation dùng cấu hình 4 Rounds (mỗi AI một lượt/round) cộng Final Summary Round riêng. Message to agents chứa SRC Evidence Pack và được lên lịch ở đầu Round 3.

- **Round 1–2:** independent position và cross-review trước khi nhận SRC.
- **Round 3:** evidence review, đối chiếu claim/source.
- **Round 4:** rebuttal/revision, cập nhật hoặc bảo vệ lập trường.
- **Final Summary:** Gemini Web tổng hợp; không tham gia debate.

Participants hiện tại: ChatGPT (Lead Analyst), DeepSeek (Critical Reviewer), Grok (Independent Challenger), Qwen (Technical Reviewer). Gemini Web chỉ là Summarizer; Gemini Notebook/NBLM là công cụ P1 riêng. Lưu transcript/evidence/dissent; PO duyệt cuối. Delivery/history/payload vẫn cần PoC; không coi UI label là bằng chứng E2E.

[Chi tiết AI Conversation](tiers/tier-2-ai-conversation.md).

## 5. Tầng 3 — Builder (tùy chọn)

Dùng Google AI Studio Build hoặc công cụ được duyệt để tạo scaffold/prototype/initial source khi hữu ích. Có thể bỏ qua. PO review source, cấu trúc, dependency, license, secret, architecture và build/test; chỉ nhận artifact qua branch/commit, không ghi thẳng `main`.

Đầu ra là Builder Artifact tùy chọn, không phải sản phẩm hoàn thiện.

## 6. Tầng 4 — Factory Platform Enablement

**Mục tiêu:** chuẩn bị và kiểm chứng môi trường/công cụ để Tầng 5 hoạt động; không phát triển tính năng, sửa bug hoặc hoàn thiện sản phẩm.

Baseline định hướng/PoC: IntelliJ IDEA ưu tiên; VS Code khi phù hợp; Cline/Roo Code; Gemini Free nếu entitlement/terms/quota/data policy được xác minh; Copilot dự phòng. Không đồng nghĩa đã cài hoặc cấp quyền.

Phạm vi:
1. Inventory host/OS/IDE/JDK/SDK/Git/build/container/workspace/dependency.
2. Lập setup plan có nguồn tải, version, quyền, side effect và rollback.
3. Cài/configure Paperclip, LangGraph, Bridge, Runtime, Provider/Model, tools và GitHub integration theo thiết kế duyệt.
4. Thiết lập workspace isolation, Gateway-only execution, Restricted GUI, least privilege, allowlist, approval, audit và pause/stop/revoke.
5. Kiểm thử readiness bằng synthetic/public workload; lập inventory, manifest không chứa secret, test evidence, runbook, recovery/rollback và known limitations.

**Không thuộc Tầng 4:** backlog sản phẩm, BA/architecture/development/QA/release của sản phẩm, mở quyền hoặc billing ngoài approval.

MEM-007 yêu cầu Workspace Isolation, Gateway-only Execution và Restricted GUI. Execution Gateway chưa triển khai; Git worktree không phải OS sandbox. Không tự nâng quyền/UAC/admin, tắt Defender/Firewall/antivirus, xóa dữ liệu hoặc sửa hệ thống ngoài scope. Chỉ mở quyền ghi/chạy sau khi Gateway/sandbox được kiểm chứng và PO duyệt.

### Operational Readiness Handover

Gói bàn giao nền tảng gồm:
- OS/host/runtime inventory và version.
- Trạng thái Paperclip/LangGraph/Bridge/Runtime/adapter.
- Provider/Model ID, access mode, quota/terms và ngày xác minh; không lưu secret.
- Workspace/GitHub/storage/logging configuration đã redacted.
- Gateway/sandbox status, permission matrix, allowlist/approval policy.
- Smoke/failure/recovery tests, audit evidence, runbook, rollback và known limitations.
- Thành phần chưa triển khai/duyệt phải ghi NOT_READY hoặc UNVERIFIED.

Tầng 5 chỉ thực thi khi readiness gates phù hợp đạt; nếu Gateway/runtime chưa an toàn, giữ quyền thực thi đóng.

## 7. Tầng 5 — AI Agent Organization & SDLC Execution

**Đầu vào:** Product Intake đã duyệt (brief, scope, decisions, acceptance, SRC refs, GitHub repo; Builder Artifact nếu có) + Operational Readiness từ Tầng 4.

| Thành phần | Trách nhiệm |
|---|---|
| **Paperclip** | AI Company Management: company/org chart, CEO/Manager, departments, Agent profile, reporting, project/task, delegation, budget, approval, audit |
| **LangGraph** | Workflow/Agent orchestration: graph/state, node calls, dependency, branch/parallelism, checkpoint/resume, retry, quality gates, rework, human interrupt |
| **Agent Workforce** | Product/BA, Architecture, Development, QA, Security, DevOps/SRE, Documentation/Delivery; Project Squad theo nhu cầu |
| **Runtime & AI Access** | CLI/SDK/adapter/tool, Provider/Model, access mode, routing/fallback và usage signal khi hỗ trợ |
| **QA + Quality Gates** | Review, test, security/privacy/dependency checks, evidence, defect/rework, DoR/DoD |
| **Product Delivery** | Acceptance, release readiness, package, docs/runbook, rollback, release/handover |
| **Integration Bridge** | Mapping Paperclip–LangGraph–GitHub, event/state/approval/evidence, idempotency, retry, reconciliation, audit correlation |

Paperclip không tự tạo model/runtime khi tạo Agent profile. LangGraph không thay thế quản trị tổ chức của Paperclip. Bridge cần thiết kế/PoC; không giả định adapter native.

### Năng lực xuyên suốt

- **Human-in-the-loop:** PO duyệt Product Intake/DoR, scope/architecture change, permission/budget, risk exception, acceptance, merge/release/deploy; có quyền pause/stop/reject/resume.
- **Governance & Observability:** identity/permission/policy, audit, logs/metrics/traces, correlation, dashboard, redaction, incident/recovery.
- **Quota & Resource Management:** usage/quota registry theo provider/model/runtime/access mode, budget caps, concurrency/rate limits, fallback allowlist, hard-stop, CPU/RAM/disk/process monitoring.

QA/governance/resource capabilities có thể tổ hợp từ Paperclip, LangGraph, Runtime, GitHub checks và policy; không bắt buộc là service riêng.

### Nguồn trạng thái

| Nguồn | System of record |
|---|---|
| GitHub | Approved brief/decision, source, branch/commit, PR, Issues/Projects, evidence |
| Paperclip | Organization, Agent profiles, assignment, delegation, budget, approval |
| LangGraph | Workflow version, run/thread, node state, checkpoint, execution history |
| Runtime | Process/session, tool calls và execution result |
| Gateway/Router | Routing decision và usage signal quan sát được |
| Bridge | ID mapping, correlation, delivery state tối thiểu |
| NotebookLM | Knowledge service; không phải source of truth |

Task mapping Paperclip ↔ GitHub Issue và state sync phải chốt trong PoC/ADR để tránh hai nguồn trạng thái xung đột.

## 8. Trạng thái kiến trúc

| Hạng mục | Trạng thái |
|---|---|
| Khung Tầng 5 | Đã hình thành; đủ chuyển sang thiết kế chi tiết |
| Paperclip + LangGraph | Đã chọn; vai trò đã phân định; chưa cài/PoC |
| Agent Workforce | Role model đã xác định; instance cần khảo sát |
| Runtime/Provider/Model/quota | Hướng đã xác định; lựa chọn cụ thể chưa chốt |
| Gateway/Router | Nhu cầu xác định; giải pháp/usage telemetry chưa kiểm chứng |
| QA/Quality Gates, Product Delivery | Năng lực xác định; workflow/criteria chưa chốt |
| Integration Bridge | Chưa triển khai; cần PoC |
| SDLC | Chờ nghiên cứu và PO phê duyệt |

Không cần tìm thêm control plane khác chỉ để lấp chỗ trống. Agent, Runtime, Provider, Gateway implementation, quota và SDLC sẽ được quyết định trong khung hiện tại.

## 9. Dịch vụ xuyên tầng và Security

- **NotebookLM:** Knowledge & Memory Service để nghiên cứu SRC/đối chiếu; không phê duyệt, không tự sửa GitHub.
- **GitHub:** System of Record cho approved brief/decision, source, branch, commit, PR, task và evidence; chỉ chứa nội dung được phép công khai.
- **Execution Security:** Workspace Isolation, Gateway-only Execution, Restricted GUI, least privilege, allowlist, approval, audit, pause/stop/revoke và rollback.

Không dùng Paperclip approval/LangGraph interrupt để thay OS-level sandbox/Gateway. Không gửi private transcript, secret hoặc dữ liệu cá nhân lên repo Public/provider chưa được duyệt.

## 10. Lộ trình

1. Chốt Product Intake và Operational Readiness contracts.
2. Inventory và security readiness Tầng 4.
3. PoC Paperclip: org, Agent, task/delegation, budget/approval, audit, pause/stop.
4. PoC LangGraph: state/checkpoint, branch/parallel, interrupt/resume, retry/rework.
5. Thiết kế Workforce, Runtime/Provider, QA gates và Product Delivery.
6. PoC Bridge: mapping, idempotency, event/state sync, recovery/audit.
7. PO duyệt SDLC rồi mới chạy pilot với synthetic/public data.
8. Chỉ thêm framework thứ ba khi PoC chứng minh có gap Paperclip + LangGraph không đáp ứng.

Tài liệu này là blueprint, không xác nhận triển khai. Không cài công cụ, tạo credential/API key, bật billing, cấp quyền mới hoặc thay đổi hệ thống chỉ bởi tài liệu này.

**Tài liệu liên quan:** [Factory State](../operations/factory-state.md) · [Operating Model](../operations/operating-model.md) · [Tier 2](tiers/tier-2-ai-conversation.md) · [Tier 5 detail](tiers/tier-5/architecture.md) · [Tooling Landscape](../research/tooling-landscape.md) · [AI Context](../../AI_CONTEXT.md).