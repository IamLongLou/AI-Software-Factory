# Tầng 5 — AI Agent Organization & SDLC Execution

**Cập nhật:** 2026-12-01 · **Trạng thái:** Khung kiến trúc đã hình thành; Paperclip + LangGraph được chọn về kiến trúc. Chưa xác nhận cài đặt/tích hợp. Agent cụ thể, Runtime, Provider/Model, Bridge, Gateway/Router, quota và SDLC workflow vẫn cần PoC/approval.

## 1. Mục tiêu và kiến trúc

Tầng 5 tiếp nhận Product Intake đã duyệt cùng Operational Readiness từ Tầng 4; tổ chức Agent Workforce, điều phối SDLC, kiểm soát chất lượng và chuẩn bị nghiệm thu/phát hành.

Sáu nhóm thành phần:

1. **Paperclip:** AI Company Management / Organization Control Plane.
2. **LangGraph:** SDLC Workflow & Agent Orchestration.
3. **Agent Workforce:** Agent theo vai trò chuyên môn.
4. **Runtime & AI Access:** runtime, tools, provider/model và Gateway/Router capability.
5. **QA + Quality Gates:** review, test, security và evidence xuyên SDLC.
6. **Product Delivery:** acceptance, release readiness, package và handover.

Năng lực xuyên suốt: **Human-in-the-loop**, **Governance & Observability**, **Quota & Resource Management**.

Nguyên tắc: Paperclip quản lý tổ chức; LangGraph chạy workflow. Role ≠ Agent instance ≠ Provider/Model ≠ Runtime ≠ Tool. QA/Security reviewer phải độc lập đủ; PO duyệt các cổng trọng yếu. Free-first, quota-resilient, least privilege, evidence-based; không auto-merge/release/deploy. Adopt → Adapt → Build → Own; chỉ xây Bridge/Gateway khi chứng minh có gap.

## 2. Sơ đồ

~~~mermaid
flowchart TB
  PO["Product Owner / Human Authority"]
  IN["Product Intake + Operational Readiness"]
  subgraph PC["PAPERCLIP — ORGANIZATION CONTROL PLANE"]
    ORG["Company · Org Chart · Managers · Departments"]
    AG["Agent Profiles · Skills · Runtime Binding"]
    TASK["Projects · Tasks · Delegation · Budget · Approval"]
    ORG --> AG --> TASK
  end
  subgraph LG["LANGGRAPH — WORKFLOW ORCHESTRATION"]
    WF["Approved Workflow + Version"]
    ST["State · Checkpoint · Resume"]
    DEP["Dependency · Branching · Parallelism"]
    QG["Quality Gates · Rework · Escalation"]
    WF --> ST
    WF --> DEP --> QG
  end
  subgraph ACCESS["RUNTIME & AI ACCESS"]
    RT["Agent Runtime · CLI · SDK · Adapter"]
    GW["Gateway/Router capability"]
    MP["Provider / Model"]
    TOOLS["GitHub · Workspace · Build · Test · Tools"]
    RT --> GW --> MP
    RT --> TOOLS
  end
  SEC["Execution Security"]
  QA["QA · Independent Review · Evidence"]
  DEL["Product Delivery"]
  PO --> IN --> PC
  PC <--> LG
  LG --> ACCESS --> SEC --> QA
  QA -->|"Pass"| DEL
  QA -->|"Fail / rework"| LG
  DEL --> PO
  HITL["Human approval / intervention"]
  GOV["Policy · Audit · Observability"]
  RES["Quota · Budget · Resource limits"]
  HITL -.-> PC
  HITL -.-> LG
  HITL -.-> DEL
  GOV -.-> PC
  GOV -.-> LG
  GOV -.-> ACCESS
  RES -.-> PC
  RES -.-> ACCESS
~~~

Đây là sơ đồ trách nhiệm logic, không phải deployment topology hoặc bằng chứng tích hợp. QA và các năng lực xuyên suốt có thể được tổ hợp từ workflow, policy, tool và quy trình; không bắt buộc là service độc lập.

## 3. Paperclip — AI Company Management

Paperclip quản lý:
- Company/workspace, mục tiêu, org chart, CEO/Executive, Manager, departments và reporting.
- Agent profiles: role, responsibility, skills, manager, runtime/adapter binding, status.
- Project, milestone, task/issue, assignment, delegation, blocker và progress.
- Budget/approval trong phạm vi sản phẩm hỗ trợ.
- Audit/history, pause/stop và điều hành.

