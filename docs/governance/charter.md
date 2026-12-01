# Điều lệ AI Software Factory

**Định hướng:** 2026-12-01 · **Commander:** Product Owner.

## 1. Sứ mệnh

AI Software Factory là workbench phát triển phần mềm đa AI **do con người chỉ huy**; phối hợp nghiên cứu, thiết kế, xây dựng, kiểm thử và cải tiến nhiều sản phẩm.

**Ưu tiên tối thượng: học hỏi.** Factory tạo:
- **Learning Output:** kiến thức, lý do lựa chọn, trade-off, cách kiểm chứng và bài học.
- **Product Output:** software, feature, prototype, code, test, docs và artifact.

Thử nghiệm không tạo sản phẩm vẫn có giá trị nếu kiểm chứng giả thuyết và tạo tri thức tái sử dụng. Factory không phải công ty AI tự trị.

## 2. Phạm vi

Factory hỗ trợ toàn SDLC theo nhu cầu: discovery/research/BA; UX/UI/architecture/ADR; data/schema/migration/integration; frontend/backend/API/desktop/mobile; unit/integration/API/E2E/non-functional test; build/CI/CD/DevOps/security/maintenance; documentation/knowledge/review.

Engineering Learning Output phải nêu lý do, phương án, trade-off và cách xác minh, không chỉ giao code.

## 3. Nguyên tắc vận hành

1. **Human-led:** PO quyết định mục tiêu, scope, budget, quyền, thay đổi trọng yếu, merge/release/deploy.
2. **Learning-first:** học hỏi là thước đo tối thượng; Product Output quan trọng nhưng không phải thước đo duy nhất.
3. **Adopt → Adapt → Build → Own:** dùng giải pháp sẵn có; tích hợp mỏng; chỉ tự xây phần thiếu; làm chủ data/state/policy/interface.
4. **Free-first, quota-resilient:** tuân quota, fair-use, rate limit và terms; không né giới hạn.
5. **Cloud-first, local-light:** ưu tiên remote inference; không chạy model local mặc định.
6. **Task Continuity:** tiếp tục từ state/evidence sau gián đoạn.
7. **Controlled parallelism:** task độc lập dùng workspace/worktree riêng; một writer/branch.
8. **Evidence-based:** kiểm chứng bằng diff, commit, test, log, artifact.
9. **Lean & practical:** giảm thành phần trùng lặp, ưu tiên dễ cài/bảo trì/vận hành.
10. **Human approval:** AI không tự đổi scope, mở quyền, merge, release hoặc deploy.

Phân biệt Chat AI Web, coding CLI/subscription và Provider API; auth, quota, terms và billing riêng. Không xoay tài khoản để né giới hạn.

## 4. Năm tầng và vai trò

| Tầng/lớp | Trách nhiệm |
|---|---|
| **PO / Commander** | Khởi tạo, chủ trì, duyệt brief/decision, quyền, chi phí, setup, acceptance, merge/release/deploy |
| **1 — Idea & SRC** | Chatbot tạo đúng 2 prompt; PO chọn SRC; NotebookLM nghiên cứu |
| **2 — AI Advisory Council** | AI Conversation; PO chủ trì, đánh giá, phân xử dissent và duyệt |
| **3 — Builder** | AI Studio Build/công cụ phù hợp tạo scaffold/prototype khi cần; PO review |
| **4 — Platform Enablement** | Chuẩn bị host/tool/runtime/security cho Tầng 5; không xử lý backlog sản phẩm |
| **5 — AI Organization & SDLC** | Paperclip quản trị organization/Agent; LangGraph điều phối SDLC; Workforce thực thi; QA gates kiểm soát; Delivery bàn giao |

