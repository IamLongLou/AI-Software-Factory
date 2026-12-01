# Tầng 5 — Paperclip, LangGraph & Functional Departments Blueprint

**Cập nhật:** 2026-12-01 · **Trạng thái:** Paperclip + LangGraph đã được PO chọn về kiến trúc; chưa triển khai/tích hợp. Gateway, Runtime, Bridge và SDLC workflow cần PoC riêng.  
**Ranh giới:** Tầng 4 chỉ chuẩn bị nền tảng; Tầng 5 mới vận hành SDLC và phát triển sản phẩm. NotebookLM/GitHub là dịch vụ hỗ trợ, không phải tầng.

> **Adopt → Adapt → Build → Own.** Paperclip quản lý tổ chức; LangGraph điều phối workflow; Runtime thực thi. Chỉ xây Bridge/Gateway khi PoC chứng minh có gap. Không tự xây task DB, coding agent hoặc workflow engine thứ ba khi giải pháp sẵn có đáp ứng.

## 1. Kiến trúc được chọn

| Tầng/lớp | Thành phần | Trách nhiệm | Trạng thái |
|---|---|---|---|
| 1 — Idea & SRC | ChatGPT Web + NBLM | Ý tưởng, chọn nguồn, nghiên cứu SRC | Manual-first |
| 2 — AI Advisory Council | PO + AI Conversation + Web tabs | Phân tích, phản biện, duyệt brief/decision | Extension/provider cần kiểm chứng |
| 3 — Builder | AI Studio Build hoặc tương đương | Scaffold/prototype khi hữu ích | Tùy project; output phải review |
| 4 — Platform Enablement | IDE, local setup agents, Paperclip/LangGraph/Bridge/runtime/security | Chuẩn bị nền tảng Tầng 5; không làm sản phẩm | Setup, entitlement, quota, Gateway cần xác minh |
| 5 — AI Organization & SDLC | Paperclip + LangGraph + Workforce + Runtime/AI Access + QA + Delivery | Tổ chức Agent, điều phối SDLC, QA và bàn giao | Khung kiến trúc đã hình thành; chi tiết cần PoC |
| Security | MEM-007 / Gateway / sandbox | Isolation, Gateway-only execution, Restricted GUI | Đã duyệt; Gateway chưa triển khai |

Tầng 5 nhận hai đầu vào:
- **Product Intake:** approved brief/scope/decision/acceptance, SRC refs, GitHub repo và Builder Artifact nếu có.
- **Operational Readiness:** environment/component/runtime/security/test/runbook evidence từ Tầng 4.

## 2. Mô hình tổ chức: chức năng + Project Squad

Dùng ma trận, không cần một model/Agent thường trực cho mỗi chức danh:
- **Functional Departments:** định nghĩa capability, quy trình, tiêu chuẩn, artifact và reviewer.
- **Project Squad:** tập hợp role theo task/phase, thay đổi theo độ phức tạp.
- **Agent Workforce Registry:** role → skill/capability → Agent instance → runtime → provider/model đã xác minh → permission/quota.
- **Paperclip + LangGraph:** Paperclip quản trị organization/assignment; LangGraph chạy workflow đã duyệt.

Một Agent có thể kiêm nhiều role nếu không tạo xung đột; một role có thể có nhiều Agent/provider. Reviewer độc lập (QA/Security/Acceptance) không nên tự xác nhận duy nhất output mình tạo. Mọi đổi role/runtime/model/tool permission/budget phải theo policy/approval.

## 3. Bản đồ phòng ban

