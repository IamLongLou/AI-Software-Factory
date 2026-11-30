# Mô hình vận hành Human-led Multi-Agent

**Trạng thái:** Nguyên tắc Human-led đã được chấp thuận; lộ trình công cụ khởi đầu Level 0–1 đã được chọn; chưa triển khai Orchestrator riêng.  
**Ngày:** 2026-11-30

## 1. Định vị

AI Software Factory là **workbench phát triển phần mềm do con người chỉ huy**, phối hợp nhiều AI cố vấn và coding agent để tăng tốc nghiên cứu, xây dựng, kiểm thử và hoàn thiện sản phẩm, đồng thời tích lũy kiến thức kỹ thuật. Đây không phải hệ thống AI tự trị.

Người dùng là Commander / Product Owner: xác định mục tiêu, duyệt phạm vi, chọn phương án, kiểm soát quyền và chi phí, phê duyệt kết quả cuối cùng.

Factory theo đuổi hai đầu ra:
- **Product Output:** sản phẩm, prototype, code, test, tài liệu và artifact kỹ thuật.
- **Learning Output:** kiến thức, phương pháp luận, lý do lựa chọn, trade-off, phương án thay thế, cách kiểm chứng và bài học có thể tái sử dụng.

**Học hỏi là ưu tiên tối thượng.** Tăng tốc hoàn thiện sản phẩm là mục tiêu thực tiễn quan trọng. Một thử nghiệm không tạo sản phẩm vẫn có giá trị nếu kiểm chứng được giả thuyết và tạo kiến thức hữu ích.

## 2. Nguyên tắc cốt lõi

1. **Human-led:** con người chỉ huy và quyết định cuối cùng; agent không tự đổi mục tiêu, phạm vi, ngân sách hay mức rủi ro.
2. **Multi-agent, task-oriented:** dùng nhiều agent khi chia việc giúp tăng tốc; không chạy agent chỉ để tăng số lượt gọi model.
3. **Free-first, quota-resilient:** ưu tiên nguồn miễn phí/quota rộng hợp lệ; không giả định miễn phí là vô hạn và không né giới hạn provider.
4. **Reuse-first:** ưu tiên framework, coding agent, công cụ và dự án mã nguồn mở phù hợp trước khi tự xây.
5. **Fast to operate:** cài đặt, bảo trì và vận hành đơn giản; tránh các thành phần trùng chức năng.
6. **Cloud-first, local-light:** ưu tiên inference từ xa; local chỉ chạy thành phần nhẹ hoặc execution adapter cần thiết.
7. **Controlled parallelism:** chạy song song trên task/worktree độc lập; mỗi workspace/branch chỉ có một writer tại một thời điểm.
8. **Evidence-based:** không coi lời báo cáo AI là bằng chứng hoàn thành; xác minh bằng diff, commit, test, log và artifact.
9. **Learning-by-building:** nhiệm vụ có ý nghĩa cần giải thích vì sao, lựa chọn nào đã cân nhắc và cách xác minh.

## 3. Các lớp phối hợp

### Human Command
Product Owner đặt mục tiêu, quyết định ưu tiên, duyệt brief/phạm vi, phân xử bất đồng cố vấn, phê duyệt chi phí và quyền thực thi, xem xét PR và quyết định merge/release. Có quyền pause, stop hoặc hủy công việc.

### Advisory Council
- **Advisor 01:** cố vấn chính, phân tích vấn đề, yêu cầu, kiến trúc và kế hoạch.
- **Advisor 02:** cố vấn độc lập, tìm giả định yếu, rủi ro và phương án đối lập; có thể tranh biện sau lượt đánh giá độc lập.
- Cố vấn chuyên môn bổ sung chỉ được gọi khi task cần.

Khi cần đánh giá độc lập, lượt đầu nên là blind review: Advisor 02 chưa xem kết luận Advisor 01. Sau đó mới mở vòng tranh biện. AI không biểu quyết thay con người. YandexGPT Advisor 02 có tài liệu thiết kế riêng; tài liệu thiết kế không chứng minh tích hợp đã hoạt động.

### Orchestration / Control Plane
Orchestrator quản lý intake, task, dependency, phân công, runtime/provider, workspace, concurrency, trạng thái, checkpoint, handoff, retry, log và báo cáo. Nó áp dụng chính sách đã duyệt, không tự quyết định product scope.

**Lộ trình khởi đầu đã chọn:** Level 0 dùng GitHub Issues/Projects/PR + IntelliJ IDEA/GitHub Copilot, ưu tiên đánh giá JetBrains Air để quản lý session/worktree; Level 1 chuẩn hóa cấu hình và GitHub Actions. Chỉ dùng script/CLI mỏng khi có bottleneck đo được. Chưa có Orchestrator riêng và chưa chọn framework nâng cao. PowerShell/Node.js chỉ là lựa chọn cho automation nhỏ nếu cần, không mặc định là toàn bộ nền tảng.

