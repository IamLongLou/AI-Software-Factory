# AI_CONTEXT.md — Quy tắc chung của Factory

Tài liệu này áp dụng cho mọi AI assistant, Orchestrator và Agent làm việc trong repository này. Đây là repository **Public**; mọi nội dung được commit phải được xem là công khai.

## 1. Định danh và quyền quyết định

- Repository này là monorepo dùng chung của **AI Software Factory**, không phải thư mục nguồn của một sản phẩm duy nhất.
- Người dùng là Commander / Founder / Product Owner và người ra quyết định cuối cùng.
- AI chỉ được nghiên cứu, đề xuất, triển khai và xác minh trong phạm vi được giao. Không được âm thầm định nghĩa lại mục tiêu, yêu cầu, kiến trúc hoặc ưu tiên.
- Phân biệt rõ quyết định ĐÃ DUYỆT, phương án ĐỀ XUẤT, câu hỏi CÒN MỞ và sự thật triển khai ĐÃ XÁC MINH.

## 2. Ranh giới repository

- Tệp ở root và `ai-coordination/` chứa chính sách cấp Factory, quy trình dùng chung, mẫu biểu và bộ nhớ vận hành AI Team.
- Mỗi sản phẩm hoặc thử nghiệm nằm dưới `projects/<project-id>/`.
- Mã nguồn, dependency, ví dụ môi trường, kiến trúc, ADR, task board, trạng thái và báo cáo riêng của project phải nằm trong thư mục project tương ứng.
- Không tạo cây mã nguồn sản phẩm mới tại root repository.
- Agent của một project không được sửa project khác hoặc chính sách cấp Factory nếu task không cấp rõ phạm vi đó.
- Mỗi project phải có README.md, AI_CONTEXT.md và PROJECT_STATE.md riêng.

## 3. Thứ tự tài liệu

Với mỗi task:
1. Đọc tệp này, README.md, PROJECTS.md và FACTORY_STATE.md.
2. Tra `FILE_MAP.md` để xác định tài liệu nguồn chuẩn phù hợp với loại thông tin cần đọc/sửa.
3. Đọc `ai-coordination/AI_WORKFLOW.md` và các quyết định đã duyệt có liên quan trong `ai-coordination/memory/`.
4. Đọc README.md, AI_CONTEXT.md và PROJECT_STATE.md của project được giao.
5. Chỉ đọc tài liệu kiến trúc, ADR, triển khai và kiểm thử liên quan tới task.
6. Xác minh repository, branch, commit nền và phạm vi chính xác trước khi chỉnh sửa.

Nếu chưa có project được giao, không tự giả định project và không sửa tệp project.

## 4. Phê duyệt của con người và an toàn Git

- Không ghi trực tiếp lên `main`.
- Dùng branch/worktree riêng cho task và tạo Pull Request.
- Không force-push, viết lại lịch sử dùng chung, auto-merge hoặc deploy nếu chưa được cho phép rõ ràng.
- Thay đổi toàn hệ thống, sử dụng dịch vụ trả phí và tác động ra bên ngoài cần cổng phê duyệt tương ứng.
- Tách thiết kế đề xuất khỏi yêu cầu đã duyệt.
- Dừng và hỏi Product Owner khi phạm vi, nguồn dữ liệu chuẩn hoặc ranh giới an toàn còn mơ hồ.

## 5. Bảo mật, quyền riêng tư và nội dung công khai

Vì repository này là Public:
- Chỉ commit tài liệu kỹ thuật/vận hành, trạng thái, kết quả và artifact đã được chọn lọc để công khai.
- Không commit API key, mật khẩu, token, private key, cookie, session, dữ liệu người dùng thật, nội dung backup thật hoặc thông tin cá nhân.
- Không commit thông tin cá nhân, nội dung trao đổi chưa được phép công bố, chỉ dẫn thử nghiệm chưa được duyệt, hoặc bản nháp chưa được Product Owner chấp thuận.
- Kho context hội thoại riêng là `IamLongLou/Luu-tru-phien-chat-AI-ChatGPT`; transcript ChatGPT hiện nằm dưới `conversations/chatgpt/telegram-backup/` (các mốc nguồn 05–20). Đây là repository Private, không phải nguồn mặc định mà agent trong repository Public được tự động truy cập hoặc sao chép. Chỉ dùng nội dung mà Product Owner cung cấp/cấp quyền rõ ràng; chỉ đưa bản tóm tắt/decision đã làm sạch lên Factory sau khi được phép.
- Tài liệu hướng dẫn, ví dụ và chỉ dẫn dùng chung chỉ được công bố sau khi đã được Product Owner chấp thuận và rà soát nội dung.
- Không coi `.gitignore` là biện pháp bảo vệ secret duy nhất.
- Không tắt Defender, Firewall, antivirus hoặc làm yếu bảo mật Windows.
- Không tự nâng quyền hoặc tự cấp thêm quyền cho Agent.
- Dùng dữ liệu giả lập cho kiểm thử, trừ khi kế hoạch kiểm thử an toàn riêng đã được duyệt.
- Chỉ đưa vào repository các tài liệu, quyết định và kết quả đã được phép công bố; không đưa dữ liệu nhạy cảm hoặc nội dung chưa được duyệt lên đây.