| Department | Vai trò điển hình | Đầu ra / cổng chất lượng |
|---|---|---|
| **Product Strategy & Discovery** | Product Owner, Product Analyst/Strategist, Market Researcher, Feasibility Analyst | Problem Statement, Product Brief, mục tiêu đo lường, scope sơ bộ, giả thuyết, build-vs-buy; xác nhận đúng vấn đề/người dùng/tiêu chí thành công |
| **Requirements & BA** | Business Analyst, Requirements Engineer, Use Case/Story Analyst, Reviewer | BRD/SRS khi cần, stories/use cases, business rules, FR/NFR, acceptance, traceability, assumptions; DoR rõ goal/actor/behavior/scope/dependency |
| **UX/UI & Interaction** | UX Researcher/Designer, UI/Interaction Designer, Accessibility Reviewer, UX Writer | User flow, IA, wireframe/prototype, design tokens/components, responsive/accessibility notes, UI acceptance; có trạng thái error/empty/loading/permission |
| **System Architecture & Technical Design** | System/Solution/Application/Integration Architect, Performance Analyst, Reviewer | C4/sequence/state diagrams, interface contract, ADR, threat assumptions, deployment/migration plan; quyết định khó đảo ngược có ADR, boundary/contract đủ chia task |
| **Data & Database Engineering** | Data Architect, DB Designer, Migration Engineer, Data Quality Reviewer | ERD, data dictionary, schema/constraints/indexes, migration/rollback, seed/test data, retention/backup; phân loại dữ liệu và rollback |
| **Software Engineering** | Tech Lead, Frontend/Backend, Database/Integration, Desktop/Mobile, Refactoring, Build/Tooling Engineer | Source, tests, API/schema changes, migration, technical notes, commit/PR; task có scope/module, contract, base SHA, workspace, acceptance và single-writer |
| **Quality Engineering & Testing** | Test Architect, QA Analyst, Unit/Integration/API/E2E/Regression Tester, Independent Reviewer | Strategy/plan/cases, automated tests, test data, execution/defect report, coverage/evidence; test gắn requirement, lỗi được phân loại |
| **Security, Privacy & Compliance** | Security Architect, Secure Code, Dependency/License, Privacy Reviewer, Threat Analyst | Threat model, permission/data matrix, dependency/license report, finding/mitigation; không tự cấp quyền/override policy |
| **Platform, DevOps & SRE** | DevOps, CI/CD, Release Engineer, Infrastructure/Cloud, SRE/Observability | Pipeline, project environment, deployment config, monitoring/alerts, SLO/SLI, runbook, backup/restore, rollback; chỉ thao tác trong scope/approval Tầng 5 |
| **Technical Writing, Research & Knowledge** | Technical Writer, Documentation Engineer, Research Librarian, Learning Analyst, Source Verifier | README, architecture/ADR/API docs, runbook, sourced research note, experiment report, glossary, lessons; review rồi lưu đúng repo |
| **Project / Delivery Management** | Project Planner, Delivery Coordinator, Risk/Dependency Analyst, Release Coordinator | GitHub Issues, Project board, milestones, dependencies, risk register, status, release notes, handoff; Issues là task record, Projects là board |
| **AI Platform Operations** | AI Capability Researcher, Provider Evaluator, Router Policy Analyst, Quota Monitor, Registry Maintainer | Provider/Agent registry, capability matrix, quota snapshot, routing/fallback policy, evaluation; role ≠ model ≠ runtime |
| **Product Delivery & Release Readiness** | Delivery Coordinator, Release Manager, Packaging/Build, Technical Writer, Handover Coordinator | Integrated build/package, release candidate, acceptance evidence, release notes, deployment/handover instructions, docs, known issues, rollback; PO duyệt nghiệm thu/release |

Platform/DevOps & SRE ở đây vận hành **hạ tầng sản phẩm Tầng 5**; cài Paperclip/LangGraph và chuẩn bị host Factory thuộc **Tầng 4**.

## 4. Project Squad

Squad feature thông thường gồm Product/Requirements, Architect/Tech Lead, Developer, QA độc lập; Security/DevOps/Documentation tham gia theo risk/type. Project lớn có thể tách Frontend/Backend/Data/Integration/QA workstreams; task nhỏ không nên tách quá mức vì overhead phối hợp.

PO duyệt scope, budget, quyền nhạy cảm, merge/release/deploy. AI đề xuất/thực thi trong quyền được cấp; reviewer ghi finding, không tự bỏ qua gate.

## 5. Paperclip, LangGraph và Integration Bridge

| Lớp | Sở hữu |
|---|---|
| **Paperclip** | Company/org chart, departments, Agent profiles, reporting, project/task, assignment/delegation, budget, approval, audit |
| **LangGraph** | Workflow graph/version/state, node calls, dependency, branch/parallel, quality gates, rework, checkpoint/resume, human-in-the-loop |
| **Integration Bridge** | Mapping ID, event/state/result/approval, idempotency, timeout/retry/reconciliation, audit correlation; cần PoC |
| **Runtime/Provider/Tool** | Thực thi process/session, model access, connector và tool calls; cấu hình riêng |

