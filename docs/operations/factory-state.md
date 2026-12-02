# Trạng thái AI Software Factory

**Cập nhật:** 2026-12-02 · **Repository:** Public.  
Chỉ nội dung đã merge vào main là baseline; branch/PR là thay đổi chờ PO review.

## 1. Baseline kiến trúc

**Multi-AI Chat Desktop được PO chọn làm desktop workbench trung tâm cho cả năm tầng.** Mục tiêu là reuse core hiện có và mở rộng GitHub, Project Viewer, IDE Agent Connector và SDLC orchestration.

| Tầng | Baseline định hướng | Trạng thái |
|---|---|---|
| 1 — Idea & SRC | Workbench intake + NotebookLM/SRC research | Quy trình hai prompt manual-first |
| 2 — AI Advisory Council | Multi-AI Chat Desktop, Web AI adapters, debate/synthesis | Core có sẵn; Factory provider mapping cần PoC |
| 3 — Builder | Google AI Studio Build/công cụ phù hợp | Candidate ưu tiên PoC; handoff tự động chưa xác minh |
| 4 — Platform Enablement | Project Viewer, GitHub/IDE connector, workspace, Gateway | Target design; chưa triển khai đầy đủ |
| 5 — AI Organization & SDLC | Agent Workforce, orchestration, coding, QA/rework/delivery | Target design; workflow/runtime chưa chốt |

## 2. Thành phần và trạng thái

| Thành phần | Trạng thái |
|---|---|
| Multi-AI Chat Desktop | Nền tảng được chọn; audit fork/commit và license/notices trước khi mở rộng |
| Web AI workflow/adapters | Có trong upstream; provider mapping Factory chưa xác minh |
| NotebookLM | Knowledge & SRC service; handoff hiện manual-first |
| Google AI Studio Build | Builder candidate; free-tier/quota/export/handoff cần kiểm chứng |
| Project Viewer | Chưa triển khai |
| GitHub Connector | Chưa PoC end-to-end |
| IDE/Agent Connector | Chưa PoC; ACP/Junie/IDE-native capability cần xác minh |
| SDLC Orchestration | Chưa chốt engine/implementation |
| Paperclip + LangGraph | Đã chọn trong MEM-016/017; cần đánh giá lại theo Workbench direction |
| Execution Gateway | MEM-007 bắt buộc; implementation chưa xác minh |

## 3. Vòng lặp mục tiêu

Idea/SRC → AI Council → PO approval → Builder (optional) → GitHub → Viewer/IDE Agent → build/test → PR → AI/QA review → IDE rework → review → PO acceptance.

GitHub là System of Record cho approved brief/decision, source, branch, commit, PR và evidence. Workbench giữ session/orchestration state và artifact references.

## 4. Quyền và ranh giới

- PO quyết định scope, architecture, permission, budget, data sharing, acceptance, merge/release/deploy.
- AI Web tư vấn; IDE Agent thực thi trong workspace được cấp; reviewer độc lập xác minh.
- Project Viewer không phải IDE.
- Tầng 4 chuẩn bị platform; Tầng 5 thực thi SDLC.
- Không auto-merge/release/deploy, tự bật billing, né quota hoặc mở quyền local execution.

## 5. Việc tiếp theo

1. Audit Factory fork: branch, base commit, source modules, license/notices và workflow reuse.
2. PoC GitHub read-only + Project Viewer.
3. PoC một IDE Agent connector với synthetic workspace.
4. Chuẩn hóa Task/Context/Artifact/Evidence contracts.
5. Chọn SDLC orchestration sau capability gap analysis; đánh giá lại Paperclip/LangGraph.
6. Kiểm chứng Gateway, isolation, audit, recovery và stop/revoke.
7. Trình PO duyệt pilot trước khi cấp quyền thực thi.

**Trạng thái này mô tả định hướng và mức xác minh; không xác nhận connector, Gateway hoặc SDLC đã hoạt động.**
**Tài liệu chuẩn:** [Workbench](../architecture/multi-ai-chat-workbench.md) · [Factory Architecture](../architecture/factory-architecture.md) · [Operating Model](operating-model.md).
