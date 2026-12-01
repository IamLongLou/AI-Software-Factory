# Mô hình vận hành AI Software Factory — năm tầng

**Cập nhật:** 2026-12-01 · **Chủ trì:** Product Owner  
Factory vận hành theo hai luồng hội tụ tại Tầng 5: **Product Intake** và **Operational Readiness**.

## 1. Quyền của Product Owner

PO quyết định mục tiêu, scope, ưu tiên, kiến trúc trọng yếu, quyền, ngân sách, ngoại lệ rủi ro, acceptance, merge, release và deploy. AI chỉ nghiên cứu/đề xuất/thực thi trong phạm vi được giao.

## 2. Năm tầng vận hành

| Tầng | Việc chính | Đầu ra / cổng |
|---|---|---|
| **1 — Idea & SRC Research** | Chatbot tạo đồng thời P1 NBLM SRC Evidence Discovery + P2 AI Council Debate & Evidence Review. PO chạy P1 trước và kiểm tra SRC Evidence Pack. | Hai prompt + SRC Evidence Pack đã kiểm tra. |
| **2 — AI Advisory Council** | Conversation Topic nhận P2; Message to agents nhận SRC Evidence Pack, delivery Round 3. 4 rounds + Final Summary Round; ChatGPT, DeepSeek, Grok, Qwen debate; Gemini Web tổng hợp cuối. | Advisory Report với evidence/dissent; PO duyệt brief/decision. |
| **3 — Builder (tùy chọn)** | Tạo scaffold/prototype/initial source khi phù hợp; review source, dependency, license, secret và build/test. | Builder Artifact đã review hoặc bỏ qua. |
| **4 — Platform Enablement** | Kiểm kê, cài/configure, bảo mật và kiểm chứng host, IDE, runtime, Paperclip, LangGraph, Bridge, Provider/Model, GitHub integration và Gateway. | Factory Operational Readiness Package; **không làm sản phẩm**. |
| **5 — AI Organization & SDLC** | Paperclip quản trị organization/Agent/task; LangGraph điều phối workflow; Workforce thực thi qua Runtime/AI Access; QA gates kiểm soát; Product Delivery nghiệm thu/phát hành/bàn giao. | Sản phẩm và evidence theo SDLC được PO duyệt. |

Chi tiết Tầng 1–2: [Workflow](../architecture/tiers/tier-1-2-research-council-workflow.md), [Runbook](ai-coordination/QUY_TRINH_BAN_THAM_MUU.md), [Hướng dẫn PO](ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md). Không coi thiết kế/PoC là triển khai đã hoàn tất.

## 3. Hai luồng bàn giao

- **Product Intake → Tầng 5:** approved brief, scope, decision, acceptance criteria, SRC references, GitHub project/repo và Builder Artifact nếu có.
- **Operational Readiness → Tầng 5:** host/environment inventory, component/version manifest, cấu hình không chứa secret, runtime/provider status, security posture, test evidence, runbook, rollback/recovery và giới hạn.

Không đồng nhất Product Handover với Operational Readiness. Tầng 4 chỉ chuẩn bị nền tảng, không nhận backlog sản phẩm.

## 4. NotebookLM, GitHub và artifact

**NotebookLM/Gemini Notebook** thực hiện SRC Evidence Discovery và tạo Evidence Pack; không viết kết luận thay hội đồng, không phê duyệt, không tự sửa GitHub hoặc đồng bộ trực tiếp với AI Conversation. PO chuyển pack thủ công vào Message to agents. **Gemini Web Summarizer** là vai trò riêng, chỉ tổng hợp cuối phiên.

**GitHub** là System of Record cho approved brief/decision, source, branch, commit, PR, Issues/Projects, Actions và evidence.

| Artifact | Nội dung | Nơi quản lý |
|---|---|---|
| Raw SRC | Nguồn gốc đã chọn | Kho nguồn phù hợp / NotebookLM |
| Research Notes | Ghi chú có trích dẫn và câu hỏi mở | NotebookLM / Knowledge Pack |
| Raw Transcript | Nội dung thảo luận AI | Kho private phù hợp |
| Advisory Report | Phân tích, phương án, dissent, rủi ro | PO review |
| Approved Brief/Decision | Nội dung PO phê duyệt | GitHub sau khi làm sạch |
| Builder Artifact | Scaffold/prototype/source ban đầu | GitHub branch/commit sau review |
| Operational Readiness Package | Kết quả chuẩn bị nền tảng | Tầng 4 → Tầng 5 |

Không commit transcript, secret, dữ liệu cá nhân hoặc nội dung chưa được phép lên repository Public.

## 5. Kiểm soát thực thi

Mọi thao tác local phải tuân MEM-007: Workspace Isolation, Gateway-only Execution, Restricted GUI; least privilege, allowlist, approval, audit, pause/stop/revoke. Execution Gateway chưa triển khai; Paperclip approval/LangGraph interrupt hoặc Git worktree không thay thế OS-level isolation.

- Không chạy Administrator mặc định, tự nâng quyền, tắt Defender/Firewall/antivirus hoặc sửa ngoài workspace.
- Không tự tạo credential/API key, bật billing, thực hiện giao dịch/tác động bên ngoài hoặc dùng dữ liệu thật khi chưa duyệt.
- Hết quota/rate limit thì dừng hoặc dùng provider đã allowlist; không xoay account/bypass.
- Không auto-merge, auto-release, auto-deploy; PO giữ cổng duyệt cuối.

## 6. Nguyên tắc SDLC

Adopt → Adapt → Build → Own; ưu tiên công cụ có sẵn, adapter mỏng và dữ liệu/task state có thể thay thế. Mọi task phải có scope, acceptance criteria, owner, dependency, workspace/branch, quyền, test plan và điều kiện dừng.

Task độc lập có thể chạy song song trên worktree riêng; mỗi branch/workspace chỉ có một writer. Worker takeover phải kiểm tra branch/commit, process, filesystem, side effect và evidence trước khi tiếp tục/retry.

## 7. Tài liệu chuẩn

- [Factory State](factory-state.md) — trạng thái thực tế và việc tiếp theo.
- [AI Context](../../AI_CONTEXT.md) — quy tắc bắt buộc.
- [Factory Architecture](../architecture/factory-architecture.md) — kiến trúc tổng thể.
- [File Map](../reference/file-map.md) — nguồn chuẩn của từng file.
- [AI Workflow](ai-coordination/AI_WORKFLOW.md) — phối hợp, Git, QA, security và handoff.