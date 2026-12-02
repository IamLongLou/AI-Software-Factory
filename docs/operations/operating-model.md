# Mô hình vận hành AI Software Factory

**Cập nhật:** 2026-12-02 · **Chủ trì:** Product Owner.

## 1. Mô hình

Multi-AI Chat Desktop là workbench trung tâm xuyên năm tầng. PO điều hành; AI Web tư vấn; Builder tạo prototype; IDE Agents thực thi; GitHub lưu source/evidence; QA xác minh.

## 2. Năm tầng

| Tầng | Hoạt động | Đầu ra |
|---|---|---|
| **1 — Idea & SRC** | Idea intake, research, NotebookLM, SRC/evidence | Research brief + evidence |
| **2 — AI Advisory Council** | Multi-AI analysis, debate, review, synthesis | Advisory Report; PO-approved brief/decision |
| **3 — Builder** | AI Studio Build/công cụ phù hợp, khi hữu ích | Reviewed Builder Artifact |
| **4 — Platform Enablement** | Project Viewer, GitHub/IDE connector, workspace, runtime, Gateway | Operational readiness |
| **5 — AI Organization & SDLC** | Agent Workforce, task orchestration, coding, QA, security, rework, delivery | Product increment + evidence |

Chi tiết: [Workbench Architecture](../architecture/multi-ai-chat-workbench.md).

## 3. Vòng đời khép kín

Idea → SRC → Council → PO approval → Builder (optional) → GitHub → Project Viewer → IDE Agent → build/test → PR → AI/QA review → IDE rework → review lại → PO acceptance.

Workbench chuyển Context Pack/Task Contract; không chuyển toàn bộ chat history. Mọi handoff gắn project, task, revision, permission và evidence.

## 4. Ranh giới công cụ

- **Multi-AI Chat Desktop:** UI/workbench và workflow đa AI; không mặc nhiên là IDE hoặc SDLC engine hoàn chỉnh.
- **Project Viewer:** đọc source, tree, preview, diff/history; không chạy/sửa code.
- **IDE Agent:** coding/build/test trong workspace được cấp.
- **GitHub:** source of truth cho approved brief/decision, source, branch, commit, PR, task references và evidence.
- **NotebookLM:** SRC/knowledge; không phê duyệt.
- **LangGraph/Paperclip:** ứng viên orchestration/organization cần đánh giá lại; không mặc định triển khai.

## 5. Cổng PO

PO duyệt scope, architecture trọng yếu, provider/data sharing, permission, budget, risk exception, acceptance, merge, release và deploy. AI không tự quyết định hoặc tự mở quyền.

## 6. Security và quota

Mọi local action tuân MEM-007: workspace isolation, Gateway-only execution, Restricted GUI. Execution Gateway chưa được xác minh; Git worktree không thay OS sandbox.

Least privilege, allowlist, audit, redaction, timeout, resource caps, pause/stop/revoke. Không tự nâng quyền, tắt Defender/Firewall/antivirus, bật billing hoặc né quota. Web, CLI/subscription và API có auth/quota/terms riêng.

## 7. Handoff và evidence

Mỗi task ghi Project/Task ID, goal, scope, acceptance, dependencies, repo/branch/base SHA, allowed paths, context refs, owner/agent, policy, stop conditions, outputs và evidence.

Trạng thái dispatch/accept/run/complete phải tách biệt. PASS chỉ khi có test evidence; preview không chứng minh build/runtime. Một writer mỗi branch/workspace.

**Tài liệu chuẩn:** [Factory State](factory-state.md) · [AI Context](../../AI_CONTEXT.md) · [Factory Architecture](../architecture/factory-architecture.md) · [AI Workflow](ai-coordination/AI_WORKFLOW.md).
