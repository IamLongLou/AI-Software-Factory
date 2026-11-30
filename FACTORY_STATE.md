# Trạng thái AI Software Factory

**Cập nhật:** 2026-11-30  
**Phạm vi:** Toàn Factory  
**Repository:** IamLongLou/AI-Software-Factory — Public  
**Nguồn chuẩn:** tài liệu đã merge vào main; branch/PR chưa merge là đề xuất hoặc thay đổi đang chờ hợp nhất.

## 1. Factory là gì?

AI Software Factory là workbench phát triển phần mềm do Product Owner chỉ huy, kết hợp nghiên cứu SRC, Ban tham mưu AI, Builder tùy chọn và một AI Organization/Product Factory đang được thiết kế. Learning Output là ưu tiên tối thượng; Product Output là kết quả được tạo và kiểm chứng bởi Factory.

## 2. Mô hình năm tầng đã được chốt

| Tầng | Chức năng | Công cụ / vai trò | Trạng thái |
|---|---|---|---|
| **Tầng 1** | Khởi tạo ý tưởng và nghiên cứu SRC | ChatGPT Web → đề xuất nguồn SRC → Product Owner chọn/tải → NotebookLM nghiên cứu | Quy trình do Product Owner mô tả; mức tự động hóa không giả định |
| **Tầng 2** | Ban tham mưu AI | AI Conversation với ChatGPT, Gemini, DeepSeek và AI Web khác; Product Owner chủ trì và duyệt | AI Conversation đã chọn; extension/provider connection cần kiểm chứng |
| **Tầng 3** | Builder | Google AI Studio Build tạo scaffold/prototype/initial source khi cần | Công cụ đã chọn; tùy dự án, đầu ra phải được review |
| **Tầng 4** | Local AI Engineering / Factory Platform Enablement | IntelliJ IDEA ưu tiên; local setup agents; chuẩn bị Paperclip, LangGraph, Bridge, runtimes, providers, GitHub integration, Gateway/sandbox và tools | Phạm vi đã làm rõ; cài đặt, entitlement, quota, Gateway và quyền thực thi phải xác minh; không làm sản phẩm |
| **Tầng 5** | AI Organization Management & Orchestrated Product Factory | Paperclip + LangGraph + Integration Bridge + Agent Runtime + Tools | Paperclip + LangGraph đã được chọn về kiến trúc; chưa cài, tích hợp hoặc triển khai |

### Luồng vận hành và hai đầu vào Tầng 5

1. Tầng 1 tạo ý tưởng, chọn nguồn SRC và nghiên cứu với NotebookLM.
2. Tầng 2 tổ chức tham mưu; Product Owner duyệt kết luận; NotebookLM đối chiếu; approved brief/decision được ghi lên GitHub.
3. Tầng 3 tạo Builder Artifact (scaffold/prototype/initial source) nếu dự án cần.
4. Tầng 4 chuẩn bị và kiểm chứng môi trường/nền tảng để Tầng 5 hoạt động; không viết tính năng, sửa bug hoặc hoàn thiện sản phẩm.
5. Tầng 5 nhận **Product Intake** từ brief/decision đã duyệt và Builder Artifact tùy chọn; đồng thời nhận **Operational Readiness Handover** từ Tầng 4.
6. Paperclip quản lý tổ chức/Agent/project/assignment/budget/approval; LangGraph điều phối workflow; Runtime thực thi theo policy; GitHub giữ source/evidence.
7. SDLC workflow cụ thể vẫn cần Product Owner nghiên cứu và phê duyệt riêng.

## 3. NotebookLM và GitHub không phải tầng

- **NotebookLM:** Knowledge & Memory Service xuyên tầng; nghiên cứu SRC, đối chiếu kết luận và tra cứu tri thức được phép. Không có quyền phê duyệt và không phải source of truth.
- **GitHub:** System of Record cho approved brief/decisions, source code, branch, commit, PR, Issues/Projects, Actions và evidence. Repository này Public; chỉ commit nội dung được phép công khai.
- **Execution Security:** lớp policy xuyên suốt, không phải tầng; MEM-007 gồm Workspace Isolation, Gateway-only Execution và Restricted GUI. Gateway chưa triển khai.

