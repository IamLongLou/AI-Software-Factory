# Mô hình vận hành Human-led Multi-Agent

**Trạng thái:** Kiến trúc bốn tầng và baseline PoC Tầng 3 theo MEM-012 đã được chấp thuận; Execution Gateway và Orchestrator riêng chưa triển khai.  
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

### AI Conversation — không gian giao tiếp trung tâm của Tầng 1

Tầng 1 dùng mô hình **Web-tab first**: Founder/Product Owner tự mở, đăng nhập và bind các tab ChatGPT, Gemini, DeepSeek, Qwen, Kimi hoặc provider được bổ sung sau. Một tab Web hợp lệ tương ứng một participant hoạt động; số AI trong room phụ thuộc số tab người dùng mở/bind và còn khả dụng. Nhiều tab cùng account không nhân quota.

AI Conversation Manager điều phối Direct Chat, Broadcast, Sequential, Mention/Ask, Roundtable, Debate và Synthesis; chuyển có chọn lọc context/phản hồi giữa các tab; lưu message source và status. Các AI Web không tự chia sẻ lịch sử.

API là channel bổ sung tùy chọn, không phải mặc định. Web connector/automation chỉ dùng khi được provider cho phép và kiểm chứng; nếu không thì human-mediated copy/paste. YandexGPT MEM-009 là API reviewer riêng, không thay thế mô hình Web-tab.

Context ba lớp gồm Project Context, Live Discussion và Work State. Product Owner có thể tham gia, ngắt lời, pause/stop và là người quyết định cuối cùng. Thiết kế chi tiết: [TIER_1_AI_CONVERSATION.md](../../TIER_1_AI_CONVERSATION.md).

### Orchestrator — control plane của Tầng 4
Orchestrator chỉ điều hành **Tầng 4**. Product Owner trực tiếp quản lý Tầng 1 (Ban tham mưu AI), Tầng 2 (Builder) và Tầng 3 (Local Engineering). Orchestrator không điều khiển AI Conversation, không tự gọi Google AI Studio và không tiếp quản coding agents mà người dùng đang trực tiếp vận hành ở Tầng 3.

Sau khi Product Owner bàn giao Product Handover Package từ Tầng 3 và gói đạt Definition of Ready, Orchestrator mới tiếp nhận: phân tích gap, lập kế hoạch hoàn thiện sản phẩm, gọi các agent/phòng ban, phân rã task, quản lý dependency/workspace/concurrency, thu thập evidence, điều phối QA/security/documentation/integration và chuẩn bị release. Nó áp dụng policy đã duyệt, không tự đổi product scope.

**GitHub là nền tảng hệ thống của Tầng 4**, không phải Orchestrator: Issues/Projects quản lý task/portfolio; Git quản lý source/branch/commit/PR; Actions cung cấp automation và quality gates. Orchestrator điều phối qua các interface/adapter phù hợp. Baseline PoC Tầng 3 theo MEM-012 vẫn là IntelliJ IDEA + Cline + Roo Code + Gemini Free, Copilot dự phòng. Execution Gateway chưa triển khai.

### Knowledge & Memory Service — NotebookLM

NotebookLM là dịch vụ tri thức hỗ trợ xuyên Tầng 1–4, không phải một tầng riêng và không phải Orchestrator. Nó hỗ trợ nghiên cứu nguồn SRC trước Ban tham mưu, tra cứu bối cảnh/decision đã được phép chia sẻ, đối chiếu kết luận sau tham mưu và cung cấp tài liệu tham khảo cho các công đoạn xây dựng/hoàn thiện.

NotebookLM không có quyền phê duyệt quyết định, không tự sửa source of truth và không tự động đồng bộ toàn bộ GitHub repository. Chỉ đưa vào notebook những nguồn đã chọn lọc, phù hợp quyền truy cập và được phép chia sẻ. GitHub vẫn là nguồn chuẩn cho source code, trạng thái và quyết định chính thức đã duyệt.

### Execution Agents và Quality
Các vai trò logic có thể gồm Planner, Researcher, Developer (frontend/backend/database/integration), Tester/QA, Code Reviewer, Security Reviewer và Technical Writer. Không cần một model riêng cho từng vai trò; phân công theo năng lực được kiểm chứng, runtime, quyền và quota. Reviewer/Tester xác minh kết quả; không agent nào tự cấp phép, tự merge hoặc tự release ngoài quyền được duyệt.

## 4. Luồng làm việc tham chiếu

