# Tầng 5 — AI Organization & SDLC Execution

**Cập nhật:** 2026-12-02 · **Trạng thái:** Target design; SDLC workflow, runtime, connector và security cần PoC/approval.

## 1. Mục tiêu

Tầng 5 hoàn thiện sản phẩm từ Product Intake đã duyệt. Multi-AI Chat Workbench điều phối task và trạng thái; IDE Agents thực thi; QA/Security review độc lập; GitHub lưu source và evidence.

## 2. Thành phần

| Thành phần | Trách nhiệm | Trạng thái |
|---|---|---|
| **Workbench / SDLC Orchestrator** | Task graph, dependencies, state, checkpoint/resume, rework, approvals | Reuse workflow hiện có; mở rộng/engine cần PoC |
| **Agent Workforce** | Product/BA, Architecture, Development, QA, Security, DevOps/SRE, Documentation/Delivery | Role model; instance/capability cần đánh giá |
| **IDE Agent Runtime** | Coding, build, test, sửa lỗi trong workspace được cấp | Connector/runtime chưa chốt |
| **GitHub Integration** | Issue, branch, commit, PR, diff, evidence | Target connector; flow cần PoC |
| **QA + Quality Gates** | Review, test, security/privacy/license, evidence, defect/rework | Năng lực đã xác định; criteria chờ SDLC design |
| **Product Delivery** | Acceptance, package, docs/runbook, rollback, release/handover | Workflow chưa chốt |
| **Execution Gateway** | Workspace isolation, filesystem/CLI/Git/package/GUI policy | MEM-007 bắt buộc; implementation chưa xác minh |

## 3. Orchestration và organization

Workflow engine của Multi-AI Chat Desktop là điểm reuse ban đầu, nhưng workflow hội thoại hiện có không chứng minh đã đáp ứng SDLC state/dependency/recovery.

- **LangGraph:** ứng viên cho graph/state/checkpoint/resume và human interrupt.
- **Paperclip:** ứng viên cho company/org chart, Agent profiles, assignment, budget và audit.
- **Workbench Core:** giữ vai trò desktop console, project/session, connector registry và orchestration UI.

MEM-016/017 đã ghi nhận Paperclip + LangGraph là lựa chọn kiến trúc. Theo định hướng Workbench mới, cần đánh giá lại capability, tích hợp và phần trùng lặp trước khi triển khai; không mặc định dùng cả hai. PO duyệt lựa chọn sau PoC.

## 4. Agent Workforce

| Nhóm | Trách nhiệm |
|---|---|
| Product/BA | Intake, scope, requirement, acceptance |
| Architecture/UX | Architecture, contracts, ADR, UX |
| Development | Source, integration, migration, refactor |
| QA | Test strategy, execution, defect, independent verification |
| Security | Threat model, secure review, dependency/license, privacy |
| DevOps/SRE | CI/CD, environment, observability, reliability, release |
| Documentation/Delivery | Docs, package, runbook, handover |

Role ≠ Agent instance ≠ Provider/Model ≠ Runtime ≠ Tool. Reviewer phải độc lập đủ với người tạo output. Không bắt buộc mỗi role là một Agent cố định.

## 5. Luồng SDLC

1. PO duyệt Product Intake, scope, acceptance và risk.
2. Workbench tạo Task Contract, dependency, allowed paths và execution policy.
3. Orchestrator phân công role/Agent; mỗi task có workspace/branch riêng.
4. IDE Agent thực thi coding/build/test qua Gateway/sandbox.
5. GitHub nhận commit/PR và evidence.
6. QA/Security/AI Council review đúng revision; finding tạo task rework.
7. Lặp đến khi quality gates đạt; PO nghiệm thu và quyết định merge/release/deploy.

Task state tối thiểu: CREATED, DISPATCHED, ACCEPTED, RUNNING, COMPLETED, FAILED, CANCELLED, BLOCKED. Không đồng nhất dispatch với nhận task hoặc completion với acceptance.

## 6. Runtime, Provider và security

Tách rõ:
- **Agent Runtime:** CLI/SDK/ACP/IDE-native adapter, process/session, I/O, timeout và recovery.
- **Provider/Model:** model ID, auth, capability, quota, terms, retention và billing.
- **AI Provider Gateway/Router:** routing/usage policy khi provider hỗ trợ.
- **Execution Gateway:** bảo vệ máy/workspace, không phải AI Provider Router.

Mọi local action tuân MEM-007: workspace isolation, Gateway-only execution, Restricted GUI, least privilege, allowlist, approval, audit, redaction, pause/stop/revoke và rollback. Không chạy admin mặc định, truy cập toàn ổ đĩa, sửa ngoài scope hoặc tắt security controls.

## 7. QA và Delivery

QA xuyên SDLC: traceability, requirement/architecture/code review, unit/integration/API/E2E/non-functional tests, security/privacy/license checks, evidence và rework. Finding ghi severity, location, impact, evidence và retest.

Delivery chuẩn bị integrated build, version, package, release notes, docs, runbook, known issues và rollback. Quality gate PASS không tự cấp quyền release; PO duyệt acceptance, merge, release và deploy.

## 8. Source of truth

| Hệ thống | Dữ liệu chuẩn |
|---|---|
| GitHub | Approved brief/decision, source, branch/commit, PR, task references, evidence |
| Workbench | AI session, connector, orchestration run và context references |
| Agent Runtime | Process/session, tool calls, execution result |
| Gateway | Permission, execution audit và policy events |
| NotebookLM | Research knowledge/evidence; không phải source of truth |

Không tạo task database cạnh tranh. Mapping Paperclip/GitHub nếu dùng phải có ADR và reconcile strategy.

## 9. PoC và trạng thái

Cần chứng minh: IDE Agent dispatch/accept/complete; workspace isolation; task state recovery; single-writer; GitHub branch/PR flow; QA rework loop; audit/redaction; budget/quota stop; runtime halt khi interrupt.

**Chưa chốt:** LangGraph/Paperclip có cần thiết; runtime/Agent/Provider; SDLC workflow; Gateway implementation; task mapping; quality criteria. Chỉ pilot sau PO approval và security readiness.

**Tài liệu liên quan:** [Workbench](../../multi-ai-chat-workbench.md) · [Organization Blueprint](organization-and-departments.md) · [Factory Architecture](../../factory-architecture.md) · [MEM-016/017](../../../operations/ai-coordination/memory/APPROVED_DECISIONS.md).