**Ranh giới:** Agent profile không tự tạo model, runtime hoặc quyền thực thi. Cần xác minh budget/usage theo từng provider/access mode; không giả định Paperclip nhìn thấy quota Web/CLI.

## 4. LangGraph — SDLC Orchestration

LangGraph điều phối workflow graph/state có version, Agent/node invocation, dependency, conditional routing, sequential/parallel execution, checkpoint/resume, timeout/retry, quality gates, rework, escalation và human interrupt.

LangGraph không quản trị company/org chart/Agent hierarchy/budget của Paperclip. SDLC cụ thể — phase, artifact, gate, role, dependency, DoR/DoD và release flow — vẫn chờ PO phê duyệt.

## 5. Agent Workforce

| Nhóm | Vai trò điển hình | Trách nhiệm |
|---|---|---|
| Product/BA | Product Manager, BA, Requirements Analyst | Intake, scope, requirement, acceptance, traceability |
| Architecture/UX | System/Solution/Integration Architect, UX/UI Designer | Architecture, contract, ADR, interaction |
| Development | Tech Lead, Frontend/Backend, Database/Integration Engineer | Code theo scope, contract, workspace và acceptance |
| QA | QA/Test Engineer, Test Architect, Independent Reviewer | Test strategy/cases, execution, defect, independent verification |
| Security | Security/Threat Model, Dependency/License, Privacy Reviewer | Threat model, secure review, policy/data/license, remediation |
| DevOps/SRE | DevOps, CI/CD, Release Engineer, SRE | Pipeline, environment, observability, reliability, release/rollback |
| Documentation/Delivery | Technical Writer, Documentation Engineer, Release Coordinator | Docs, release notes, package, runbook, handover |

Role định nghĩa trách nhiệm; Agent instance là cấu hình cụ thể. Một Agent có thể kiêm role nếu không xung đột; một role có thể có nhiều Agent. Tạo Project Squad theo phase/task, không buộc mọi department tham gia. QA/Security reviewer phải độc lập đủ. Agent không tự cấp quyền hoặc sửa policy của chính nó.

## 6. Runtime & AI Access

| Lớp | Trách nhiệm / điều phải xác minh |
|---|---|
| **Agent Runtime** | CLI/SDK/adapter/harness/process/session, I/O, tool calls, timeout, stop/recovery. Gemini CLI là ứng viên PoC, không có nghĩa quota giống Gemini Web. |
| **Provider/Model** | Model ID/version, capability, context/tool support, auth mode, quota/rate limit, telemetry, terms, retention/training, region, price/trial, date/source verification. |
| **AI Gateway/Router** | Capability/policy routing, allowlist, fallback, concurrency, timeout/retry, usage/cost signal, budget cap, hard-stop và audit correlation. Chưa chọn giải pháp. |
| **Tools** | GitHub, workspace/filesystem, shell, package manager, build/test, browser và connectors. |

Phân biệt Web account, CLI/subscription và Provider API: quota/billing không đồng nhất. Gateway có thể route/đo API khi provider hỗ trợ; không giả định có thể đọc/gộp quota Web/CLI. Khi telemetry không đáng tin, dùng cap thủ công/concurrency limit/hard-stop. Không tự chuyển sang route trả phí hoặc bật pay-as-you-go.

**Execution policy:** workspace isolation, per-task scope, single-writer, Gateway-only execution, Restricted GUI, least privilege, allowlist, risk-based approval, audit, pause/stop/revoke và rollback. Không chạy Administrator mặc định, truy cập toàn ổ đĩa, sửa/xóa ngoài scope hoặc tắt Defender/Firewall/antivirus. Paperclip approval/LangGraph interrupt không thay OS sandbox/Gateway.

## 7. QA + Quality Gates

QA là năng lực xuyên SDLC, không chỉ là test cuối. Phạm vi:
- Traceability từ goal/requirement/risk đến acceptance và test.
- Review requirement, architecture, code, dependency/license, security/privacy, docs và release readiness.
- Test unit/integration/API/E2E/regression/performance/accessibility/security theo scope.
- Evidence: test result, redacted logs, report, coverage phù hợp, finding, commit/PR và artifact.
- Rework: fail → finding → assignment → fix → retest; giới hạn retry/escalation.
- Independent review; DoR/DoD theo workflow đã duyệt.
- Finding không được xử lý phải chuyển PO quyết định; Agent không tự bỏ qua gate.

Gate có thể chạy qua LangGraph, Paperclip approval/review, GitHub Actions/checks và reviewer. Tiêu chí PASS/FAIL cụ thể chờ SDLC design.

## 8. Product Delivery

