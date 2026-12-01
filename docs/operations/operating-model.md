# Mô hình vận hành AI Software Factory — năm tầng

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Quy trình Tầng 1–3 đã được làm rõ; Tầng 4 là giai đoạn chuẩn bị nền tảng cho Tầng 5; Khung kiến trúc Tầng 5 đã hình thành đủ để chuyển sang thiết kế chi tiết; Paperclip + LangGraph đã chọn làm hai nền tảng lõi nhưng chưa triển khai. Gateway và tích hợp chưa mặc nhiên tồn tại.

## 1. Vai trò của Product Owner

Product Owner khởi tạo ý tưởng, chủ trì Ban tham mưu, duyệt brief/decision, kiểm tra Builder Artifact, trực tiếp phê duyệt thao tác chuẩn bị môi trường ở Tầng 4 và quyết định mục tiêu, scope, quyền, ngân sách, kiến trúc quan trọng, merge/release/deploy ở Tầng 5. AI không được tự cấp quyền hoặc vượt approval gate.

## 2. Luồng vận hành chuẩn

### Tầng 1 — Khởi tạo ý tưởng và nghiên cứu SRC

1. PO đưa vấn đề, mục tiêu và context cần thiết cho chatbot.
2. Chatbot tạo đồng thời **đúng hai prompt** từ cùng Research Contract: Prompt 1 cho NBLM tìm SRC; Prompt 2 cho AI Conversation tiếp tục Hội đồng sau Giai đoạn 1.
3. Prompt 1 được chạy trước. PO kiểm tra nguồn/metadata/URL và chọn SRC.
4. PO mở AI Conversation bằng vấn đề + context + SRC; Hội đồng thực hiện Giai đoạn 1. Prompt 2 chưa được gửi.
5. Chỉ sau khi Giai đoạn 1 kết thúc, PO gửi Prompt 2 để Hội đồng tiếp tục từ history thật, không reset.

Hai prompt phải ngắn, giàu thông tin và không có phần phụ. Prompt 1 theo ngưỡng nội bộ 3.200 ký tự (mục tiêu 2.500–2.700); Prompt 2 không có trần kỹ thuật nhưng vẫn phải bỏ văn thừa. Xem [đặc tả sinh hai prompt](../research/prompts/TWO_PROMPT_GENERATION_SPEC.md) và [runbook](ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).

### Tầng 2 — Ban tham mưu AI

1. Giai đoạn 1: các AI đọc vấn đề và SRC, nêu lập trường, kiểm tra nguồn và phản biện chéo.
2. Sau khi Giai đoạn 1 hoàn tất, PO gửi Prompt 2 đã được tạo từ đầu; không tạo prompt mới hoặc khởi động lại.
3. ChatGPT phân tích sâu nhất; Gemini phản biện độc lập; DeepSeek tham gia debate và tổng hợp cuối. PO giữ quyền quyết định.
4. Lưu transcript, nguồn, bất đồng và Summary; phân biệt đề xuất AI với quyết định đã duyệt.
5. Chỉ đưa approved brief/decision đã làm sạch và được phép công bố lên GitHub Public.

### Tầng 3 — Builder (tùy chọn)
1. Dùng Google AI Studio Build khi cần tạo scaffold/prototype/initial source.
2. Product Owner kiểm tra source, dependency, license, secret, kiến trúc và khả năng build/test.
3. Đưa Builder Artifact đã review lên GitHub bằng branch/commit; không ghi thẳng vào main.
4. Có thể bỏ qua Builder nếu dự án không cần.

### Tầng 4 — Local AI Engineering / Factory Platform Enablement
1. Kiểm kê OS/host, IDE, JDK/SDK, Git, container/VM, build tools, workspace và dependency.
2. Lập setup plan, nêu source/version, quyền cần dùng, side effect, rollback và approval.
3. Cài/configure Paperclip, LangGraph, Integration Bridge (theo thiết kế được duyệt), Agent Runtime, Provider/Model access và tool adapters phục vụ Tầng 5.
4. Đánh giá/cài đặt AI Provider Access Gateway/Router nếu được duyệt; không nhầm với Execution Gateway thuộc MEM-007.
5. Kết nối GitHub, workspace, storage/state, log/audit, backup/recovery và security controls.
6. Thiết lập/test Workspace Isolation, Execution Gateway-only, Restricted GUI, least privilege, allowlist, approval, pause/stop/revoke.
7. Chạy smoke/integration/readiness tests bằng synthetic/public data; xác minh runtime, provider, quota signal và recovery ở mức có thể quan sát.
8. Ghi inventory, configuration không chứa secret, evidence, runbook, recovery/rollback và giới hạn.
9. Bàn giao **Factory Operational Readiness Package**. Không phát triển tính năng, sửa bug hoặc hoàn thiện source code của sản phẩm.