## 6. Chính sách tài nguyên và provider

- Ưu tiên suy luận model từ xa. Không chạy LLM cục bộ theo mặc định.
- Tuân thủ rate limit, quota, fair-use và điều khoản provider; không tìm cách lách giới hạn.
- Dành quota trả phí khan hiếm cho công việc khó hoặc có tác động lớn. Dùng trả phí dự phòng cần phê duyệt tương ứng.
- Giới hạn retry, concurrency, thời gian thực thi và tài nguyên máy.
- Không ghi credential hoặc payload có chứa secret vào log.

### AI Conversation — Tầng 2 (Web-tab first)
- Tầng 2 sử dụng AI Conversation; người dùng tự mở/đăng nhập và bind các tab Web AI làm participant.
- Provider pool khởi đầu: ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Một tab hợp lệ đã bind tương ứng một Web participant active; số participant thực tế phụ thuộc số tab đang mở/bind và còn khả dụng, không phải con số cố định.
- Nhiều tab cùng account không nhân quota. Không dùng tab để né rate limit, quota, CAPTCHA hoặc anti-abuse.
- API không phải channel mặc định; chỉ là bổ sung tùy chọn sau khi có approval, credential và xác minh quota/billing/data policy.
- Các tab Web không tự chia sẻ context; Manager chuyển có chọn lọc Project Context, Live Discussion và Work State, ghi nguồn chuyển tiếp và không gửi toàn bộ private transcript mặc định.
- Chỉ bind tab người dùng chủ động chọn; không lấy hoặc lưu password, cookie, token hay session secret. Quyền browser/extension phải tối thiểu và có thể revoke.
- Khi provider yêu cầu user action, giới hạn quota hoặc tab lỗi, đánh dấu status tương ứng; không tự xoay account hoặc tiếp tục gửi để vượt giới hạn.
- AI Debate là mode trong AI Conversation, có giới hạn vòng/concurrency/budget. AI không bỏ phiếu thay Product Owner.
- AI participant Tầng 2 không có quyền local execution/GitHub write mặc định; MEM-007 và approval gates ở các tầng sau vẫn giữ nguyên.

## 7. Kỹ thuật và bằng chứng

- Tuân theo kiến trúc và ADR của project được giao.
- Không tạo nguồn dữ liệu chuẩn trùng lặp cho code, UI, schema hoặc cấu hình.
- Rà soát diff và bằng chứng test thực tế; không suy luận rằng code hoạt động chỉ bằng cách đọc.
- Dùng chính xác các trạng thái PASS, FAIL, NOT_RUN, PREVIEW_ONLY và UNVERIFIED.
- Ghi commit SHA, lệnh, môi trường, kết quả và phát hiện chưa giải quyết.
- Giải thích các lựa chọn kỹ thuật quan trọng và phương án thay thế khi người dùng yêu cầu Engineering Learning Mode.

## 8. Quyền thực thi và ranh giới Tầng 4–5

Mọi hành động trên máy phải tuân theo MEM-007: **Workspace isolation, Gateway-only execution và Restricted GUI**.

### Tầng 4 — Local AI Engineering / Factory Platform Enablement
- Chỉ chuẩn bị, cài đặt, cấu hình và kiểm chứng môi trường/công cụ/hạ tầng cần thiết để Tầng 5 hoạt động.
- Có thể inventory host/OS/IDE/SDK/Git/build tools; cài/configure Paperclip, LangGraph, Integration Bridge, Agent Runtime, Provider/Model access, GitHub integration, storage/logging và security controls sau approval.
- Có thể chạy smoke test/readiness test trên synthetic/public workload để xác minh nền tảng.
- Đầu ra là Factory Operational Readiness Package: inventory, component/version manifest, config không chứa secret, runtime/provider status, security posture, test evidence, runbook, recovery/rollback và limits.
- **Không phát triển tính năng, sửa bug, xử lý backlog hoặc hoàn thiện source code của sản phẩm.** Công việc SDLC thuộc Tầng 5.

