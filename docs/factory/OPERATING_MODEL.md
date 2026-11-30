# Mô hình vận hành AI Software Factory — năm tầng

**Ngày cập nhật:** 2026-11-30  
**Trạng thái:** Quy trình Tầng 1–3 đã được làm rõ; Tầng 4 là giai đoạn chuẩn bị nền tảng cho Tầng 5; Tầng 5 chọn Paperclip + LangGraph về mặt kiến trúc nhưng chưa triển khai. Gateway và tích hợp chưa mặc nhiên tồn tại.

## 1. Vai trò của Product Owner

Product Owner khởi tạo ý tưởng, chủ trì Ban tham mưu, duyệt brief/decision, kiểm tra Builder Artifact, trực tiếp phê duyệt thao tác chuẩn bị môi trường ở Tầng 4 và quyết định mục tiêu, scope, quyền, ngân sách, kiến trúc quan trọng, merge/release/deploy ở Tầng 5. AI không được tự cấp quyền hoặc vượt approval gate.

## 2. Luồng vận hành chuẩn

### Tầng 1 — Khởi tạo ý tưởng và nghiên cứu SRC
1. Product Owner trao đổi ý tưởng với ChatGPT Web.
2. ChatGPT giúp làm rõ vấn đề và gợi ý nguồn SRC.
3. Product Owner tự tìm kiếm, tải và chọn nguồn SRC.
4. Đưa nguồn SRC lên NotebookLM để nghiên cứu, tổng hợp, tra cứu và xác định phần chưa rõ.
5. Chuyển ý tưởng và bối cảnh nghiên cứu sang Tầng 2.

### Tầng 2 — Ban tham mưu AI
1. Dùng AI Conversation mở cuộc họp giữa ChatGPT, Gemini, DeepSeek và AI Web phù hợp khác.
2. Đưa ý tưởng, mục tiêu và bối cảnh SRC vào cuộc họp.
3. Các AI phân tích, tranh luận, phản biện, đánh giá chéo và tổng hợp.
4. Product Owner xem xét, chỉnh sửa và phê duyệt.
5. Lưu raw transcript, advisory report và approved decision thành các loại artifact riêng.
6. Đưa báo cáo/kết luận đã duyệt vào NotebookLM để đối chiếu với nguồn SRC.
7. Nếu có mâu thuẫn/thiếu bằng chứng: quay lại Ban tham mưu. Nếu ổn: chốt bộ tài liệu chính thức.
8. ChatGPT hỗ trợ cập nhật approved brief/decisions lên GitHub; chỉ đưa nội dung được phép công khai lên repository Public.

### Tầng 3 — Builder (tùy chọn)
1. Dùng Google AI Studio Build khi cần tạo scaffold/prototype/initial source.
2. Product Owner kiểm tra source, dependency, license, secret, kiến trúc và khả năng build/test.
3. Đưa Builder Artifact đã review lên GitHub bằng branch/commit; không ghi thẳng vào main.
4. Có thể bỏ qua Builder nếu dự án không cần.

### Tầng 4 — Local AI Engineering / Factory Platform Enablement
1. Kiểm kê OS, IDE, JDK/SDK, Git, container/VM, build tools, workspace và dependency.
2. Lập kế hoạch cài/configure, nêu nguồn tải, version, quyền, side effect và rollback.
3. Cài/configure Paperclip, LangGraph, Integration Bridge, Agent Runtime, Provider/Model access và công cụ cần thiết cho Tầng 5 theo phạm vi đã duyệt.
4. Kết nối GitHub, workspace, lưu trữ state, logging/audit và hệ thống bảo mật.
5. Thiết lập, kiểm thử Workspace Isolation, Gateway-only Execution, Restricted GUI và approval controls.
6. Chạy smoke test/integration test bằng synthetic hoặc public data; không dùng dữ liệu private khi chưa được phép.
7. Ghi inventory, cấu hình không chứa secret, evidence, runbook, recovery/rollback và giới hạn.
8. Bàn giao Factory Operational Readiness Package. **Không nhận nhiệm vụ phát triển tính năng, sửa bug hay hoàn thiện code của sản phẩm.**

