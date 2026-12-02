# Kiến trúc AI Software Factory — năm tầng

**Cập nhật:** 2026-12-02 · **Trạng thái:** Định hướng Workbench được PO chấp thuận; connector và SDLC engine cần PoC.

## 1. Kiến trúc nền tảng

**Multi-AI Chat Desktop là desktop workbench và điểm điều hành trung tâm xuyên năm tầng.** Reuse-first: tận dụng Tauri/WebView, AI adapters, workflow engine, bridge, persistence và UI; mở rộng bằng module/connector mỏng.

Workbench không mặc nhiên là IDE, SDLC engine hoàn chỉnh hoặc execution sandbox. Xem [Multi-AI Chat Workbench](multi-ai-chat-workbench.md).

## 2. Năm tầng

| Tầng | Trách nhiệm | Đầu ra |
|---|---|---|
| **1 — Idea & SRC** | Idea intake, research, NotebookLM, SRC và evidence | Research brief + evidence pack |
| **2 — AI Advisory Council** | Multi-AI Chat điều phối AI Web, phân vai, debate, review và synthesis | Advisory Report; PO-approved brief/decision |
| **3 — Builder** | Google AI Studio Build/công cụ phù hợp tạo prototype/scaffold | Builder Artifact đã review |
| **4 — Platform Enablement** | Project Viewer, GitHub/IDE connectors, workspace, runtime, Gateway và observability | Project workspace + operational readiness |
| **5 — AI Organization & SDLC** | Agent Workforce, workflow, coding, QA, security, rework và delivery | Product increment + test/evidence + PO acceptance |

NotebookLM và GitHub là dịch vụ xuyên tầng; không đánh số riêng.

## 3. Luồng phát triển khép kín

```mermaid
flowchart TD
  PO["Product Owner"]
  W["Multi-AI Chat Desktop — Workbench"]
  T1["T1: Idea & SRC"]
  T2["T2: AI Advisory Council"]
  T3["T3: Builder / AI Studio"]
  GH["GitHub — System of Record"]
  VIEW["T4: Project Viewer + GitHub Connector"]
  IDE["T4: IDE / Agent Connector + Workspace"]
  SDLC["T5: SDLC Orchestration + Agent Workforce"]
  QA["QA / Security / Independent Review"]
  GATE["Execution Gateway / Sandbox"]
  PO --> W
  W --> T1 --> T2 --> PO
  PO --> T3 --> GH
  PO --> GH --> VIEW --> IDE
  IDE --> GATE --> SDLC --> QA
  QA -->|"Finding / rework"| IDE
  QA -->|"Evidence / ready"| PO
  QA --> GH
  GH --> W
```

T4 chuẩn bị kết nối và môi trường; T5 thực thi SDLC. Sơ đồ là target flow, không phải deployment topology hoặc bằng chứng triển khai.

## 4. Tầng 1–3: discovery, council và builder

- **Tầng 1:** Workbench nhận Idea/Research Contract; NotebookLM/Web research hỗ trợ SRC discovery. P1/P2 hiện hành vẫn tuân [Two-prompt Spec](../research/prompts/TWO_PROMPT_GENERATION_SPEC.md); manual handoff là fallback.
- **Tầng 2:** AI Web participants được điều phối qua Multi-AI Chat Desktop. Role, rounds, context và provider mapping phải phản ánh capability đã PoC.
- **Tầng 3:** AI Studio Build là Builder ưu tiên PoC. Workbench quản lý brief/handoff/artifact; không giả định AI Studio API hoặc sync trực tiếp.

## 5. Tầng 4 — Platform Enablement

1. **Project Viewer:** project tree, source read-only, preview, diff/history.
2. **GitHub Connector:** repo/branch/commit/PR/Issue; quyền đọc/ghi theo policy.
3. **IDE / Agent Connector:** mở workspace, gửi task/context, nhận status/diff/build/test evidence.
4. **Workspace & Runtime:** môi trường task-scoped, single-writer, process lifecycle và recovery.
5. **Execution Gateway:** filesystem/CLI/Git/package/GUI isolation, allowlist, approval, audit và stop/revoke.