### Tầng 5 — AI Agent Organization & SDLC Execution
1. Nhận hai đầu vào: **Product Intake** (approved brief, scope, decisions, acceptance criteria, GitHub project/repo, Builder Artifact nếu có) và **Operational Readiness** từ Tầng 4.
2. Kiểm tra DoR/readiness; thiếu scope, quyền, evidence hoặc security prerequisite thì dừng và yêu cầu bổ sung.
3. Paperclip quản lý Company, CEO/Manager, phòng ban, Agent Workforce, reporting, project/task, delegation, budget, approval và audit.
4. Hình thành Project Squad từ Agent Workforce theo nhu cầu; Agent được gắn role/skill, Runtime, Provider/Model, Tools và permission profile đã duyệt.
5. Paperclip yêu cầu LangGraph chạy workflow version được Product Owner duyệt qua Integration Bridge.
6. LangGraph điều phối phase/node, dependency, parallel tasks, checkpoint/resume, quality gates, rework loops và human approval.
7. Runtime thực thi; AI Provider Access Gateway/Router (nếu được triển khai) áp dụng provider/model routing, fallback và quota/cost policy ở các access mode có hỗ trợ. Execution Gateway/Sandbox bảo vệ filesystem/CLI/GUI.
8. QA/Quality Assurance kiểm tra yêu cầu, thiết kế, code, test, security, privacy, license và evidence xuyên suốt; kết quả fail tạo finding/rework/escalation theo giới hạn.
9. Product Delivery tổng hợp integrated candidate, acceptance evidence, package, release notes, runbook, rollback và handover.
10. Product Owner/người có thẩm quyền duyệt nghiệm thu, scope/architecture exception, quyền/budget, merge, release, deploy và bàn giao production.

**Ba năng lực xuyên suốt:** Human-in-the-loop; Governance & Observability; Quota & Resource Management. Chúng áp dụng xuyên Paperclip, LangGraph, Workforce, Runtime/AI Access, QA và Product Delivery; không nhất thiết là ba service riêng.

## 3. Phân biệt hai loại bàn giao

| Bàn giao | Mục đích | Nội dung | Đích |
|---|---|---|---|
| **Operational Readiness Handover** | Chứng minh nền tảng có thể vận hành Tầng 5 | Inventory, versions, components, runtime/provider readiness, integration checks, security posture, runbook, limits | Tầng 4 → Tầng 5 |
| **Product Intake** | Cung cấp yêu cầu và đầu vào để Factory phát triển sản phẩm | Approved brief, scope, decisions, acceptance criteria, SRC refs, GitHub project/repo, Builder Artifact nếu có | Tầng 1–3/GitHub → Tầng 5 |

Không dùng Product Handover Package để mô tả bàn giao Tầng 4. Tầng 4 không làm hoàn thiện sản phẩm.

## 4. NotebookLM và GitHub

**NotebookLM** là Knowledge & Memory Service hỗ trợ xuyên tầng: nhận prompt nghiên cứu và SRC ở Tầng 1, nghiên cứu/tổng hợp nguồn, sau đó đối chiếu transcript/kết luận của Tầng 2 với SRC. NotebookLM không có quyền phê duyệt, không tự sửa GitHub và không tự đồng bộ với AI Conversation. Product Owner chuyển prompt, SRC, transcript và finding giữa NotebookLM với AI Conversation bằng thao tác thủ công.

**GitHub** là System of Record cho approved brief/decisions, source, branch, commit, PR, Issues/Projects, Actions và evidence. Paperclip quản lý trạng thái tổ chức/điều hành; mapping giữa Paperclip task và GitHub Issue phải được thiết kế để giữ một định danh liên kết, tránh hai trạng thái xung đột.

## 5. Quy tắc artifact