### Tầng 5 — AI Organization Management & Orchestrated Product Factory
1. Nhận Product Intake gồm approved brief/scope/decisions/acceptance criteria, GitHub project/repository và Builder Artifact (nếu có).
2. Kiểm tra Operational Readiness từ Tầng 4 và Definition of Ready của dự án; thiếu thì dừng/đề nghị bổ sung.
3. Paperclip quản lý company/org chart, Agent profiles, reporting hierarchy, project/task assignment, delegation, budget, approval và audit.
4. Paperclip yêu cầu workflow đã được duyệt thông qua Integration Bridge.
5. LangGraph thực thi workflow: phân nhánh, điều phối Agent/Runtime/Tool, quản lý dependency, checkpoint, quality gate, rework loop và human approval.
6. Runtime/Model/Tool thực hiện từng bước theo quyền allowlist; Execution Security kiểm soát filesystem/CLI/GUI.
7. Kết quả, trạng thái, blocker và evidence được phản hồi về Paperclip; artifact/source/PR/evidence chính thức được lưu trên GitHub.
8. Product Owner duyệt thay đổi scope/architecture quan trọng, quyền nhạy cảm, chi phí, merge/release/deploy.

## 3. Phân biệt hai loại bàn giao

| Bàn giao | Mục đích | Nội dung | Đích |
|---|---|---|---|
| **Operational Readiness Handover** | Chứng minh nền tảng có thể vận hành Tầng 5 | Inventory, versions, components, runtime/provider readiness, integration checks, security posture, runbook, limits | Tầng 4 → Tầng 5 |
| **Product Intake** | Cung cấp yêu cầu và đầu vào để Factory phát triển sản phẩm | Approved brief, scope, decisions, acceptance criteria, SRC refs, GitHub project/repo, Builder Artifact nếu có | Tầng 1–3/GitHub → Tầng 5 |

Không dùng Product Handover Package để mô tả bàn giao Tầng 4. Tầng 4 không làm hoàn thiện sản phẩm.

## 4. NotebookLM và GitHub

**NotebookLM** là Knowledge & Memory Service hỗ trợ xuyên suốt: nghiên cứu SRC ở Tầng 1, đối chiếu kết luận Tầng 2 và tra cứu tri thức được phép chia sẻ. Nó không có quyền phê duyệt, không tự sửa GitHub và không mặc định có sync trực tiếp.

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

- Paperclip là AI Organization Control Plane; LangGraph là Workflow & Agent Orchestration.
- Runtime thực thi; Provider/Model cung cấp suy luận; Tool cung cấp năng lực bên ngoài. Chúng không đồng nhất với Agent role.
- SDLC workflow phải được nghiên cứu và Product Owner phê duyệt riêng trước khi tự động hóa.
- Không cần mọi phòng ban/Agent cho mọi dự án; tổ chức Project Squad theo nhu cầu.
- Bắt đầu bằng PoC nhỏ; không triển khai hàng loạt Agent ngay.
- Không mặc định có Paperclip–LangGraph adapter. Integration Bridge cần thiết kế và kiểm thử.
- Không tự thay đổi scope, architecture, quyền, budget, merge/release/deploy.
- Chưa thêm Temporal hoặc workflow engine thứ ba trừ khi PoC cho thấy có nhu cầu thực tế.

## 8. Tài liệu chuẩn

- Kiến trúc và thứ tự năm tầng: [FACTORY_ARCHITECTURE.md](FACTORY_ARCHITECTURE.md).
- Blueprint tổ chức/phòng ban Tầng 5: [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md).
- Thiết kế tích hợp Paperclip + LangGraph: [TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md](TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md).
- Baseline công cụ/provider: [TOOLING_LANDSCAPE.md](TOOLING_LANDSCAPE.md).
- Quyết định được duyệt: [APPROVED_DECISIONS.md](../../ai-coordination/memory/APPROVED_DECISIONS.md).
