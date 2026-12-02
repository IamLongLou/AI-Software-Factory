# Multi-AI Chat Workbench — kiến trúc nền tảng Factory

**Trạng thái:** Định hướng nền tảng được PO chấp thuận; tích hợp và SDLC orchestration còn cần thiết kế/PoC.  
**Nền tảng tham chiếu:** [Multi-AI Chat Desktop](https://github.com/TED-H-com/multi-ai-chat-desktop) · [Factory fork/branch](https://github.com/IamLongLou/multi-ai-chat-desktop/tree/feature/ai-advisory-council).

## 1. Quyết định định hướng

Dùng **Multi-AI Chat Desktop làm desktop workbench và điểm điều hành trung tâm cho cả năm tầng**. Ưu tiên tái sử dụng source, WebView/provider adapters, workflow engine, bridge, persistence và UI hiện có; mở rộng bằng module/connector mỏng.

Đây là nền tảng điều hành, không mặc nhiên là IDE, SDLC engine hoàn chỉnh hoặc runtime thực thi an toàn. Không viết lại phần đã có; chỉ xây phần thiếu sau PoC.

## 2. Năm tầng trên cùng workbench

| Tầng | Năng lực trong Factory | Vai trò của Workbench |
|---|---|---|
| **1 — Idea & SRC** | Tiếp nhận ý tưởng, làm rõ vấn đề, tạo prompt, nghiên cứu nguồn với NotebookLM/Web AI | Intake, project context, research workspace và quản lý evidence |
| **2 — AI Advisory Council** | Nhiều AI Web phân tích độc lập, tranh luận, phản biện và tổng hợp | Hội thoại riêng/đa AI, phân vai, rounds, workflow, context và transcript |
| **3 — Builder** | Google AI Studio Build hoặc Builder phù hợp tạo prototype/scaffold/source ban đầu | Chuẩn bị brief, handoff, nhận artifact, review metadata và đồng bộ GitHub khi connector hỗ trợ |
| **4 — Platform Enablement** | Project Viewer, GitHub/IDE integration, workspace, runtime, Gateway và observability | Điều hành project, xem source/diff, kết nối IDE/Agent và theo dõi thực thi |
| **5 — AI Organization & SDLC** | Agent Workforce, task orchestration, coding, QA, security, rework và delivery | Điều phối vòng đời; gọi đúng AI/IDE Agent, quản lý state, evidence, approvals và quality gates |

NotebookLM là Knowledge & Evidence Service; GitHub là System of Record. Cả hai là dịch vụ xuyên tầng, không phải tầng riêng.

## 3. Module và ranh giới

| Module | Trách nhiệm | Không được nhầm với |
|---|---|---|
| **Workbench Core** | Project/session, UI, workflow, participant, context, persistence và event | SDLC engine đã nghiệm thu |
| **AI Web Adapters** | Kết nối các Web AI qua WebView/adapter được hỗ trợ | Provider API hoặc IDE Agent |
| **Research & Knowledge** | NotebookLM/SRC, source register, evidence và knowledge references | Quyết định đã được PO duyệt |
| **Builder Handoff** | Brief, prompt, artifact manifest, import/export và GitHub handoff | Cam kết AI Studio có API/sync trực tiếp |
| **Project Viewer** | Project tree, source read-only, preview, Git diff/history và trạng thái | IDE đầy đủ hoặc môi trường chạy code |
| **GitHub Connector** | Repo/branch/commit/PR/Issue, pull/push theo quyền, diff và evidence | Source-of-truth thay thế GitHub |
| **IDE / Agent Connector** | Mở workspace, gửi Task Contract/context, nhận status/diff/build/test result | Điều khiển mọi IDE/session bằng API chưa xác minh |
| **SDLC Orchestrator** | Dependency, state, parallelism, checkpoint/resume, retry, quality gates và rework | Workflow hội thoại nhiều AI đơn thuần |
| **Execution Gateway** | Workspace isolation, filesystem/CLI/Git/package/GUI policy, audit và stop/revoke | AI Provider Gateway/Router |

**Project Viewer ≠ IDE.** Viewer giúp đọc/quan sát/review; IDE và Agent thực thi code trong workspace được cấp quyền. Không nhúng một IDE thu nhỏ nếu Viewer + IDE Connector đáp ứng.

## 4. Vòng lặp phát triển khép kín

1. PO tạo Idea/Project; Workbench giữ context và tạo Research/Task brief.
2. AI Council phân tích, tranh luận và đề xuất; PO duyệt requirement/architecture/acceptance.
3. Builder tạo prototype/scaffold nếu hữu ích; artifact được review và đưa vào GitHub branch.
4. Workbench lấy repo/branch; Project Viewer hiển thị tree, source, preview và diff.
5. PO duyệt Task Contract; Workbench chuyển task/context tới IDE Agent qua connector đã xác minh.
6. Agent coding/build/test trong workspace cô lập; trả status, diff, logs đã redacted và evidence.
7. GitHub lưu commit/PR; AI Council/Reviewer đọc đúng revision và phản biện.
8. Finding được chuyển thành task sửa; IDE Agent xử lý; vòng review–fix lặp đến khi đạt gate.
9. PO nghiệm thu và quyết định merge/release/deploy.

Không chuyển toàn bộ chat history. Chỉ gửi Context Pack có nguồn, phiên bản, quyền và liên kết artifact.

## 5. Contract và trạng thái tối thiểu

Mỗi task cần: Project/Task ID, goal, scope/out-of-scope, acceptance, dependencies, repository/branch/base SHA, allowed paths, context refs, assignee/capability, execution policy, stop conditions, outputs và evidence.

Phân biệt trạng thái **CREATED → DISPATCHED → ACCEPTED → RUNNING → COMPLETED/FAILED/CANCELLED**. DISPATCHED không chứng minh Agent nhận; COMPLETED không chứng minh acceptance đạt.

Mọi artifact phải gắn revision/commit, nguồn tạo, thời điểm, status và reviewer. GitHub giữ source/decision/evidence chuẩn; Workbench lưu orchestration/session state và tham chiếu, không tạo bản sao cạnh tranh.

## 6. Orchestration và tổ chức Agent

Tái sử dụng workflow engine sẵn có của Multi-AI Chat Desktop cho hội thoại đa AI. Mở rộng theo capability và PoC để hỗ trợ SDLC state machine, task dependency, checkpoint/resume, rework và human approval.

**LangGraph** là ứng viên cho workflow orchestration nâng cao; **Paperclip** là ứng viên cho organization/Agent management. MEM-016/017 đã ghi nhận lựa chọn kiến trúc trước đây; theo định hướng mới, cần đánh giá lại vai trò, mức tích hợp và phần trùng lặp trước khi triển khai. Không mặc định cài cả hai hoặc thay core app bằng chúng.

## 7. Security và quyền

- Web AI chỉ nhận context PO cho phép; không lấy password/cookie/token/session.
- IDE Agent chỉ thao tác workspace/task được cấp; một writer mỗi branch/workspace.
- Mọi local action qua Execution Gateway hoặc sandbox đã kiểm chứng theo MEM-007.
- Least privilege, allowlist, approval, audit, redaction, timeout, budget, pause/stop/revoke.
- Không tự bật billing, né quota, merge, release hoặc deploy.
- Không gửi private source/transcript hoặc dữ liệu nhạy cảm lên provider/repo Public khi chưa duyệt.

## 8. Trạng thái và lộ trình

**Đã có căn cứ:** Multi-AI Chat Desktop upstream dùng Tauri 2 và có workflow đa AI/WebView. README upstream ghi các workflow cốt lõi feature-frozen; phải kiểm tra đúng fork/commit trước khi sửa.  
**Chưa xác minh:** Factory provider mapping; IDE/ACP/Junie session control; GitHub read/write flow; Project Viewer; AI Studio handoff tự động; SDLC workflow; security Gateway end-to-end.

Lộ trình:
1. Audit fork, upstream license/notices, module boundaries và workflow hiện có.
2. PoC GitHub read-only + Project Viewer.
3. PoC IDE Agent Connector với một agent/runtime và workspace synthetic.
4. Chuẩn hóa Task/Context/Artifact/Evidence contracts.
5. Mở rộng SDLC orchestration, approvals, QA/rework và audit.
6. Chỉ tích hợp Paperclip/LangGraph nếu PoC chứng minh lợi ích và không trùng chức năng.

**Không có tài liệu này nào xác nhận tính năng đã triển khai.** Mọi capability mới phải có PoC, evidence và PO approval trước khi đổi trạng thái.
