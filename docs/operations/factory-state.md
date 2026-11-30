# Trạng thái AI Software Factory

**Cập nhật:** 2026-11-30  
**Phạm vi:** Toàn Factory  
**Repository:** IamLongLou/AI-Software-Factory — Public  
**Nguồn chuẩn:** tài liệu đã merge vào main; branch/PR chưa merge là đề xuất hoặc thay đổi đang chờ hợp nhất.

## 1. Factory là gì?

AI Software Factory là workbench phát triển phần mềm do Product Owner chỉ huy, kết hợp nghiên cứu SRC, Ban tham mưu AI, Builder tùy chọn và AI Agent Organization/Product Factory. Learning Output là ưu tiên tối thượng; Product Output được tạo, kiểm chứng và phát hành theo quyền đã duyệt.

## 2. Mô hình năm tầng

| Tầng | Chức năng | Công cụ / vai trò | Trạng thái |
|---|---|---|---|
| **Tầng 1** | Idea & SRC Research | ChatGPT Web → đề xuất nguồn SRC → Product Owner chọn/tải → NotebookLM nghiên cứu | Quy trình do Product Owner mô tả; mức tự động hóa không giả định |
| **Tầng 2** | AI Advisory Council | AI Conversation với ChatGPT, Gemini, DeepSeek và AI Web khác; Product Owner chủ trì và duyệt | AI Conversation đã chọn; extension/provider connection cần kiểm chứng |
| **Tầng 3** | Builder | Google AI Studio Build tạo scaffold/prototype/initial source khi cần | Công cụ đã chọn; tùy dự án, đầu ra phải được review |
| **Tầng 4** | Local AI Engineering / Factory Platform Enablement | IntelliJ IDEA ưu tiên; local setup agents; chuẩn bị host, Paperclip, LangGraph, Bridge, runtimes/providers, GitHub integration, Gateway/sandbox và tools | Phạm vi đã làm rõ; cài đặt, entitlement, quota, Gateway và quyền phải xác minh; **không làm sản phẩm** |
| **Tầng 5** | AI Agent Organization & SDLC Execution | Paperclip + LangGraph + Agent Workforce + Runtime/AI Access + QA/Quality Gates + Product Delivery | **Khung kiến trúc đã hình thành; đủ để chuyển sang thiết kế chi tiết.** Chi tiết thành phần cần khảo sát/PoC |

### Luồng vận hành và hai đầu vào Tầng 5

1. Tầng 1 hình thành ý tưởng, chọn nguồn SRC và nghiên cứu với NotebookLM.
2. Tầng 2 tổ chức tham mưu; Product Owner duyệt kết luận; NotebookLM đối chiếu; approved brief/decision được ghi lên GitHub.
3. Tầng 3 tạo Builder Artifact (scaffold/prototype/initial source) nếu dự án cần.
4. Tầng 4 chuẩn bị và kiểm chứng môi trường/nền tảng để Tầng 5 hoạt động; không viết tính năng, sửa bug hoặc hoàn thiện sản phẩm.
5. Tầng 5 nhận **Product Intake** từ brief/decision đã duyệt và Builder Artifact tùy chọn; đồng thời nhận **Operational Readiness Handover** từ Tầng 4.
6. Paperclip quản lý tổ chức/Agent/project/assignment; LangGraph điều phối workflow; Runtime/AI Access thực thi; QA/Quality Gates kiểm soát đầu ra; Product Delivery chuẩn bị nghiệm thu/phát hành/bàn giao.
7. SDLC workflow cụ thể vẫn cần Product Owner nghiên cứu và phê duyệt riêng.

## 3. Tầng 5 — kiến trúc đã hình thành