### Execution Agents và Quality
Các vai trò logic có thể gồm Planner, Researcher, Developer (frontend/backend/database/integration), Tester/QA, Code Reviewer, Security Reviewer và Technical Writer. Không cần một model riêng cho từng vai trò; phân công theo năng lực được kiểm chứng, runtime, quyền và quota. Reviewer/Tester xác minh kết quả; không agent nào tự cấp phép, tự merge hoặc tự release ngoài quyền được duyệt.

## 4. Luồng làm việc tham chiếu

1. Product Owner nêu ý tưởng, vấn đề hoặc mục tiêu.
2. Advisor 01 phân tích; Advisor 02 đánh giá độc lập/tranh biện khi có giá trị.
3. Product Owner chọn hướng và duyệt brief, phạm vi, acceptance criteria.
4. Google AI Studio Build hoặc builder khác có thể tạo scaffold/prototype **khi hữu ích**; không bắt buộc mọi task.
5. Planner/Orchestrator chia thành task có ID, dependency, phạm vi file, đầu ra và tiêu chí hoàn thành.
6. Giao task cho agent phù hợp; task độc lập có thể chạy song song ở worktree/branch riêng.
7. Agent thực thi, cập nhật trạng thái và cung cấp artifact/bằng chứng.
8. Reviewer/Tester xác minh; agent xử lý finding.
9. Product Owner xem xét PR và quyết định merge/release.
10. Factory lưu quyết định kỹ thuật, kết quả thử nghiệm và bài học.

Nghiên cứu nhỏ không cần scaffold; bug nhỏ có thể giao trực tiếp cho coding agent sau khi brief đủ rõ.

## 5. Ba phương thức sử dụng AI phải được phân biệt

| Phương thức | Ví dụ | Phù hợp | Ranh giới |
|---|---|---|---|
| Chat AI trên web | ChatGPT, Gemini, DeepSeek Web | Tham vấn trực tiếp cùng con người | Không mặc định có API cho Orchestrator |
| Coding CLI/agent đăng nhập tài khoản hoặc subscription | Codex CLI, Gemini CLI và công cụ tương tự | Đọc/sửa code, chạy test theo quyền | Chỉ dùng đăng nhập chính thức; quota phụ thuộc gói/chính sách |
| Provider API | Gemini API, Groq, Cohere, Qwen API và dịch vụ khác | Automation, routing, usage, retry/fallback | Quota, billing và điều khoản riêng |

Không coi quota các phương thức này là có thể chuyển đổi. Không giả định subscription web là API credit. Không tự động điều khiển giao diện chat để né giới hạn. Không tạo/xoay tài khoản nhằm vượt quota. Kiểm tra rate limit, context, concurrency, fair-use, data policy và giá trước khi tích hợp.

## 6. Task Continuity — tiêu chí kiến trúc ưu tiên cao nhất

Mục tiêu là giữ cho **công việc** có thể tiếp tục khi model, runtime hoặc worker bị gián đoạn; không cần giữ nguyên suy nghĩ nội bộ của model trước.

Task cần lưu tối thiểu: Task ID, mục tiêu, phạm vi, acceptance criteria, dependency, repository/branch/worktree, commit SHA nền, trạng thái Git, bước hoàn tất và bằng chứng, attempt, provider/model/runtime, lỗi, side effect, artifact, log đã lọc bí mật, checkpoint và handoff.

Quy tắc:
- Trước khi tiếp quản, worker mới đối chiếu task state với Git, filesystem, process và test evidence.
- Không cấp writer mới khi tiến trình cũ còn khả năng ghi.
- Dùng lease/lock và fencing token khi có nhiều worker.
- Thiết kế retry idempotent; nếu không rõ side effect đã xảy ra hay chưa thì đối soát, không tự chạy lại.
- Không hứa exactly-once cho mọi API hoặc thao tác file.
- Checkpoint lưu kết quả có thể xác minh, không chỉ lưu bản tóm tắt do AI tự báo.

Chưa chọn Temporal, LangGraph hay custom task engine. Lộ trình hiện tại là GitHub + Copilot + Air (nếu PoC đạt) và configuration-first; chỉ quyết định framework sau PoC có thử worker bị kill, quota 429, mất kết nối, context đầy, gián đoạn khi ghi file và hai worker tranh quyền.

## 7. Engineering Learning Loop

Với task quan trọng, Learning Output nên ghi vấn đề/giả thuyết, kiến thức nền, phương án và trade-off, tài liệu tham khảo, cách kiểm chứng, test/evidence, kết quả và bài học. Artifact có thể là ADR, Research Note, Experiment Report, Test Report hoặc Learning Note. Mức ghi chép phải tương xứng với giá trị task.

