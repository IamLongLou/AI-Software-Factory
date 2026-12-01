# Trạng thái AI Software Factory

**Cập nhật:** 2026-12-01 · **Phạm vi:** toàn Factory · **Repository:** Public  
Chỉ nội dung đã merge vào `main` mới là trạng thái chuẩn; branch/PR là thay đổi đang chờ duyệt.

## 1. Mô hình năm tầng

| Tầng | Chức năng | Baseline / trạng thái |
|---|---|---|
| 1 | Idea & SRC Research | Chatbot tạo đúng 2 prompt; NotebookLM tìm SRC; PO chọn nguồn. |
| 2 | AI Advisory Council | AI Conversation Web-tab first; PO chủ trì và quyết định. Extension/connector cần PoC. |
| 3 | Builder (tùy chọn) | Google AI Studio Build tạo scaffold/prototype khi hữu ích; phải review artifact. |
| 4 | Factory Platform Enablement | Chuẩn bị host, công cụ và security cho Tầng 5; **không phát triển sản phẩm**. Cài đặt/Gateway/quyền chưa xác minh đầy đủ. |
| 5 | AI Agent Organization & SDLC | Paperclip + LangGraph + Agent Workforce + Runtime/AI Access + QA + Product Delivery. Kiến trúc đã hình thành; chi tiết cần thiết kế/PoC. |

**Luồng sản phẩm:** Tầng 1 → Tầng 2/PO approval → GitHub → Tầng 3 nếu cần → Product Intake Tầng 5.  
**Luồng nền tảng:** Tầng 4 → Operational Readiness Handover → Tầng 5.

## 2. Tầng 5: baseline và trạng thái

| Thành phần | Trách nhiệm | Trạng thái |
|---|---|---|
| Paperclip | Tổ chức, Agent profile, reporting, project/task, delegation, budget, approval, audit | Đã chọn về kiến trúc; chưa cài/PoC |
| LangGraph | Workflow/state, Agent invocation, dependency, branch/parallelism, checkpoint/resume, gates, rework, human-in-the-loop | Đã chọn; SDLC workflow chưa chốt |
| Agent Workforce | Product/BA, Architecture, Development, QA, Security, DevOps/SRE, Documentation/Delivery | Mô hình role đã xác định; instance cần khảo sát |
| Runtime & AI Access | CLI/SDK/adapter/tool, Provider/Model, routing và usage/quota/cost khi hỗ trợ | Hướng đã xác định; lựa chọn cụ thể chưa chốt |
| QA + Quality Gates | Review, test, security/privacy/license, evidence, defect/rework, DoR/DoD | Năng lực đã xác định; gate cụ thể chờ SDLC design |
| Product Delivery | Acceptance, release readiness, package, docs/runbook, rollback, handover | Năng lực đã xác định; workflow chưa chốt |
| Integration Bridge | Kết nối Paperclip–LangGraph–GitHub, mapping ID/status/event/evidence | Cần thiết kế/PoC; chưa triển khai |

Ba năng lực xuyên suốt: **Human-in-the-loop** (PO duyệt/pause/stop), **Governance & Observability** (policy, permission, audit, logs, redaction, recovery) và **Quota & Resource Management** (budget, concurrency, rate limit, fallback, hard-stop).

## 3. Quyết định và ranh giới

- PO giữ quyền cuối về mục tiêu, scope, kiến trúc trọng yếu, quyền, chi phí, acceptance, merge/release/deploy.
- Tầng 4 chỉ chuẩn bị và kiểm chứng nền tảng; Tầng 5 mới thực thi SDLC/sản phẩm.
- Paperclip quản trị tổ chức; LangGraph điều phối workflow. Không tìm control plane khác chỉ để lấp chỗ trống.
- Adopt → Adapt → Build → Own; ưu tiên cloud inference, local-light và giải pháp có sẵn.
- Free-first không có nghĩa quota vô hạn. Không xoay account, bypass rate limit hoặc tự bật billing.
- Không auto-merge/release/deploy; mỗi workspace/branch chỉ có một writer.
- Không chạy lệnh phá hủy, nâng quyền, sửa ngoài workspace hoặc tắt Defender/Firewall/antivirus.

**NotebookLM** là Knowledge & Memory Service, không phải tầng hay source of truth. **GitHub** là System of Record cho brief/decision đã duyệt, source, branch, commit, PR, issue và evidence.

### Hai loại Gateway

- **Execution Gateway (MEM-007):** cô lập workspace và kiểm soát filesystem/CLI/Git/package/GUI.
- **AI Provider Access Gateway/Router:** routing Provider/Model, usage/quota/cost theo dữ liệu provider thực sự cung cấp.

Hai chức năng không thay thế nhau. Execution Gateway chưa triển khai; không mở quyền local execution L1–L3 trên máy thật trước khi có Gateway hoặc sandbox được kiểm chứng. Không giả định API Router hợp nhất được quota Web/CLI/API.

## 4. Project hiện tại

[Telegram Auto Backup – Desktop Edition](../../projects/telegram-auto-backup/README.md) là project/case study đầu tiên. Technical Spike vẫn chờ Product Owner phê duyệt riêng; trạng thái chi tiết ở [PROJECT_STATE.md](../../projects/telegram-auto-backup/PROJECT_STATE.md).

## 5. Việc tiếp theo

1. Thiết kế role/capability/lifecycle và independent reviewer cho Agent Workforce.
2. PoC Runtime, Provider/Model, access mode, quota, data policy và recovery.
3. PoC Integration Bridge, mapping Paperclip–LangGraph–GitHub, idempotency và audit.
4. Thiết kế QA gates, Product Delivery và SDLC workflow; trình PO duyệt.
5. Chỉ chạy pilot sau khi Operational Readiness và security gates đạt.

**Trạng thái này không chứng minh công cụ/Gateway/Bridge đã cài đặt hoặc tích hợp.** Chi tiết kiến trúc xem [Factory Architecture](../architecture/factory-architecture.md), [Operating Model](operating-model.md) và [Tooling Landscape](../research/tooling-landscape.md).