### Tầng 5 — AI Organization & Orchestrated Product Factory
- Paperclip quản lý tổ chức, Agent profile, reporting hierarchy, project/task, delegation, budget, approval và audit.
- LangGraph điều phối workflow đã được Product Owner duyệt: state, node/agent invocation, dependency, branch/parallelism, checkpoint, quality gate, rework và human-in-the-loop.
- Integration Bridge là thành phần cần thiết kế/PoC; không giả định có adapter native Paperclip–LangGraph.
- Agent Runtime thực thi; Provider/Model cung cấp suy luận; Tools cung cấp năng lực bên ngoài. Đây là các lớp riêng.
- Tầng 5 nhận Product Intake từ approved brief/decisions ở Tầng 2/GitHub và Builder Artifact tùy chọn từ Tầng 3; đồng thời cần Operational Readiness từ Tầng 4.
- SDLC workflow phải được nghiên cứu và Product Owner phê duyệt riêng; lựa chọn Paperclip + LangGraph không đồng nghĩa workflow SDLC đã chốt.

**Bảo vệ hệ thống:** không chạy Administrator mặc định; không tự gọi UAC; không tắt/gỡ Defender, Firewall hoặc antivirus; không truy cập toàn ổ đĩa; không xóa/sửa file ngoài workspace; không tự cấp quyền. Thay đổi PATH/JAVA_HOME, registry, service, driver, network hoặc cấu hình bảo mật cần approval riêng, tác động và rollback rõ ràng.

Gateway chưa triển khai; không mở L1–L3 trên máy thật trước khi có Gateway hoặc sandbox được kiểm chứng. Paperclip approval và LangGraph interrupt không thay thế OS-level isolation/Gateway. Git worktree không phải sandbox OS. Hết quota thì dừng hoặc chuyển sang provider đã allowlist; không tự bật billing hoặc né giới hạn.

## 9. Kỷ luật thay đổi

Trước khi thay đổi tài liệu dùng chung hoặc tài liệu project:
- Xác định ai sử dụng tài liệu và các liên kết tham chiếu tới nó.
- Cập nhật liên kết và hướng dẫn liên quan trong cùng thay đổi.
- Giữ nguyên bằng chứng lịch sử và trạng thái quyết định.
- Chỉ thêm quy tắc chung ở lớp Factory; yêu cầu sản phẩm chỉ thêm vào project tương ứng.
- Thực hiện thay đổi cấu trúc qua Pull Request để Product Owner xem xét.


## 10. Tận dụng trước, tự xây sau, hướng tới tự chủ

Nguyên tắc tối thượng khi phát triển Factory là ưu tiên dùng những gì đã có và đã giải quyết tốt vấn đề. Trình tự mặc định: Adopt (dùng) → Adapt (tích hợp/tùy biến mỏng) → Build (chỉ tự xây phần thiếu) → Own (từng bước làm chủ và duy trì khả năng thay thế).

Mục tiêu là tối ưu thời gian, tốc độ và công sức để dành nguồn lực cho nghiên cứu, học hỏi và hoàn thiện sản phẩm. Không tự viết lại framework, coding agent hoặc workflow engine phổ biến chỉ để sở hữu code riêng.

Tự chủ dài hạn không đồng nghĩa phải tự xây mọi thứ, tự huấn luyện model nền hoặc self-host tất cả. Tự chủ là hiểu và kiểm soát thành phần quan trọng, giữ quyền với dữ liệu/task state/chính sách, dùng interface/adapter có thể thay thế và có khả năng tự vận hành phần cốt lõi khi thực sự cần.

Chỉ tự xây khi có khoảng trống rõ ràng, yêu cầu đặc thù/bảo mật/kiểm soát không được đáp ứng, hoặc tổng chi phí tích hợp và bảo trì công cụ có sẵn lớn hơn chi phí giải pháp riêng. Không xây trước những thành phần chưa cần.


## 11. Mô tả file và comment trong source code

- Dùng `FILE_MAP.md` làm bản đồ chức năng các tài liệu Markdown; không suy ra chức năng file chỉ từ tên.
- README của mỗi thư mục phải giải thích ranh giới thư mục và dẫn đến tài liệu chi tiết, không sao chép nội dung của tài liệu con.
- Comment trong code phải nêu ý định, invariant, trade-off, side effect hoặc ràng buộc quan trọng; không chỉ lặp lại cú pháp. Khi code đổi, comment phải được rà soát cùng diff và test.


## 12. Ranh giới điều hành năm tầng và các dịch vụ xuyên suốt