## 4. Quyết định và nguyên tắc nền tảng

- Product Owner giữ quyền cuối cùng về mục tiêu, scope, rủi ro, chi phí, quyền thực thi, thay đổi kiến trúc trọng yếu, merge/release/deploy.
- Tầng 4 chỉ chuẩn bị nền tảng Factory; Tầng 5 mới vận hành SDLC và làm sản phẩm.
- Paperclip + LangGraph là lựa chọn kiến trúc Tầng 5; Integration Bridge, Runtime, Model và Security phải PoC riêng.
- Free-first trong terms/fair-use; không coi quota miễn phí là vô hạn và không né quota.
- Cloud-first inference, local-light; không mặc định chạy model local.
- Adopt → Adapt → Build → Own; reuse-first.
- Task Continuity và controlled parallelism; mỗi workspace/branch chỉ có một writer.
- Không auto-merge, auto-release hoặc auto-deploy.
- Không agent nào tự ý xóa/sửa file ngoài workspace, nâng quyền, chạy lệnh phá hủy hoặc vô hiệu hóa antivirus/Defender/Firewall.

## 5. Tầng 5 — ranh giới các thành phần

- **Paperclip:** AI Organization Control Plane — company/org chart, Agent profiles, reporting, project/task assignment, delegation, budget, approval và audit.
- **LangGraph:** Workflow & Agent Orchestration — graph/state, agent/node calls, dependency, branch/parallelism, checkpoint/resume, quality gate, rework và human approval.
- **Integration Bridge:** cần thiết kế/PoC; chưa xác nhận adapter native.
- **Agent Runtime:** nơi process/agent thực thi thực tế; Gemini CLI là ứng viên PoC, không bảo đảm quota giống Gemini Web.
- **Provider/Model:** nguồn suy luận; xác thực, quota, terms và data policy tách biệt với Runtime.
- **Execution Security:** Gateway/sandbox, workspace isolation, least privilege và restricted GUI.

## 6. Task Continuity và kiểm chứng

Task state cần task ID, mục tiêu, acceptance criteria, dependency, project/repo/branch/base commit, assigned role/runtime/provider nếu được phép ghi, workflow version/run ID, current step/status/attempt, diff, test evidence, errors/side effects, checkpoint, blocker, approval và handoff. PoC phải kiểm tra worker crash, mất mạng, quota/rate limit, retry, takeover, single-writer, pause/stop và recovery.

## 7. Bảo mật và công bố

- MEM-007: Workspace Isolation, Gateway-only Execution, Restricted GUI.
- Gateway chưa triển khai; không cho agent bypass bằng shell, filesystem, Git, package manager hoặc GUI riêng.
- Không tắt Defender/Firewall/antivirus, tự nâng quyền, truy cập/xóa dữ liệu ngoài workspace hoặc gửi secret/private data ra ngoài.
- Không ghi credentials vào repo, prompt hoặc log.
- Mọi thay đổi vào main qua PR; Product Owner quyết định merge.
- Đánh giá bằng diff, commit, test, log đã lọc secret và artifact thực tế.

## 8. Project hiện tại

**Telegram Auto Backup – Desktop Edition** tại projects/telegram-auto-backup/ là project đầu tiên/case study. Technical Spike vẫn chờ phê duyệt riêng.

## 9. Việc tiếp theo

1. Chuẩn hóa Product Intake: brief, scope, decisions, acceptance criteria và Builder Artifact (nếu có).
2. Tầng 4: kiểm kê host/máy, xác minh toolchain và thiết kế Gateway/sandbox.
3. PoC riêng Paperclip và LangGraph trên workload tổng hợp.
4. Thiết kế/PoC Integration Bridge, mapping task/run và kiểm soát trạng thái.
5. Xác minh Runtime/Provider/Model, quota, terms và data policy; không mặc định API trả phí.
6. Nghiên cứu và phê duyệt SDLC workflow trước khi tự động hóa.
7. Chỉ chạy end-to-end pilot sau khi Operational Readiness và security gates đạt yêu cầu.

**Không có công cụ, credential, workflow, Gateway, Orchestrator/Bridge hoặc thay đổi Windows nào được triển khai chỉ bởi việc cập nhật tài liệu này.**