Không giả định Paperclip–LangGraph adapter native. Agent profile không tự sinh model/runtime; LangGraph node cũng phải được cấu hình.

### Logical modules (không phải yêu cầu tạo microservice)

Organization/Agent Registry; Project/Task; Provider/Model Registry; Runtime/Tool Registry; Workflow Registry; Planner; Scheduler/Concurrency; Integration Bridge; Context/Handoff; Workspace/Worktree; Execution Security Gateway; Quality Gate; Budget/Quota Guard; State/Recovery; Audit/Observability; Approval/Emergency Control; Knowledge/Artifact Publisher; AI Provider Access Gateway/Router; Product Delivery.

**Planner ≠ Router:** Planner đề xuất breakdown/dependency; Router/Policy chọn route theo capability, data classification, permission, availability, quota và budget đã duyệt. Thiếu dữ liệu/quyền thì deny hoặc hỏi PO.

### Nguồn dữ liệu chuẩn

| Hệ thống | Canonical data |
|---|---|
| GitHub | Approved brief/decision, source, branch/commit, PR, Issue refs, evidence |
| Paperclip | Organization, Agent, reporting, delegation, budget, approval |
| LangGraph | Workflow version, run/thread, node state, checkpoint, execution history |
| Runtime | Process/session và tool results |
| Bridge | Mapping/correlation/delivery metadata tối thiểu; không là business DB |
| NotebookLM | Knowledge/research, không phải source of truth |

Task mapping Paperclip ↔ GitHub Issue và sync state phải chốt bằng PoC/ADR; không để hai hệ thống ghi độc lập cùng một canonical field.

## 6. AI Provider Pool và Knowledge Management

Ưu tiên cloud inference, không mặc định self-host model; cloud inference không đồng nghĩa cloud execution.

- **Tầng 2 Web pool:** ChatGPT, Gemini, DeepSeek, Qwen, Kimi; active participant phụ thuộc tab bound/available.
- **API:** tùy chọn; connector, credential, quota/billing và data policy phải duyệt/xác minh.
- **YandexGPT:** Independent API Reviewer theo MEM-009, không thay Web peer.
- **Coding:** model cần gắn với coding-agent runtime; chat model tự thân không phải coding agent.
- **QA:** model đề xuất test; test runner thật mới thực thi.
- **Retrieval:** chỉ thêm embedding/reranking/RAG khi có corpus/use case rõ.

Danh mục provider/version/quota/terms chính thức nằm trong [Tooling Landscape](../../../research/tooling-landscape.md); không duy trì shortlist thứ hai ở đây. Phân biệt Web, CLI/subscription và API quota. Không xoay account, tự bật billing hoặc gửi dữ liệu nhạy cảm chưa được duyệt.

**NotebookLM/Gemini Notebook:** nghiên cứu và đối chiếu tài liệu được phép; nguồn phải có ngày/version. Kết luận/ADR/decision/test report chính thức cần review và lưu GitHub. Không nạp private transcript/secret khi chưa có quyền.

## 7. Tool stack và ranh giới Tầng 4

- **Đã chọn về kiến trúc:** Paperclip + LangGraph.
- **Chưa chốt:** Integration Bridge, Agent Runtime, Provider/Model, Gateway/Router, quota và workflow SDLC.
- **System of Record:** GitHub Issues/Projects/PR/Actions theo mapping được PoC.
- **Builder/Knowledge:** AI Studio Build và NotebookLM ở tầng tương ứng, không thay control plane.

Tầng 4 inventory/setup/security/readiness host, IDE, Paperclip, LangGraph, Bridge, runtime/provider, GitHub, storage/logging, Gateway/sandbox. Có thể inspect/setup/test sau approval; **không viết tính năng hoặc hoàn thiện backlog sản phẩm**.

MEM-007: Workspace isolation, Gateway-only execution, Restricted GUI. Gateway chưa triển khai; không mở L1–L3 trên máy thật trước khi có Gateway/sandbox được kiểm chứng. Không tắt Defender/Firewall/antivirus, nâng quyền hoặc truy cập toàn ổ đĩa.

Không thêm framework điều phối thứ ba theo mặc định (Temporal/CrewAI/Flowise/OpenHands/Armada…). Chỉ xem xét khi PoC chứng minh Paperclip + LangGraph không đáp ứng một yêu cầu cụ thể.

## 8. GitHub-first workflow và quality gates