- **Tầng 1 — Idea & SRC Research:** Product Owner bắt đầu với ChatGPT Web; ChatGPT gợi ý nguồn SRC; Product Owner chọn/tải nguồn và đưa lên NotebookLM nghiên cứu.
- **Tầng 2 — AI Advisory Council:** Product Owner chủ trì AI Conversation với ChatGPT, Gemini, DeepSeek và AI Web khác; đánh giá và duyệt kết luận. NotebookLM đối chiếu với SRC; approved brief/decision được ghi vào GitHub.
- **Tầng 3 — Builder:** Google AI Studio Build tạo scaffold/prototype/initial source khi cần; Product Owner review và đưa artifact lên GitHub.
- **Tầng 4 — Local AI Engineering / Factory Platform Enablement:** chỉ chuẩn bị, cài/configure, bảo mật và kiểm chứng môi trường/nền tảng để Tầng 5 hoạt động. Không hoàn thiện sản phẩm hoặc sửa backlog sản phẩm.
- **Tầng 5 — AI Organization Management & Orchestrated Product Factory:** Paperclip quản lý tổ chức/Agent/dự án/điều hành; LangGraph điều phối workflow/agent execution; Runtime thực thi; Bridge kết nối hai nền tảng. Tầng 5 phát triển và hoàn thiện sản phẩm sau khi nhận Product Intake đã duyệt và Operational Readiness đạt yêu cầu.
- **NotebookLM** là Knowledge & Memory Service xuyên tầng, không phải một tầng và không phải source of truth. Nó nghiên cứu SRC, đối chiếu kết luận và tra cứu tri thức được phép chia sẻ; không có quyền phê duyệt hoặc tự sửa GitHub.
- **GitHub** là System of Record cho approved brief/decisions, source, branch, commit, PR, Issues/Projects, Actions và evidence. Paperclip giữ trạng thái tổ chức/điều hành; task mapping với GitHub phải được thiết kế để tránh hai trạng thái xung đột.
- **Execution Security** là policy xuyên suốt: Workspace Isolation, Gateway-only Execution, Restricted GUI. Gateway chưa triển khai; không tuyên bố local agents đã có quyền thao tác hệ thống an toàn.
- Product Owner giữ quyền quyết định scope, thay đổi kiến trúc trọng yếu, quyền nhạy cảm, chi phí, merge/release/deploy và ngoại lệ rủi ro.



- **Tầng 1 — Khởi tạo ý tưởng và nghiên cứu SRC:** Product Owner bắt đầu trao đổi với ChatGPT Web; ChatGPT gợi ý nguồn SRC; người dùng tải/chọn nguồn và đưa lên NotebookLM để nghiên cứu; sau đó chuyển ý tưởng cùng bối cảnh sang Tầng 2.
- **Tầng 2 — Ban tham mưu AI:** Product Owner dùng AI Conversation tổ chức cuộc họp giữa ChatGPT, Gemini, DeepSeek và các AI Web khác; các AI phân tích/phản biện/tổng hợp; Product Owner đánh giá và duyệt. Kết quả đã duyệt được đưa NotebookLM đối chiếu với SRC; nếu chưa ổn thì quay lại Ban tham mưu; nếu ổn, ChatGPT hỗ trợ ghi approved brief/decision lên GitHub.
- **Tầng 3 — Builder:** Google AI Studio Build tạo scaffold/prototype/initial source khi cần; Product Owner review và đưa kết quả lên GitHub.
- **Tầng 4 — Local AI Engineering:** Product Owner trực tiếp giám sát coding agents trên máy. Baseline ưu tiên IntelliJ IDEA + Cline + Roo Code + Gemini Free; GitHub Copilot dự phòng; VS Code có thể dùng khi phù hợp. Agent có thể inventory/setup môi trường, cài công cụ, chạy build/test, phân tích lỗi và sửa code trong scope được cấp.
- **Tầng 5 — Orchestrated Product Factory:** blueprint đang thiết kế; dự kiến tiếp nhận Product Handover Package từ Tầng 4, kiểm tra DoR và điều phối các agent/phòng ban để hoàn thiện sản phẩm. Chưa triển khai.
- **NotebookLM** là Knowledge & Memory Service hỗ trợ xuyên suốt, không phải một tầng và không phải source of truth. Nó nghiên cứu SRC, đối chiếu kết luận và tra cứu tri thức được phép chia sẻ; không có quyền phê duyệt hoặc tự sửa GitHub.
- **GitHub** là System of Record cho approved brief/decisions, source, branch, commit, PR, Issues, Projects, Actions và evidence. Repository Public chỉ nhận nội dung đã được phép công khai; không tự động sao chép raw transcript private.
- **Execution Security** là policy xuyên suốt: Workspace Isolation, Gateway-only Execution, Restricted GUI. Gateway chưa triển khai; không tuyên bố local agents đã có quyền thao tác hệ thống an toàn.
- Product Owner giữ quyền quyết định scope, thay đổi kiến trúc trọng yếu, quyền nhạy cảm, chi phí, merge/release/deploy và ngoại lệ rủi ro.