Lớp/capability:
- **Paperclip:** AI Organization Control Plane — org, Agent profile, reporting, task/delegation, budget/approval/audit.
- **LangGraph:** workflow/state, Agent/node invocation, dependency, parallelism, checkpoint, gate, rework, human interrupt.
- **Agent Runtime:** môi trường thực thi; **Provider/Model:** nguồn suy luận; **Tool:** năng lực bên ngoài. Các lớp tách biệt.
- **Integration Bridge:** kết nối Paperclip–LangGraph, cần thiết kế/PoC; không giả định adapter native.
- **Agent Workforce:** Product/BA, Architecture, Development, QA, Security, DevOps/SRE, Documentation/Delivery; role không đồng nghĩa instance.
- **AI Provider Gateway/Router:** routing/fallback/usage/cost khi access mode hỗ trợ; khác Execution Gateway theo MEM-007.
- **QA + Quality Gates:** review, test, security/privacy/license, evidence, rework.
- **Product Delivery:** acceptance, release readiness, package, runbook, rollback, handover.
- **NotebookLM:** Knowledge & Memory Service, không phê duyệt.
- **GitHub:** System of Record cho brief/decision đã duyệt, source, branch, commit, PR và evidence.

Ba năng lực xuyên suốt: **Human-in-the-loop**, **Governance & Observability**, **Quota & Resource Management**. Provider/model/role/Agent/runtime/tool/workflow/control plane không đồng nhất.

## 5. Luồng làm việc

1. PO mở AI Conversation, tự đăng nhập/bind Web tabs và chọn participants/modes/context.
2. Manager chuyển yêu cầu tới đúng tab; chuyển ý kiến cần phản biện giữa các tab và ghi nguồn.
3. Synthesizer tổng hợp căn cứ, phương án, trade-off, risk và dissent.
4. PO duyệt Product Brief/acceptance; Builder/Execution Agents chỉ dùng khi phù hợp và được cấp quyền.
5. Reviewer/QA kiểm diff, commit, test và evidence.
6. PO duyệt PR; quyết định merge/release/deploy.

AI Debate là mode trong AI Conversation. Participant active phụ thuộc tab bound/available, không giới hạn cứng 3/5. Không gọi API hoặc phát sinh chi phí mặc định.

## 6. Task Continuity và security

Task state phải đối chiếu được với Issue, repo, branch/worktree, commit SHA, filesystem/process, attempt, diff, test evidence, artifact và next action.

Trước takeover: reconcile state với thực tế; không cấp writer mới khi worker cũ còn khả năng ghi; dùng lease/lock/fencing khi cần; retry idempotent; đối soát side effect chưa rõ. Không hứa exactly-once cho thao tác tùy ý.

Mọi local action tuân MEM-007: Workspace Isolation, Gateway-only Execution, Restricted GUI. Gateway chưa triển khai; đây là policy, không phải bằng chứng execution đã được bảo vệ.

## 7. Repository và công bố thông tin

- Root + `docs/`: policy, kiến trúc, workflow, mẫu và memory Factory.
- `projects/<id>/`: source, yêu cầu, architecture, ADR, build/test, báo cáo và state riêng.
- Repository Factory Public: chỉ commit nội dung được phép công khai.
- Không commit credential, personal data, backup thật, private transcript hoặc nội dung chưa duyệt.
- Mọi thay đổi `main` qua PR và PO approval.

## 8. Trạng thái kiến trúc

Năm tầng được chốt theo MEM-015; ranh giới Tầng 4/5 và Paperclip + LangGraph được làm rõ ở MEM-016/017:
- Tầng 4 chỉ chuẩn bị nền tảng, không phát triển sản phẩm.
- Khung Tầng 5 đủ chuyển sang thiết kế chi tiết; không cần tìm control plane khác chỉ để lấp chỗ trống.
- Agent instance, Runtime, Provider/Model, quota, Gateway/Router implementation, Bridge, task mapping và SDLC workflow vẫn cần thiết kế/PoC.
- Execution Gateway chưa triển khai; không mở quyền L1–L3 trên máy thật trước khi có Gateway/sandbox được kiểm chứng.
- Không tự chọn SDLC, tạo API key, mở billing, cấp quyền, auto-merge/release/deploy.

Tài liệu trạng thái chuẩn: [Factory State](../operations/factory-state.md). Kiến trúc: [Factory Architecture](../architecture/factory-architecture.md), [Tier 5 Design](../architecture/tiers/tier-5/architecture.md).