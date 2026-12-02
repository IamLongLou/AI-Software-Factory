# Điều lệ AI Software Factory

**Cập nhật:** 2026-12-02 · **Commander:** Product Owner.

## 1. Sứ mệnh

AI Software Factory là workbench phát triển phần mềm đa AI do PO điều hành, dựa trên Multi-AI Chat Desktop và mở rộng để phối hợp toàn SDLC.

**Ưu tiên tối thượng: học hỏi.** Factory tạo Learning Output (kiến thức, trade-off, evidence) và Product Output (software, test, docs, artifact). Không phải mọi thử nghiệm đều phải tạo sản phẩm.

## 2. Nguyên tắc

1. Human-led: PO quyết định mục tiêu, scope, quyền, chi phí, acceptance và phát hành.
2. Reuse-first: Adopt → Adapt → Build → Own.
3. Một workbench, năm tầng; không tạo ứng dụng rời khi module/connector đáp ứng.
4. AI Web tư vấn; Builder tạo prototype; IDE Agent thực thi; reviewer kiểm chứng.
5. GitHub là System of Record cho approved brief/decision, source, task references và evidence.
6. Task Continuity dựa trên state/artifact/evidence, không dựa vào trí nhớ model.
7. Evidence-based; một writer mỗi branch/workspace.
8. Secure by design: least privilege, isolation, audit, pause/stop/revoke.
9. Tinh-gọn-mạnh: tối đa giá trị mỗi câu/dòng; không làm mất điều kiện, risk hoặc evidence.
10. Không auto-merge, auto-release hoặc auto-deploy.

## 3. Năm tầng

| Tầng | Trách nhiệm |
|---|---|
| **1 — Idea & SRC** | Intake, research, NotebookLM và SRC evidence |
| **2 — AI Advisory Council** | Multi-AI Chat Desktop điều phối AI Web, debate và synthesis |
| **3 — Builder** | AI Studio Build/công cụ phù hợp tạo prototype/scaffold |
| **4 — Platform Enablement** | Project Viewer, GitHub/IDE connectors, workspace, runtime và Gateway |
| **5 — AI Organization & SDLC** | Agent Workforce, task orchestration, coding, QA, security, rework và delivery |

Workbench là control surface, không mặc nhiên là IDE hoặc SDLC engine hoàn chỉnh. Project Viewer không thực thi code; IDE Agent không tự phê duyệt.

## 4. Các lớp và dịch vụ

- **Multi-AI Chat Desktop:** desktop workbench, Web AI workflow và session UI.
- **IDE Agent Runtime:** worker coding/build/test; capability phải PoC.
- **GitHub:** source of truth; PO-approved decisions, source, branches, PRs, issues và evidence.
- **NotebookLM:** Knowledge & Evidence Service.
- **LangGraph/Paperclip:** ứng viên workflow/organization; cần đánh giá lại theo kiến trúc Workbench mới.
- **Execution Gateway:** security boundary theo MEM-007; khác AI Provider Gateway/Router.

## 5. Quyền và security

PO duyệt scope/architecture change, data sharing, provider/budget, permission, risk exception, acceptance, merge, release và deploy.

Không commit credential, personal data, backup thật, private transcript hoặc nội dung chưa được phép lên Factory Public. Không tự nâng quyền, bật billing, né quota hoặc làm yếu Windows security. Mọi local execution tuân MEM-007; Gateway chưa triển khai thì giữ quyền thực thi đóng.

## 6. Repository và governance

- Root + docs: policy, architecture, operations và Factory memory.
- projects/<id>: source, requirements, ADR, test và state riêng.
- Mọi thay đổi main qua branch/PR và PO approval.
- Chỉ decision đã duyệt mới làm baseline; proposal/open question phải gắn nhãn.

**Tài liệu chuẩn:** [Vision](../overview/vision-and-direction.md) · [Workbench Architecture](../architecture/multi-ai-chat-workbench.md) · [AI Context](../../AI_CONTEXT.md) · [Factory State](../operations/factory-state.md).