| Thành phần | Trách nhiệm | Trạng thái |
|---|---|---|
| **Paperclip** | AI Company Management: company/org chart, CEO/Manager, phòng ban, Agent profile, reporting hierarchy, project/task, delegation, budget, approval, audit | Vai trò đã phân định; đã chọn về kiến trúc; chưa cài/PoC |
| **LangGraph** | SDLC Orchestration: workflow graph/state, node/Agent calls, dependency, branching/parallelism, checkpoint/resume, quality gates, rework, human interrupt | Vai trò đã phân định; đã chọn về kiến trúc; SDLC cụ thể chưa chốt |
| **Agent Workforce** | Nhân sự AI Product/BA, Architecture, Development, Testing/QA, Security, DevOps/SRE, Documentation/Delivery | Mô hình role/department đã xác định; Agent instance cụ thể chưa khảo sát hết |
| **Runtime & AI Access** | CLI/SDK/adapters/tools; Model Providers; năng lực Gateway/Router quản lý routing, fallback, usage/quota/cost theo khả năng hỗ trợ | Hướng kiến trúc đã xác định; Runtime/Provider/Model và Gateway/Router implementation chưa chốt |
| **QA + Quality Gates** | Quality Assurance xuyên SDLC: review, test, security/privacy checks, evidence, defect/rework và DoR/DoD | Năng lực đã xác định; tiêu chí và gate sequence chờ SDLC design |
| **Product Delivery** | Acceptance, release readiness, packaging, documentation, release notes, runbook và handover | Năng lực đã xác định; workflow nghiệm thu/phát hành cụ thể chưa chốt |

### Ba năng lực xuyên suốt

- **Human-in-the-loop:** Product Owner duyệt mục tiêu/scope, thay đổi kiến trúc, quyền/budget, risk exception, acceptance, merge/release/deploy; có quyền pause/stop/reject/resume.
- **Governance & Observability:** policy, identity/permission, audit, logs/metrics/traces, correlation, dashboard, redaction và recovery.
- **Quota & Resource Management:** usage/quota registry, budget caps, concurrency/rate limits, fallback allowlist, hard-stop và theo dõi tài nguyên máy.

### Trạng thái tổng hợp

| Nội dung | Trạng thái |
|---|---|
| Kiến trúc tổng thể Tầng 5 | **Đã hình thành; đủ để chuyển sang thiết kế chi tiết** |
| Vai trò Paperclip và LangGraph | **Đã phân định; đã chọn về kiến trúc** |
| Mô hình Agent Workforce | **Đã xác định**; Agent cụ thể chưa khảo sát hết |
| Runtime và AI Access | **Đã xác định hướng**; runtime/provider cụ thể chưa chốt |
| Tích hợp nhiều AI cloud | **Đã xác định hướng**; provider/quota chưa chốt |
| Gateway/Router AI Access | **Đã xác định nhu cầu**; giải pháp và khả năng quản lý quota thực tế chưa kiểm chứng |
| QA/Quality Gates | **Đã xác định năng lực**; gate/test criteria cụ thể chưa chốt |
| Product Delivery | **Đã xác định năng lực**; quy trình acceptance/release/handover chưa chốt |
| Human-in-the-loop / Governance / Observability / Resource Management | **Đã xác định năng lực xuyên suốt**; schema, policy và dashboard cần thiết kế |
| Tích hợp kỹ thuật | **Chưa thực hiện**; cần PoC Paperclip–LangGraph Bridge, runtime wiring, Gateway/Router và GitHub mapping |
| SDLC cụ thể | **Chờ quyết định riêng của Product Owner** |

**Kết luận:** Không cần tiếp tục tìm thêm một phần mềm quản lý trung tâm khác chỉ để lấp chỗ trống trong mô hình hiện tại. Agent, Provider/Model, Runtime, quota, Gateway/Router implementation và SDLC sẽ được quyết định bên trong khung kiến trúc này; không tự động làm thay đổi vai trò Paperclip và LangGraph.

## 4. NotebookLM và GitHub không phải tầng