| Artifact | Nội dung | Nơi lưu/đích |
|---|---|---|
| Raw SRC | Nguồn gốc được tải/chọn | Kho nguồn phù hợp; NotebookLM dùng bản được chọn |
| Research Notes | Tóm tắt có trích nguồn, câu hỏi còn mở | NotebookLM / Knowledge Pack |
| Raw Transcript | Nội dung cuộc họp AI | Kho hội thoại phù hợp quyền riêng tư |
| Advisory Report | Phân tích, phương án, bất đồng, rủi ro | Product Owner xem xét; NotebookLM đối chiếu khi được phép |
| Approved Decision / Brief | Nội dung đã được Product Owner duyệt | GitHub sau khi làm sạch và cho phép công khai |
| Builder Artifact | Scaffold/prototype/source ban đầu nếu có | GitHub branch/commit sau review |
| Factory Operational Readiness Package | Environment inventory, component manifest, runtime/provider/security status, evidence, runbook | Tầng 4 bàn giao cho Tầng 5 |
| Product Intake | Brief, scope, decisions, acceptance criteria, repo và Builder Artifact | Tầng 5 tiếp nhận |
| Workflow Evidence | Task result, diff, test, review, log đã redaction, checkpoint | GitHub/Paperclip theo nguồn chuẩn và policy |

## 6. Kiểm soát Tầng 4 và thực thi Tầng 5

Tầng 4 chuẩn bị môi trường; mọi thay đổi trên máy vẫn cần approval phù hợp:
- L0 Inspect: đọc/kiểm kê trong phạm vi cho phép.
- L1 Workspace: ghi file cấu hình trong workspace được giao.
- L2 Execute: chạy lệnh qua Gateway/allowlist và approval phù hợp.
- L3 System: thay đổi hệ thống máy, cần approval riêng.

Không tự nâng quyền/UAC/admin, không tắt/gỡ Defender/antivirus/Firewall, không sửa/xóa file ngoài scope, không chạy lệnh phá hủy, không gửi secret/private data đến provider chưa duyệt. Git worktree không phải sandbox OS. Execution Gateway hiện chưa triển khai; chưa mở L1–L3 trên máy thật nếu chưa có Gateway hoặc sandbox được kiểm chứng.

Tầng 5 cũng phải sử dụng cùng Execution Security. Paperclip approval hoặc LangGraph interrupt không thay thế OS-level isolation, Gateway và least privilege.

## 7. Nguyên tắc vận hành Tầng 5

- Paperclip là AI Company Management / Organization Control Plane; LangGraph là SDLC Workflow Orchestration.
- Agent Workforce được tổ chức theo role/skill và Project Squad; không cần tạo Agent cố định cho mọi chức danh.
- Runtime thực thi; Provider/Model cung cấp suy luận; Tools cung cấp năng lực bên ngoài. Chúng không đồng nhất với Agent role.
- AI Provider Access Gateway/Router khác với Execution Gateway theo MEM-007; không giả định route API có thể quản lý quota Web/CLI account.
- QA + Quality Gates hoạt động xuyên SDLC; review độc lập, evidence, rework và escalation phải được định nghĩa trong workflow.
- Product Delivery quản lý acceptance/release readiness/package/handover; Product Owner duyệt nghiệm thu, merge/release/deploy.
- Human-in-the-loop, Governance & Observability và Quota & Resource Management là năng lực xuyên suốt.
- SDLC workflow phải được nghiên cứu và Product Owner phê duyệt riêng trước khi tự động hóa.
- Không cần mọi phòng ban/Agent cho mọi dự án; tổ chức Project Squad theo nhu cầu.
- Bắt đầu bằng PoC nhỏ; không triển khai hàng loạt Agent ngay.
- Không mặc định có Paperclip–LangGraph adapter. Integration Bridge cần thiết kế và kiểm thử.
- Không tự thay đổi scope, architecture, quyền, budget, merge/release/deploy.
- Chưa thêm Temporal hoặc workflow engine thứ ba trừ khi PoC cho thấy có nhu cầu thực tế.

## 8. Tài liệu chuẩn

- Kiến trúc và thứ tự năm tầng: [FACTORY_ARCHITECTURE.md](../architecture/factory-architecture.md).
- Blueprint tổ chức/phòng ban Tầng 5: [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](../architecture/tiers/tier-5/organization-and-departments.md).
- Thiết kế tích hợp Paperclip + LangGraph: [TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md](../architecture/tiers/tier-5/architecture.md).
- Baseline công cụ/provider: [TOOLING_LANDSCAPE.md](../research/tooling-landscape.md).
- Quyết định được duyệt: [APPROVED_DECISIONS.md](ai-coordination/memory/APPROVED_DECISIONS.md).
