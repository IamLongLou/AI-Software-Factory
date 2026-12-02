# AI Coordination — Factory

Thư mục này chứa workflow, handoff, template và memory dùng chung. Source/task state riêng nằm trong projects.

## Mô hình hiện hành

**Multi-AI Chat Desktop** là workbench trung tâm cho năm tầng. AI Web tư vấn; Builder tạo prototype; IDE Agents thực thi; GitHub lưu source/evidence; PO duyệt.

- **Tầng 1:** Idea/Research intake, NotebookLM và SRC.
- **Tầng 2:** Multi-AI Council, role, debate, review và synthesis.
- **Tầng 3:** Builder handoff và artifact review.
- **Tầng 4:** Project Viewer, GitHub/IDE connectors, workspace và Gateway.
- **Tầng 5:** Agent Workforce, SDLC orchestration, QA, rework và delivery.

Connector/Viewer/IDE execution/SDLC automation chưa được nghiệm thu. Manual handoff vẫn là fallback.

## Hai prompt hiện hành

PO Problem → tạo P1 + P2 → chạy P1/NotebookLM → kiểm tra SRC Evidence Pack → P2 ở Conversation Topic + Evidence Pack ở Message to agents (Round 3) → 4 rounds + Final Summary → PO decision.

- P1 tạo Source Register, Claim–Evidence Map, Conflicts & Gaps và Handoff Notes.
- P2 hướng dẫn Council Debate & Evidence Review.
- Participants hiện tại: ChatGPT, DeepSeek, Grok, Qwen; Gemini Web là Summarizer-only.
- Chi tiết: [Two-prompt Spec](../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md) · [Runbook](QUY_TRINH_BAN_THAM_MUU.md).

## Memory

| File | Vai trò |
|---|---|
| [APPROVED_DECISIONS.md](memory/APPROVED_DECISIONS.md) | Quyết định PO đã duyệt |
| [SESSION_STATE.md](memory/SESSION_STATE.md) | Snapshot khôi phục phiên |
| [BRIDGE_CONTRACT.md](memory/BRIDGE_CONTRACT.md) | Làm sạch trước khi công bố |
| [CHANGELOG.md](CHANGELOG.md) | Lịch sử thay đổi |
| [handoff/](handoff/README.md) | Brief, artifact và handoff templates |

## Bắt đầu

1. Đọc [AI Context](../../../AI_CONTEXT.md), [AI Rulebook](../../governance/AI_RULEBOOK.md), [README](../../../README.md) và [Factory State](../factory-state.md).
2. Tra [File Map](../../reference/file-map.md); đọc workflow/decision liên quan.
3. Xác định Project ID, repo, branch, base SHA, scope và acceptance.
4. Đọc project README, AI_CONTEXT và PROJECT_STATE trước khi sửa source.

## Quyền và an toàn

PO duyệt scope, data sharing, permission, budget, acceptance, merge/release/deploy. Không commit secret/private transcript lên repo Public. Mọi local execution tuân MEM-007; không auto-merge, tự bật billing, né quota hoặc làm yếu Windows Security.