Product Delivery tích hợp build/artifact/revision/version, xác minh acceptance/test/security evidence/known issues, chuẩn bị package, release notes, docs, deployment/handover instructions, runbook và rollback. Ghi liên kết commit/PR, artifact, evidence và release metadata lên GitHub theo policy.

PO/người có thẩm quyền duyệt acceptance, merge, release, deploy và production handover. Quality gate PASS không tự cấp quyền release/deploy.

## 9. Năng lực xuyên suốt

- **Human-in-the-loop:** PO duyệt Product Intake/DoR, scope/architecture change, permission/provider/budget, risk exception, acceptance, merge/release/deploy; có quyền pause/stop/reject/resume.
- **Governance & Observability:** identity/role/permission, project boundary, data policy, audit, logs/metrics/traces, correlation ID, redaction, retention, dashboard, incident/recovery.
- **Quota & Resource Management:** quota/usage theo provider/model/runtime/access mode, budget cap, rate/concurrency, queue, timeout/retry budget, fallback allowlist, hard-stop, CPU/RAM/disk/network/process và cost accounting.

## 10. Luồng và nguồn trạng thái

**Luồng:** PO duyệt Intake → Paperclip phân công → Bridge yêu cầu LangGraph chạy workflow duyệt → Runtime/Tool thực thi trong Security Boundary → QA gate → rework hoặc Delivery → PO acceptance/release decision.

| Nguồn | Dữ liệu chuẩn |
|---|---|
| GitHub | Approved brief/decision, source, branch/commit, PR, Issues/Projects, evidence/release artifact |
| Paperclip | Company/org, Agent profiles, assignment/delegation, budget/approval |
| LangGraph | Workflow version, run/thread, node state, checkpoint, execution history |
| Runtime | Process/session, tool call, execution result |
| Gateway/Router | Routing decision, provider/model usage signals |
| Bridge | ID mapping, correlation, delivery state tối thiểu |
| NotebookLM | Knowledge service, không phải source of truth |

Bridge cần PoC về ID mapping, event/state/approval/evidence, idempotency, timeout, retry, reconciliation và audit. Không giả định adapter native; không tạo business database song song. Task mapping Paperclip ↔ GitHub Issue cần ADR để tránh hai state source xung đột.

## 11. Trạng thái kiến trúc

| Thành phần | Trạng thái |
|---|---|
| Khung Tầng 5 | Đã hình thành; đủ sang thiết kế chi tiết |
| Paperclip + LangGraph | Đã chọn; vai trò phân định; chưa cài/PoC |
| Agent Workforce | Role/department đã xác định; instance chưa chọn hết |
| Runtime/Provider/Model/quota | Hướng đã xác định; lựa chọn cụ thể chưa chốt |
| Gateway/Router | Nhu cầu xác định; giải pháp/telemetry chưa kiểm chứng |
| QA/Quality Gates, Product Delivery | Năng lực xác định; criteria/workflow chưa chốt |
| Integration Bridge | Chưa triển khai; cần PoC |
| SDLC | Chờ PO nghiên cứu và phê duyệt |

Không cần tìm control plane khác chỉ để lấp chỗ trống. Các lựa chọn Agent, Runtime, Provider, Gateway, quota và SDLC được quyết định trong khung này, không tự thay đổi vai trò Paperclip/LangGraph.

## 12. PoC và lộ trình

1. **Paperclip:** org chart, Agent lifecycle, delegation, task, budget/approval, audit, pause/stop, recovery.
2. **LangGraph:** version/state/checkpoint, branch/parallelism, interrupt/resume, retry, rework, gate primitives.
3. **Workforce:** role catalog, capability, independence, runtime binding, evaluation, lifecycle.
4. **Runtime/AI Access:** provider/model, auth, quota/telemetry, fallback, privacy, cost guard.
5. **QA/Delivery:** traceability, evidence, review independence, rework limits, acceptance/release/handover.
6. **Bridge:** mapping, idempotency, event delivery, correlation, reconciliation/recovery.
7. **Pilot:** chỉ sau PO duyệt SDLC và Security Readiness; project nhỏ, synthetic/public data.

Không cài công cụ, tạo credential/API key, bật billing, mở quyền hoặc triển khai production chỉ bởi tài liệu này.

**Tài liệu liên quan:** [Factory Architecture](../../factory-architecture.md) · [Operating Model](../../../operations/operating-model.md) · [Organization Blueprint](organization-and-departments.md) · [Tooling Landscape](../../../research/tooling-landscape.md) · [Approved Decisions](../../../../operations/ai-coordination/memory/APPROVED_DECISIONS.md).