## Nguyên tắc tối thượng: Tận dụng trước, tự xây sau, hướng tới tự chủ

Factory phải ưu tiên sử dụng những gì đã tồn tại và đã giải quyết tốt vấn đề: framework, phần mềm mã nguồn mở, coding agent, SDK, dịch vụ cloud, workflow engine và công cụ vận hành. Mục tiêu là rút ngắn thời gian xây dựng, tăng tốc hoàn thiện sản phẩm và dành nguồn lực cho nghiên cứu, học hỏi, kiểm chứng thay vì viết lại những thành phần phổ biến.

Thứ tự hành động:
1. **Adopt — Dùng:** ưu tiên công cụ/framework đã trưởng thành, phù hợp và có thể kiểm chứng.
2. **Adapt — Tích hợp/tùy biến:** cấu hình, viết adapter, plugin hoặc workflow mỏng để chúng phối hợp; không fork hoặc sửa sâu nếu chưa cần.
3. **Build — Tự xây phần thiếu:** chỉ viết thành phần riêng khi có khoảng trống rõ ràng, yêu cầu đặc thù/kiểm soát/bảo mật mà giải pháp có sẵn không đáp ứng, hoặc tổng chi phí vòng đời của giải pháp có sẵn cao hơn.
4. **Own — Từng bước làm chủ:** hiểu cách vận hành, giữ quyền kiểm soát dữ liệu/trạng thái/chính sách và khả năng thay thế hoặc tự vận hành các thành phần cốt lõi khi cần.

Tự chủ dài hạn không đồng nghĩa tự viết lại mọi framework, tự huấn luyện foundation model hoặc bắt buộc self-host toàn bộ hệ thống. Tự chủ nghĩa là có thể hiểu, kiểm soát, thay thế hoặc tự vận hành những thành phần cốt lõi; tránh khóa chặt vào một vendor; bảo đảm task state, artifact, dữ liệu và quy trình có thể xuất/chuyển đổi.

Không biến mục tiêu tự chủ tương lai thành lý do để xây quá nhiều ngay từ đầu. Chỉ đầu tư vào thành phần riêng khi có bằng chứng về nhu cầu; ưu tiên interface/adapter có thể thay thế.

Khi đánh giá framework/dịch vụ, cân nhắc Task Continuity, human control, runtime/API compatibility, workspace isolation, Windows/cloud fit, bảo mật, quota/chi phí, license/dependencies, mức bảo trì và thời gian cài/vận hành. Không chọn chỉ vì số lượng tính năng hoặc stars; cần PoC theo workflow thật.

## 9. Local, cloud và an toàn

Ưu tiên cloud inference; không chạy model local theo mặc định. Coding execution có thể local hoặc cloud tùy yêu cầu; cloud inference không đồng nghĩa cloud execution.

Mọi thao tác local phải tuân theo Workspace isolation, Gateway-only execution và Restricted GUI. Gateway chưa được triển khai. Không xóa dữ liệu ngoài workspace, tắt Defender/Firewall/antivirus, tự nâng quyền hoặc gửi dữ liệu nhạy cảm ra ngoài. Duy trì least privilege, approval gate, audit log, checkpoint/backup, pause/stop/revoke. Không tự merge/release/deploy.

## 10. Lộ trình tự chủ theo từng bước

- **Hiện tại:** dùng công cụ có sẵn để nhanh chóng hình thành workflow và tạo sản phẩm; chỉ viết cấu hình/adapter tối thiểu.
- **Làm chủ:** chuẩn hóa interface, task schema, event/audit format, provider adapter và artifact format để có thể thay thế từng công cụ.
- **Tự chủ khi cần:** tự quản lý những phần thật sự tạo lợi thế hoặc cần kiểm soát cao như task state, policy, integration và dữ liệu; cân nhắc tự vận hành/self-host một số dịch vụ khi có lợi ích rõ ràng.

Mỗi giai đoạn phải tạo giá trị thực tế. Không xây trước những thành phần chưa cần và không hy sinh tốc độ giao sản phẩm chỉ để đạt kiến trúc tự chủ trên giấy.

## 11. Trạng thái định hướng

**Đã làm rõ:** Human-led Multi-Agent; Product Output + Learning Output; học hỏi là ưu tiên tối thượng; Free-first tuân thủ; Reuse-first; AI Studio là builder tùy chọn; Task Continuity là tiêu chí ưu tiên hàng đầu.

**Đã chọn cho giai đoạn khởi đầu:** IntelliJ + GitHub Copilot; ưu tiên PoC JetBrains Air; GitHub Issues/Projects; GitHub Actions; Orchestrator mỏng, manual-first.