**Task lifecycle:** Issue/Intake → breakdown/dependency → PO approval → task/branch/worktree → execution → build/test/checks → independent review → PO merge → release/deploy approval → learning/decision update.

**Issue tối thiểu:** Project/Task ID, goal/scope, acceptance, dependency/blocker, files/modules, data/risk, role, runtime/provider allowlist, quota/budget, test/evidence, approval, handoff/rollback.

**Definition of Ready:** goal/scope/acceptance rõ; dependency/base SHA/workspace xác định; path/tool/provider được phép; data/risk phân loại; test/evidence và budget rõ.

**Definition of Done:** đúng scope; diff/commit reviewable; test phù hợp đã chạy; finding nghiêm trọng xử lý hoặc risk accepted; docs/ADR/migration cập nhật khi cần; không lộ secret; PR reviewed; merge/release do người có quyền; handoff/learning cập nhật.

## 9. Lộ trình triển khai

| Stage | Mục tiêu |
|---|---|
| 0 — Operational Readiness | Tầng 4 inventory/security/setup; bàn giao evidence, chưa làm sản phẩm |
| 1 — Paperclip PoC | Org/Agent/manager, project/task, delegation, budget/approval, pause/stop, audit/recovery |
| 2 — LangGraph PoC | Synthetic graph, state/checkpoint, branch/parallel, resume, retry, interrupt, gates/rework |
| 3 — Bridge PoC | Mapping, event/state sync, idempotency, timeout/retry, pause/stop, audit |
| 4 — Controlled pilot | Sau khi PO duyệt SDLC/security; một project nhỏ, synthetic/public data, QA độc lập |

Chỉ mở rộng khi evidence chứng minh chất lượng, recovery, quota/cost, security và effort vận hành đạt. Không đổi SDLC, quyền, ngân sách hoặc kiến trúc nếu chưa được PO duyệt.

## 10. Task Continuity, Security và Cost

Task Continuity là tiếp tục dựa trên state/evidence, không phải chuyển suy nghĩ ẩn giữa model. Handoff cần Task ID, goal/scope/acceptance, dependency, repo/branch/base SHA, role/runtime, status/attempt, diff, test, errors/side effects, artifact, checkpoint, blocker, approval và next action.

Takeover phải reconcile Git/filesystem/process/test; không cấp writer mới khi worker cũ còn khả năng ghi. Retry phải idempotent; side effect chưa rõ phải đối soát; không hứa exactly-once khi hệ thống ngoài không hỗ trợ.

- MEM-007 có hiệu lực; local execution cần Gateway/sandbox và approval.
- Không tự tạo credential/API key, billing/subscription hoặc quyền admin.
- Không tắt Defender/Firewall/antivirus; không tự do đọc toàn ổ đĩa.
- Budget/quota không rõ hoặc vượt cap → hard-stop; không auto-merge/release/deploy.
- Public repo không chứa transcript private, secret, personal data hoặc log nhạy cảm.
- Dùng synthetic/public data cho PoC; remote inference không cấp quyền cloud execution.

## 11. Thứ tự PoC và chỉ số

**PoC:** (1) environment/security readiness → (2) Paperclip → (3) LangGraph → (4) Runtime/provider/quota/data policy → (5) Bridge → (6) Product Intake/DoR → (7) pilot → (8) decision gate.

**Metrics:** Issue-ready → PR-ready lead time; first-pass acceptance; escaped defect/severity; test pass/coverage; rework; blocked time by context/quota/tool; recovery success; cost/request failure; coordination overhead; learning usefulness; CPU/RAM/process; setup/maintenance effort.

Không tối ưu số Agent/request. Tối ưu chất lượng, lead time, continuity, cost và knowledge gain.

## Nguồn tham khảo

- [Paperclip](https://github.com/paperclipai/paperclip) · [Docs](https://docs.paperclip.ing/)
- [LangGraph](https://github.com/langchain-ai/langgraph) · [Docs](https://docs.langchain.com/oss/python/langgraph/overview)
- [GitHub Actions](https://docs.github.com/actions)
- [Tooling Landscape](../../../research/tooling-landscape.md) — nguồn chuẩn cho provider/runtime/version/quota.

Các nguồn/entitlement cần xác minh lại trước cài đặt. Blueprint này không tự cho phép triển khai, credential, billing hoặc system changes.