1. Product Owner mở AI Conversation room và bind những tab Web AI đang mở/đăng nhập.
2. Chọn participant, mode, context và giới hạn lượt/concurrency.
3. Manager gửi yêu cầu đến các tab được chọn theo kiểu song song hoặc tuần tự.
4. Manager chuyển ý kiến qua lại giữa các tab khi cần; ghi nguồn và trạng thái từng phản hồi.
5. Product Owner tham gia/mention/interrupt; Debate/Synthesis chỉ chạy khi được yêu cầu và có giới hạn.
6. Product Owner duyệt brief/decision; Builder có thể scaffold khi hữu ích.
7. Sau khi Tầng 3 bàn giao Product Handover Package, Orchestrator Tầng 4 kiểm tra DoR; nếu đạt, lập Product Completion Plan và chia task.
8. Orchestrator gọi các agent/phòng ban cần thiết, điều phối Project Squad, engineering, QA, security, documentation, integration và quality gates trong policy đã duyệt.
9. Orchestrator trình Product Owner các quyết định vượt scope/policy; Product Owner duyệt thay đổi lớn, merge/release/deploy và kết quả cuối cùng.
10. Factory lưu decision, artifact và bài học đã được phép công bố.

Không bắt buộc gọi mọi provider cho mọi yêu cầu. Số participant active không vượt số tab Web được bind và còn khả dụng. Không giả định API là kênh mặc định hoặc quota vô hạn.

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

LangGraph hiện là ứng viên được đưa vào shortlist Orchestrator Level 3 để đánh giá stateful workflow, checkpoint/recovery và human-in-the-loop; chưa được chọn hoặc cài đặt. Chưa chọn Temporal hay custom task engine. Lộ trình hiện tại là GitHub + IntelliJ/Cline/Roo Code, Gemini Free và Copilot dự phòng; Orchestrator mỏng/configuration-first. Chỉ quyết định framework sau PoC có thử worker bị kill, quota 429, mất kết nối, context đầy, gián đoạn khi ghi file và hai worker tranh quyền.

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

**Đã chấp thuận:** Human-led Multi-Agent; Product Output + Learning Output; học hỏi là ưu tiên tối thượng; Free-first; Reuse-first; Builder tùy chọn; Task Continuity; kiến trúc bốn tầng theo mô hình Human-led Tầng 1–3 và Orchestrated Product Factory ở Tầng 4; Tầng 3 gồm IntelliJ IDEA + Cline + Roo Code + Gemini Free, Copilot dự phòng.

**Chưa triển khai/kiểm chứng:** cài đặt plugin/công cụ; Gemini API key; model ID/quota/terms; Execution Gateway; đường thực thi bắt buộc qua Gateway; Orchestrator riêng; workflow tự động.

**Chưa quyết định:** Orchestrator nâng cao Level 3; concurrency limit; worker topology; chi tiết Gateway implementation. Xem [FACTORY_ARCHITECTURE.md](FACTORY_ARCHITECTURE.md), [TOOLING_LANDSCAPE.md](TOOLING_LANDSCAPE.md) và [APPROVED_DECISIONS.md](../../ai-coordination/memory/APPROVED_DECISIONS.md).

## 12. Orchestrator và phòng ban chức năng — blueprint

Dùng mô hình Functional Departments + Project Squads tại Tầng 4. Phòng ban định nghĩa năng lực, tiêu chuẩn và artifact; Project Squad tập hợp vai trò phù hợp theo từng task/project. Orchestrator chỉ tiếp quản sau handover từ Tầng 3, điều phối trong policy đã duyệt, không thay Product Owner, không tự cấp quyền và không quyết định scope thay con người.

Các logical modules gồm Intake/Project Resolver; Requirements/DoR Gate; Planner; Task Scheduler; Agent Registry; Provider/Model Registry; Router/Policy Engine; Context/Handoff Manager; Workspace/Worktree Manager; Execution Adapter/Gateway; Quality Gate Manager; Quota/Cost Guard; State/Recovery Manager; Audit/Observability; Approval/Emergency Control; Knowledge/Artifact Publisher; Reporting. Đây là module logic, không phải chỉ thị tạo 17 service hoặc 17 agent.

**Ranh giới thực thi:** MEM-007 bắt buộc Workspace isolation, Gateway-only execution và Restricted GUI. Gateway chưa triển khai; mọi L1–L3 phải chờ đường thực thi tuân thủ Gateway hoặc sandbox được kiểm chứng. Không cho agent bypass bằng terminal/filesystem/Git/package manager/GUI riêng.

**Baseline hiện hành:** MEM-011 là lịch sử; MEM-012 ghi nhận Tầng 3 hiện hành là IntelliJ + Cline + Roo Code + Gemini Free, Copilot dự phòng. Kiến trúc tầng xem [FACTORY_ARCHITECTURE.md](FACTORY_ARCHITECTURE.md); công cụ/provider xem [TOOLING_LANDSCAPE.md](TOOLING_LANDSCAPE.md).