- **NotebookLM:** Knowledge & Memory Service xuyên tầng; nghiên cứu SRC, đối chiếu kết luận và tra cứu tri thức được phép. Không có quyền phê duyệt và không phải source of truth.
- **GitHub:** System of Record cho approved brief/decisions, source code, branch, commit, PR, Issues/Projects, Actions và evidence. Repository này Public; chỉ commit nội dung được phép công khai.
- **Execution Security:** lớp policy xuyên suốt, không phải tầng; MEM-007 gồm Workspace Isolation, Gateway-only Execution và Restricted GUI. Execution Gateway chưa triển khai.

## 5. Phân biệt hai loại Gateway

- **Execution Gateway / Security Gateway:** bảo vệ thao tác filesystem/CLI/Git/package manager/GUI theo MEM-007.
- **AI Provider Access Gateway / Router:** năng lực routing Provider/Model, fallback, usage/quota signal, concurrency và cost policy khi access mode hỗ trợ.

Hai nhu cầu không thay thế nhau. Không giả định API Router quản lý được quota Web account hoặc CLI account. Với access mode không có usage telemetry đáng tin cậy, phải dùng cap thủ công/concurrency limit/hard-stop an toàn.

## 6. Quyết định và nguyên tắc nền tảng

- Product Owner giữ quyền cuối cùng về mục tiêu, scope, rủi ro, chi phí, quyền thực thi, thay đổi kiến trúc trọng yếu, acceptance, merge/release/deploy.
- Tầng 4 chỉ chuẩn bị nền tảng Factory; Tầng 5 mới vận hành SDLC và làm sản phẩm.
- Paperclip + LangGraph là hai nền tảng lõi đã chọn về kiến trúc; Integration Bridge, Agent Workforce configuration, Runtime, Provider/Model, AI Access Gateway/Router và Security phải thiết kế/PoC.
- Free-first trong terms/fair-use; không coi quota miễn phí là vô hạn và không né quota.
- Cloud-first inference, local-light; không mặc định chạy model local.
- Adopt → Adapt → Build → Own; reuse-first.
- Task Continuity và controlled parallelism; mỗi workspace/branch chỉ có một writer.
- Không auto-merge, auto-release hoặc auto-deploy.
- Không Agent nào tự ý xóa/sửa file ngoài workspace, nâng quyền, chạy lệnh phá hủy hoặc vô hiệu hóa antivirus/Defender/Firewall.

## 7. Task Continuity và kiểm chứng

Task state cần task ID, mục tiêu, acceptance criteria, dependency, project/repo/branch/base commit, assigned role/runtime/provider nếu được phép ghi, workflow version/run ID, current step/status/attempt, diff, test evidence, errors/side effects, checkpoint, blocker, approval và handoff. PoC phải kiểm tra worker crash, mất mạng, quota/rate limit, retry, takeover, single-writer, pause/stop và recovery.

## 8. Project hiện tại

**Telegram Auto Backup – Desktop Edition** tại projects/telegram-auto-backup/ là project đầu tiên/case study. Technical Spike vẫn chờ phê duyệt riêng.

## 9. Việc tiếp theo

1. Thiết kế chi tiết Agent Workforce: role catalog, capability, lifecycle, independent reviewer và Project Squad.
2. Thiết kế/PoC Runtime & AI Access: CLI/SDK/adapters, provider/model registry, access modes và data policy.
3. Phân tích AI Provider Gateway/Router và nguồn usage/quota thực sự có thể đo; giữ riêng Execution Gateway theo MEM-007.
4. Thiết kế QA/Quality Gate và Product Delivery contracts, artifact và evidence.
5. Hoàn thiện Integration Bridge, mapping Paperclip/LangGraph/GitHub, idempotency, recovery và audit.
6. Nghiên cứu và phê duyệt SDLC workflow trước khi tự động hóa.
7. Chỉ chạy end-to-end pilot sau khi Operational Readiness và security gates đạt yêu cầu.

**Không có công cụ, credential, workflow SDLC, Gateway, Bridge hoặc thay đổi Windows nào được triển khai chỉ bởi việc cập nhật tài liệu này.**