Viewer không thay IDE. Tầng 4 chuẩn bị và kiểm chứng platform; không nhận backlog sản phẩm hoặc tự phát triển feature.

MEM-007 bắt buộc Workspace Isolation, Gateway-only Execution và Restricted GUI. Git worktree không phải OS sandbox. Execution Gateway chưa được xác minh; không mở local execution trên máy thật trước khi có Gateway/sandbox đạt yêu cầu.

## 6. Tầng 5 — AI Organization & SDLC

- **SDLC Orchestration:** task graph, dependencies, state, checkpoint/resume, retry, quality gates, rework và human approval.
- **Agent Workforce:** Product/BA, Architecture, Development, QA, Security, DevOps/SRE, Documentation/Delivery.
- **IDE Agents:** worker thực thi coding/build/test; không tự mở scope hoặc tự duyệt output.
- **Independent Review:** Council/QA/Security kiểm tra đúng commit/diff/evidence; finding tạo task rework.
- **Product Delivery:** acceptance evidence, package, docs, runbook, rollback và handover.

Workflow engine của Multi-AI Chat Desktop là điểm reuse ban đầu cho AI Conversation. Mở rộng sang SDLC cần PoC. LangGraph và Paperclip là ứng viên cho workflow/organization capabilities; MEM-016/017 được giữ làm lịch sử quyết định, nhưng cần đánh giá lại mức tích hợp và trùng lặp theo hướng Workbench mới. Không mặc định triển khai song song.

## 7. Nguồn trạng thái và governance

| Nguồn | Dữ liệu chuẩn |
|---|---|
| GitHub | Approved brief/decision, source, branch/commit, PR, Issues/Projects, evidence |
| Workbench | AI sessions, participant, workflow run, context refs và orchestration state |
| IDE Agent Runtime | Process/session, tool calls, execution result |
| Execution Gateway | Permission, command/file access, audit và policy events |
| NotebookLM | Research knowledge/evidence references; không phải source of truth |

Task/Artifact/Evidence phải liên kết Project ID, Task ID, revision/commit, nguồn, thời điểm và reviewer. Không tạo hai nguồn task state cạnh tranh.

## 8. Quyền và cổng an toàn

PO duyệt scope, architecture change, context/data sharing, permission, provider/budget, acceptance, merge, release và deploy. Không auto-merge/release/deploy.

Mọi local execution tuân MEM-007, least privilege, workspace isolation, allowlist, approval, audit, redaction, timeout, resource caps và pause/stop/revoke. Không tự bật billing, né quota, nâng quyền hoặc sửa ngoài workspace.

## 9. Trạng thái kiến trúc

| Hạng mục | Trạng thái |
|---|---|
| Multi-AI Chat Desktop làm Workbench nền | Định hướng được PO chấp thuận |
| Tauri/WebView/workflow reuse | Có trong upstream; cần audit đúng fork/commit |
| AI Web provider mapping | Cần adapter mapping/PoC |
| AI Studio Builder handoff | Manual-first; automation chưa xác minh |
| Project Viewer | Target design; chưa triển khai |
| GitHub Connector | Target design; quyền/flow cần PoC |
| IDE/Agent Connector | Target design; ACP/Junie/IDE-native cần PoC |
| SDLC orchestration | Target design; cần chọn reuse/extend/engine sau PoC |
| Paperclip/LangGraph | Đã có quyết định kiến trúc trước; cần đánh giá lại mức cần thiết |
| Execution Gateway | Policy bắt buộc; chưa xác minh triển khai |

**Lộ trình:** audit fork → GitHub read-only/Viewer PoC → IDE Agent PoC → contracts → SDLC workflow/QA gates → security/recovery tests → PO pilot approval.

**Tài liệu liên quan:** [Workbench](multi-ai-chat-workbench.md) · [Tier 2](tiers/tier-2-ai-conversation.md) · [Tier 3](tiers/tier-3-builder.md) · [Tier 5](tiers/tier-5/architecture.md) · [Factory State](../operations/factory-state.md).