**Chưa quyết định:** công cụ nâng cao Level 3; provider/model mapping; concurrency limit; cloud/local worker topology; thiết kế và triển khai Execution Gateway.

Xem [TOOLING_LANDSCAPE.md](TOOLING_LANDSCAPE.md). Các công cụ trong đó chỉ là ứng viên nghiên cứu.


## 12. Orchestrator và phòng ban chức năng — baseline thiết kế 2026-11-30

Các quyết định công cụ đã được Product Owner chấp thuận:
- Tầng thực thi ban đầu: GitHub Copilot trong IntelliJ; không tự xây coding agent.
- Ưu tiên JetBrains Air và công cụ sẵn có để quản lý phiên agent; chỉ xây thêm khi thiếu khả năng điều phối đã được kiểm chứng.
- GitHub Issues/Projects là nguồn chuẩn task/trạng thái; không tạo task database riêng ngay từ đầu.
- GitHub Actions đảm nhiệm automation và quality gates; không dựng CI/CD server riêng khi chưa cần.
- Orchestrator ban đầu là lớp điều phối mỏng; không dựng multi-agent platform phức tạp ngay.
- Không phát sinh API billing/chi phí ngoài phê duyệt.

### Mô hình tổ chức
Dùng mô hình ma trận Functional Departments + Project Squads. Phòng ban định nghĩa năng lực, tiêu chuẩn và artifact; Project Squad tập hợp các vai trò cần thiết theo từng task/project. Vai trò logic không đồng nghĩa một model hoặc một process thường trực.

Các phòng ban chức năng: Product Strategy & Discovery; Requirements & Business Analysis; UX/UI & Interaction Design; System Architecture & Technical Design; Data & Database Engineering; Software Engineering (Frontend/Backend/Database/Integration/Desktop-Mobile/Refactoring/Build); Quality Engineering & Testing; Security/Privacy/Compliance; Platform/DevOps/SRE; Technical Writing/Research/Knowledge; Project/Delivery Management; AI Platform Operations.

Orchestrator điều phối các năng lực trên; không thay Product Owner, không cấp quyền bảo mật và không quyết định scope thay con người.

### Các module Orchestrator mục tiêu
Intake/Project Resolver; Requirements/DoR Gate; Planner; Task Scheduler; Agent Registry; Provider/Model Registry; Router/Policy Engine; Context/Handoff Manager; Workspace/Worktree Manager; Execution Adapter/Gateway; Quality Gate Manager; Quota/Cost Guard; State/Recovery Manager; Audit/Observability; Approval/Emergency Control; Knowledge/Artifact Publisher; Reporting.

Đây là logical modules; không phải chỉ thị tạo 17 service hoặc 17 agent. Ưu tiên dùng GitHub, Air, Copilot, Actions và cấu hình trước. Xem ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md để biết vai trò, artifact, DoR/DoD, provider pool và lộ trình Level 0–3.

### Ranh giới công cụ và bảo mật
Air/Copilot được chọn làm hướng PoC nhưng không được bypass MEM-007 (Workspace isolation, Gateway-only execution, Restricted GUI). Git worktree chỉ cô lập thay đổi Git, không tự tạo sandbox OS. Cho tới khi Gateway tương thích được triển khai/kiểm chứng, PoC giới hạn ở plan/read-only hoặc workspace thử nghiệm và không chạy agent tự trị trên project thật.

NotebookLM/Gemini Notebook là công cụ nghiên cứu tài liệu bổ trợ; GitHub vẫn là nguồn chuẩn cho quyết định, source, task state và artifact đã duyệt.

### Phân biệt mức độ quyết định
- Đã chấp thuận: sáu quyết định công cụ/chi phí; cloud inference/local-light; reuse-first; Gateway-only.
- Đã chọn hướng ban đầu nhưng cần PoC: IntelliJ + Copilot + Air.
- Đề xuất thiết kế: bản đồ phòng ban, ma trận vai trò, logical modules Orchestrator, DoR/DoD và KPI.
- Ứng viên nghiên cứu: Gehihi/Gemini API, DeepSeek, Groq, Z.ai/GLM Flash, Cloudflare Workers AI, Cohere Trial, Qwen, Mistral, Cerebras, OpenRouter, NVIDIA NIM, SambaNova, Hugging Face Inference, SiliconFlow, Ollama Cloud và NotebookLM/Gemini Notebook.
- Chưa chọn/cài: Paperclip, Armada, OpenHands SDK, LangGraph, Temporal, MetaGPT, ChatDev, LiteLLM, OmniRoute.
- Chưa được duyệt: API billing, credential mới, cài công cụ, thay đổi Windows, Gateway implementation và auto-merge/deploy.
