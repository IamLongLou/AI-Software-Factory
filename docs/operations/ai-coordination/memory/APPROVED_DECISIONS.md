# Các quyết định đã được chấp thuận — AI Software Factory

Chỉ các quyết định Product Owner đã chấp thuận rõ ràng mới được ghi tại đây. Ý tưởng đề xuất phải nằm ngoài tệp này cho đến khi được chấp thuận.

## MEM-003 — AI Software Factory là nguồn dữ liệu vận hành chuẩn

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:** Repository AI Software Factory là nguồn dữ liệu chuẩn cho triển khai và vận hành của AI Team. Lưu trạng thái hiện tại, quyết định đã duyệt, handoff, task, báo cáo test và tham chiếu commit/PR tại đây. Chỉ ghi thông tin kỹ thuật/vận hành đã được phép công bố.

## MEM-004 — Quy trình sản phẩm ba giai đoạn

**Trạng thái:** ĐÃ CHẤP THUẬN TẠI THỜI ĐIỂM BAN ĐẦU; TRÌNH TỰ VẬN HÀNH ĐÃ ĐƯỢC LÀM RÕ LẠI BỞI MEM-010.  
**Quyết định lịch sử:**
1. Người dùng + ChatGPT Web xác định sản phẩm, yêu cầu và phạm vi.
2. Google AI Studio tạo nền tảng ban đầu theo brief đã được duyệt và bàn giao qua GitHub intake cô lập.
3. Người dùng mở PowerShell Orchestrator và nêu mục tiêu tiếp theo; Orchestrator xác minh, phân rã, định tuyến, điều phối và báo cáo.

**Hiệu lực hiện tại:** đây không còn là pipeline bắt buộc ba giai đoạn. Theo MEM-010, Google AI Studio là builder tùy chọn; task có thể đi trực tiếp từ brief đã duyệt tới coding/research agent. Orchestrator chưa được lựa chọn hoặc triển khai; PowerShell không mặc định là nền tảng điều phối cuối cùng.

## MEM-005 — Quyền kiểm soát của con người và bảo vệ tài nguyên

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Quyết định:**
- Người dùng là Product Owner và người phê duyệt cuối cùng.
- Không ghi trực tiếp vào `main` chuẩn, không tự động merge/deploy và không thao tác Telegram thật khi chưa duyệt.
- Ưu tiên suy luận model từ xa; mặc định không chạy model cục bộ.
- Quy tắc lịch sử về một coding agent tại một thời điểm đã được làm rõ bởi MEM-010: cho phép chạy song song task độc lập trên worktree/workspace riêng, nhưng mỗi workspace/branch chỉ có một writer tại một thời điểm.
- Dành quota Codex cho công việc khó hoặc có tác động lớn.
- Không để lộ API key hoặc dữ liệu nhạy cảm trong log/artifact công khai.

## MEM-007 — Ranh giới kiểm soát Execution Gateway

**Trạng thái:** ĐÃ CHẤP THUẬN — chỉ giới hạn trong ba ranh giới dưới đây  
**Ngày:** 2026-11-30  
**Chấp thuận của Product Owner:** Người dùng đã chọn Workspace isolation, Gateway-only execution và Restricted GUI trong buổi thảo luận thiết kế.

**Quyết định:**
1. **Workspace isolation:** Agent chỉ được làm việc trong Workspace dự án/lần chạy được cấp quyền rõ ràng; không được truy cập tự do toàn bộ ổ đĩa.
2. **Gateway-only execution:** mọi hành động trên máy tính (CLI, filesystem, Git, package manager và GUI) phải đi qua Execution Gateway. Agent không được có đường thực thi riêng để vượt Gateway.
3. **Restricted GUI:** tự động hóa GUI chỉ trong ứng dụng/cửa sổ được cho phép rõ ràng; không mặc định cho phép điều khiển toàn bộ Desktop.

**Giới hạn phạm vi:** Chấp thuận này không phê duyệt toàn bộ đề xuất Execution Gateway v0.2, việc viết code, cơ chế bảo mật Windows, ngôn ngữ/framework triển khai, cài package hoặc bất kỳ thay đổi hệ thống Windows nào. Cơ chế kỹ thuật và policy chi tiết vẫn là đề xuất cho đến khi được rà soát và chấp thuận riêng.

**Hồ sơ quyết định:** `ai-coordination/memory/bridge-records/BRG-2026-11-30-execution-gateway-boundaries.md`

## MEM-008 — Factory Monorepo và cô lập project

**Trạng thái:** ĐÃ CHẤP THUẬN  
**Ngày:** 2026-11-30  
**Chấp thuận của Product Owner:** Người dùng đồng ý kế hoạch hợp nhất repository và yêu cầu tài liệu/quy định Factory dùng chung nằm ở root, còn Telegram và mọi project tương lai nằm trong thư mục `projects/` riêng.

**Quyết định:**
- `IamLongLou/AI-Software-Factory` là Factory monorepo bao trùm.
- Root và `ai-coordination/` chứa quản trị Factory, quy tắc, trạng thái, quy trình, mẫu biểu và bộ nhớ vận hành AI Team dùng chung.
- Mỗi sản phẩm/thử nghiệm nằm dưới `projects/<project-id>/`.
- Telegram Auto Backup là project đầu tiên tại `projects/telegram-auto-backup/`.
- Mã nguồn, dependency, build/scaffold, tài liệu, kiểm thử, task board và trạng thái riêng phải nằm trong thư mục project.
- Project tương lai phải đăng ký trong PROJECTS.md, không được đặt tệp đặc thù sản phẩm trực tiếp tại root.

**Giới hạn phạm vi:** Quyết định này chấp thuận ranh giới tổ chức monorepo. Không đồng nghĩa với việc thay đổi kiến trúc sản phẩm, bắt đầu Telegram Technical Spike, triển khai Orchestrator/Gateway hoặc tự động phê duyệt các thao tác merge khác.

**Triển khai di chuyển:** PR #4 đã merge vào `main`; merge commit `4353e18fd59646e8c43b4d0796c4382c94582601`.


## MEM-009 — YandexGPT là Cố vấn AI số 2

**Trạng thái:** ĐÃ CHẤP THUẬN ĐỊNH HƯỚNG / CHƯA TRIỂN KHAI  
**Ngày:** 2026-11-30  
**Chấp thuận của Product Owner:** Người dùng chọn kết hợp đánh giá độc lập và tranh biện; kích hoạt cả thủ công và tự động; GitHub là điểm kết nối và lưu dấu vết.

**Quyết định:**
- YandexGPT được bổ sung vào mô hình vai trò AI Software Factory với tư cách Cố vấn AI số 2.
- Một lượt review gồm hai giai đoạn logic: independent review trước (không được xem quan điểm ChatGPT), sau đó debate/counter-review khi có quan điểm ChatGPT.
- Hỗ trợ kích hoạt thủ công và tự động qua GitHub; triển khai ban đầu ưu tiên GitHub Actions.
- YandexGPT chỉ đọc context được cấp và xuất báo cáo. Không sửa source, không tạo commit, không merge và không deploy.
- GitHub lưu báo cáo, Debate Packet và tham chiếu PR/commit SHA để ChatGPT Web và Product Owner xem xét.
- Product Owner giữ quyền quyết định cuối cùng; ý kiến AI không phải biểu quyết hoặc phê duyệt.

**Giới hạn phạm vi:**
- Quyết định này chỉ duyệt vai trò và kiến trúc mục tiêu, không xác nhận đã có tài khoản Yandex Cloud, billing, model, API key, quota, GitHub Secrets hoặc workflow hoạt động.
- ChatGPT Web không tự động trở thành API endpoint. Giai đoạn đầu dùng human-in-the-loop qua GitHub để chuyển quan điểm ChatGPT sang vòng phản biện của YandexGPT.
- Tự động hóa tranh biện hai chiều cần OpenAI API/runtime riêng, được đánh giá và phê duyệt riêng.
- Việc tạo tài khoản, phát sinh chi phí, cấp credential và bật workflow thực tế cần yêu cầu triển khai tiếp theo.

**Tài liệu thiết kế:** ai-coordination/providers/YANDEXGPT_ADVISOR_DESIGN.md

**Làm rõ theo context hội thoại mới hơn (không sửa hoặc xóa quyết định lịch sử MEM-009):**
- Transcript ChatGPT riêng tư, đặc biệt phần (17), làm rõ yêu cầu rộng hơn cho **AI Advisor 02 dạng Web chat peer**: chất lượng/trải nghiệm ít nhất tương đương ChatGPT Web, dùng chung Project Context + Live Discussion + Work State, hoạt động độc lập/song song và có GitHub integration đủ sâu.
- Gemini Web được nêu là ứng viên ưu tiên để thử thực tế; Claude Web là ứng viên so sánh. Chưa có nhà cung cấp nào được Product Owner chốt thay cho yêu cầu Web peer này.
- Vì vậy, MEM-009 tiếp tục có hiệu lực cho **YandexGPT Independent API Reviewer** (blind review/debate qua GitHub), nhưng không được diễn giải rằng YandexGPT đã đáp ứng hoặc thay thế vai trò Web chat peer. Đây là hai capability khác nhau.


## MEM-010 — Định hướng Human-led Multi-Agent và Reuse-first

**Trạng thái:** ĐÃ CHẤP THUẬN Ở CẤP NGUYÊN TẮC; CÔNG NGHỆ CHƯA CHỐT  
**Ngày:** 2026-11-30

**Quyết định:**
- Factory là workbench phát triển phần mềm do con người chỉ huy, không phải hệ thống AI tự trị.
- Product Owner giữ quyền cuối cùng về mục tiêu, phạm vi, ngân sách, quyền thực thi, merge và release.
- Kết hợp nhiều AI cố vấn/coding agent khi có lợi; vai trò logic không gắn cứng với provider/model.
- Mục tiêu kép là tăng tốc hoàn thiện sản phẩm và tích lũy kiến thức/phương pháp; học hỏi là ưu tiên tối thượng.
- Free-first phân biệt Chat AI Web, coding CLI/subscription và Provider API; không coi quota web là API credit, không né giới hạn.
- Reuse-first: ưu tiên framework, coding agent và dự án mã nguồn mở phù hợp trước khi tự xây.
- Google AI Studio Build là builder tùy chọn.
- Task Continuity là tiêu chí kiến trúc ưu tiên hàng đầu. Cho phép song song trên worktree riêng; mỗi workspace/branch chỉ có một writer.

**Chưa quyết định:** Orchestrator, workflow engine, provider/runtime mapping, concurrency limit và cloud/local worker topology.

**Giới hạn:** MEM-010 không phê duyệt cài đặt, tạo API key, phát sinh chi phí, thay đổi Windows, triển khai Orchestrator/Gateway hoặc auto-merge/deploy.


### Làm rõ thêm MEM-010 — Tận dụng trước, tự xây sau, hướng tới tự chủ

Thứ tự ưu tiên áp dụng là **Adopt → Adapt → Build → Own**:
- Ưu tiên sử dụng giải pháp đã có và đã chứng minh phù hợp.
- Tích hợp bằng cấu hình, adapter hoặc plugin mỏng trước khi tự viết hệ thống riêng.
- Chỉ tự xây phần còn thiếu khi có khoảng trống/yêu cầu đặc thù rõ ràng và có so sánh chi phí vòng đời.
- Từng bước làm chủ dữ liệu, task state, policy, interface và khả năng thay thế/tự vận hành thành phần cốt lõi.

Tự chủ không đồng nghĩa tự viết lại mọi framework, huấn luyện model nền hoặc self-host tất cả. Không xây trước những gì chưa cần; ưu tiên thời gian cho sản phẩm, nghiên cứu và học hỏi.


## MEM-011 — Baseline công cụ ban đầu và Orchestrator mỏng

**Trạng thái:** ĐÃ CHẤP THUẬN CÁC QUYẾT ĐỊNH NỀN TẢNG; CHI TIẾT TỔ CHỨC/ORCHESTRATOR LÀ BLUEPRINT CẦN PoC  
**Ngày:** 2026-11-30

**Các quyết định được Product Owner chấp thuận:**
1. Tầng thực thi ban đầu sử dụng GitHub Copilot trong IntelliJ; không tự xây coding agent riêng.
2. Ưu tiên JetBrains Air và công cụ có sẵn để quản lý phiên agent; chỉ xây thêm khi thiếu khả năng điều phối đã được kiểm chứng.
3. GitHub Issues/Projects là nguồn chuẩn quản lý công việc và trạng thái; không tạo task database riêng ngay từ đầu.
4. GitHub Actions đảm nhiệm automation và quality gates; không dựng CI/CD server riêng khi chưa cần.
5. Orchestrator ban đầu là lớp điều phối mỏng; không xây multi-agent platform phức tạp ngay.
6. Không phát sinh API billing hoặc chi phí ngoài phê duyệt; mặc định chặn khoản chi ngoài kế hoạch.

**Định hướng triển khai:** bắt đầu bằng GitHub + Air + Copilot + Actions; orchestration thủ công/configuration-first. Chỉ xây thin CLI/script khi có bottleneck lặp lại, đo được: handoff, routing, quota, worktree, recovery hoặc reporting. NotebookLM là công cụ nghiên cứu bổ trợ; GitHub vẫn là nguồn chuẩn. Gehihi 01/Gemini API đã từng thử gọi REST thành công; DeepSeek, Groq, Z.ai/GLM Flash, Cloudflare Workers AI, Cohere Trial, Qwen, Mistral, Cerebras, OpenRouter, NVIDIA NIM, SambaNova, Hugging Face Inference, SiliconFlow và Ollama Cloud chỉ là ứng viên đánh giá. Paperclip, Armada, OpenHands SDK, LangGraph, Temporal, MetaGPT, ChatDev, LiteLLM và OmniRoute vẫn là ứng viên nghiên cứu, chưa cài.

**Giới hạn quan trọng:** MEM-007 (Workspace isolation, Gateway-only execution, Restricted GUI) vẫn có hiệu lực. Chọn Copilot/Air không cho phép agent bypass Execution Gateway. Air local run/worktree không tự tạo sandbox bảo mật OS; PoC chỉ plan/read-only hoặc workspace thử nghiệm giới hạn cho tới khi Gateway tương thích được triển khai và kiểm chứng. Air cloud run và tính năng theo gói không được coi là miễn phí nếu chưa xác minh entitlement/chi phí.

**Không phê duyệt:** cài công cụ, tạo API key, bật billing, thay đổi Windows, triển khai Gateway, auto-merge/release/deploy.

**Blueprint:** docs/factory/ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md. Phòng ban, logical modules, DoR/DoD, KPI và provider-role mapping trong blueprint là đề xuất thiết kế; cần PoC và Product Owner review trước triển khai.


## MEM-012 — [LỊCH SỬ] Kiến trúc bốn tầng và Controlled Local Engineering Execution

> Quyết định lịch sử; thứ tự tầng hiện hành được MEM-015 thay thế.

**Trạng thái:** ĐÃ CHẤP THUẬN ĐỊNH HƯỚNG VÀ PHẠM VI PoC; TRIỂN KHAI KỸ THUẬT CÒN CHỜ APPROVAL GATE RIÊNG  
**Ngày:** 2026-11-30

**Quyết định của Product Owner:**

1. Factory sử dụng kiến trúc bốn tầng:
   - **Tầng 1 — Human Command & AI Advisory:** người dùng/Commander/Product Owner + ChatGPT Advisor 01 + YandexGPT Advisor 02 theo thiết kế.
   - **Tầng 2 — Builder (optional):** Google AI Studio Build hoặc công cụ tương đương khi cần scaffold/prototype; đầu ra qua intake riêng với branch và commit rõ ràng.
   - **Tầng 3 — Local Engineering Execution:** IntelliJ IDEA + Cline + Roo Code + Gemini Free; GitHub Copilot là phương án dự phòng.
   - **Tầng 4 — Work Management, CI & Quality:** GitHub Issues + Projects + Pull Requests + Actions.
2. Orchestrator là lớp điều phối mỏng chạy ngang các tầng, không phải tầng riêng và không phải chỉ thị xây multi-agent platform lớn.
3. Cline và Roo Code cùng nằm trong PoC để so sánh bằng benchmark chung; không để hai agent cùng ghi vào một workspace/branch.
4. Gemini Free là nguồn model ưu tiên; quota không vô hạn. Model ID, auth, quota/rate limit, terms và data policy phải xác minh. Chưa tạo API key.
5. GitHub Copilot được giữ làm phương án dự phòng; entitlement, quota và Gateway compliance phải xác minh.
6. JetBrains Air không phải thành phần bắt buộc của Tầng 3 hiện tại; có thể đánh giá lại sau nếu có lợi ích được chứng minh.
7. **Mục tiêu thực thi:** agent trực tiếp kiểm tra môi trường, lập kế hoạch, cài/cấu hình công cụ được giao, thao tác file trong workspace, chạy PowerShell/terminal/build/test, phân tích log, sửa lỗi và xác minh kết quả. Người dùng giám sát, quản lý, quyết định và phê duyệt; AI không chỉ đưa hướng dẫn để người dùng tự làm lại.
8. Phân quyền L0 Inspect, L1 Workspace write, L2 Execute lệnh allowlist, L3 System changes. Cài công cụ hệ thống như JDK 21, plugin, PATH/JAVA_HOME hoặc cấu hình Windows thuộc L3 và cần approval riêng theo scope, nguồn, phiên bản, side effect và rollback.
9. MEM-007 tiếp tục bắt buộc: Workspace isolation, Gateway-only execution và Restricted GUI. Agent không được có đường CLI/filesystem/Git/package manager/GUI riêng để bypass Gateway; không tự nâng quyền, tắt Defender/Firewall/antivirus hoặc truy cập tự do toàn ổ đĩa.
10. Product Owner giữ quyền duyệt mục tiêu, scope, quyền, chi phí, ngoại lệ và kết quả; không auto-merge, auto-release hoặc auto-deploy. GitHub Issues/Projects/PR/Actions tiếp tục là nền tảng work management và quality.

**Hiệu lực đối với MEM-011:** MEM-011 được giữ nguyên như hồ sơ lịch sử của baseline ban đầu. MEM-012 thay thế lựa chọn Tầng 3 đang áp dụng: Cline + Roo Code + Gemini Free, Copilot dự phòng; JetBrains Air không còn là thành phần mặc định. Các nguyên tắc còn tương thích của MEM-011 vẫn có hiệu lực, gồm GitHub Issues/Projects, GitHub Actions, Orchestrator mỏng và không phát sinh chi phí ngoài phê duyệt.

**Điều kiện triển khai và giới hạn:**
- Không xác nhận Cline/Roo Code/Copilot đã cài, plugin đã qua kiểm tra provenance, API key đã có, model/quota đã xác minh hoặc PoC đã thành công.
- Execution Gateway chưa triển khai. Không mở L1–L3 cho agent trên máy thật trước khi có đường thực thi tuân thủ MEM-007 được kiểm chứng. Nếu plugin không hỗ trợ Gateway-only execution thì tắt tool trực tiếp hoặc dùng disposable sandbox có ranh giới được thực thi kỹ thuật.
- Không tạo API key, bật billing, mua subscription, thay đổi Windows hoặc triển khai Gateway chỉ bởi quyết định kiến trúc này; từng hoạt động cần approval theo phạm vi.
- PoC ưu tiên inventory, provenance/compatibility, synthetic project, benchmark, bypass/security tests, recovery và evidence. Sau khi Gateway đạt, mới mở dần L1–L3 theo approval.
- Việc chấp thuận kiến trúc Factory không phê duyệt bắt đầu Telegram Technical Spike.

**Tài liệu kiến trúc chuẩn:** `docs/factory/FACTORY_ARCHITECTURE.md`  
**Blueprint phòng ban/logical modules:** `docs/factory/ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md`  
**Nguồn trạng thái công cụ/provider:** `docs/factory/TOOLING_LANDSCAPE.md`


## MEM-013 — [LỊCH SỬ] AI Conversation Web-tab first (hiện là Tầng 2 theo MEM-015)

> Nội dung thiết kế Web-tab first vẫn có hiệu lực; chỉ số tầng cũ đã được MEM-015 cập nhật.

**Trạng thái:** ĐÃ CHẤP THUẬN THIẾT KẾ; TRIỂN KHAI CÔNG CỤ/TAB CONNECTOR CÒN CHỜ DISCOVER, EVALUATE VÀ APPROVAL RIÊNG  
**Ngày:** 2026-11-30

**Quyết định của Product Owner:**

1. Tầng 1 sử dụng AI Conversation làm không gian giao tiếp trung tâm theo mô hình Web-tab first. Người dùng tự mở/đăng nhập và bind các tab Web AI; AI Conversation Manager điều phối tab, participant, context, lượt nói, phản biện và lịch sử.
2. Provider pool khởi đầu gồm ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Pool là danh sách provider hỗ trợ về thiết kế, không phải yêu cầu luôn mở đủ tab hoặc xác nhận connector đã hoạt động.
3. Một tab Web hợp lệ được bind tương ứng một participant Web active. Số AI active trong room phụ thuộc số tab hợp lệ người dùng mở/bind và còn khả dụng; không có giới hạn kiến trúc cứng ở 3 hoặc 5.
4. Nhiều tab cùng account không nhân quota hoặc tạo thêm entitlement. Tab đóng, hết phiên, lỗi hoặc bị provider giới hạn phải chuyển unavailable/disconnected; không dùng tab/account để né rate limit, quota, CAPTCHA hoặc anti-abuse.
5. Các mode gồm Direct Chat, Broadcast, Sequential, Mention/Ask, Roundtable, Debate và Synthesis. AI Debate là mode bên trong room, không phải tên thay thế AI Conversation.
6. Các tab Web không tự chia sẻ hội thoại. Manager chuyển có chọn lọc Project Context, Live Discussion và Work State; giữ nguồn gốc message và tuân thủ data policy. Repository transcript Private không được tự động chia sẻ.
7. Web-tab mode là mặc định. API là channel bổ sung tùy chọn trong tương lai, chỉ sau approval/credential/quota/billing/data-policy review; không tự tạo key hoặc bật billing. ChatGPT Web subscription và OpenAI API là hai kênh/hạn mức riêng.
8. Browser automation/extension chỉ thao tác tab mà người dùng chủ động bind và chỉ khi phương thức đó được provider cho phép; không lấy password/cookie/session token, không scrape private endpoint và không bypass CAPTCHA/rate limits. Khi không thể tự động hóa hợp lệ, dùng human-mediated handoff.
9. Product Owner có thể tham gia, ngắt lời, pause/stop và giữ quyền quyết định cuối cùng. Không dùng majority vote; AI không có quyền local execution/GitHub write mặc định.
10. YandexGPT theo MEM-009 tiếp tục là Independent API Reviewer riêng. MEM-012 vẫn có hiệu lực đối với baseline Tầng 3, Tầng 2, Tầng 4, Orchestrator ngang và MEM-007; mô tả cũ về thành phần Tầng 1 được làm rõ/thay thế bởi MEM-013.

**Không phê duyệt:** triển khai ứng dụng/extension, browser automation chưa kiểm chứng, API key/credential, billing/subscription, thay đổi Windows, triển khai Gateway hoặc cấp quyền thực thi cho participant.

**Tài liệu thiết kế chuẩn:** TIER_1_AI_CONVERSATION.md  
**Kiến trúc tổng thể:** docs/factory/FACTORY_ARCHITECTURE.md  
**Danh mục công cụ/provider:** docs/factory/TOOLING_LANDSCAPE.md


## MEM-014 — [ĐÃ ĐƯỢC MEM-015 THAY THẾ] Human-led Tầng 1–3 và Orchestrated Product Factory tại Tầng 4

> Lưu hồ sơ lịch sử. Thứ tự tầng và vị trí Orchestrator hiện hành được MEM-015 thay thế.

**Trạng thái:** ĐÃ CHẤP THUẬN ĐỊNH HƯỚNG KIẾN TRÚC; ORCHESTRATOR VÀ CÁC PHÒNG BAN TẦNG 4 CHƯA TRIỂN KHAI  
**Ngày:** 2026-11-30

**Quyết định của Product Owner:**

1. Factory vận hành theo mô hình bốn tầng tuần tự với ranh giới điều hành rõ ràng: Product Owner trực tiếp quản lý Tầng 1, Tầng 2 và Tầng 3; Orchestrator điều hành quy trình ở Tầng 4.
2. **Tầng 1 — Ban tham mưu AI:** Product Owner trực tiếp nêu vấn đề, điều hành AI Conversation, tổ chức phản biện, xem xét kết luận và phê duyệt brief/decision.
3. **Tầng 2 — Builder (optional):** Product Owner chủ động sử dụng Google AI Studio Build hoặc công cụ tương đương để tạo scaffold/prototype khi cần; tự kiểm tra và quyết định bàn giao.
4. **Tầng 3 — Local Engineering Execution:** Product Owner trực tiếp quản lý IDE/coding agents, scope, workspace và approval; chuẩn bị mã nguồn/nền tảng kỹ thuật để bàn giao.
5. **Cổng chuyển giao:** Tầng 3 tạo Product Handover Package gồm brief/scope đã duyệt, repository/branch/commit, source và hướng dẫn build/run, trạng thái chức năng, kiến trúc/contract, backlog, acceptance criteria, test/evidence, known issues, rủi ro và câu hỏi mở. Orchestrator kiểm tra Definition of Ready; nếu chưa đạt thì yêu cầu bổ sung, không tự suy diễn.
6. **Tầng 4 — Orchestrated Product Factory:** Orchestrator tiếp nhận handover đạt DoR, phân tích gap, lập kế hoạch hoàn thiện sản phẩm, gọi các agent/phòng ban chức năng, tạo Project Squad theo nhu cầu, điều phối engineering, QA, security, DevOps/SRE, documentation, integration và release readiness.
7. Orchestrator chỉ điều phối trong scope, policy, quyền và ngân sách đã được duyệt. Product Owner vẫn quyết định thay đổi scope/kiến trúc trọng yếu, quyền nhạy cảm, chi phí ngoài kế hoạch, merge/release/deploy và ngoại lệ rủi ro.
8. GitHub Issues/Projects/Git/PR/Actions là nền tảng system-of-record, task management, source control, automation và quality evidence của Tầng 4; GitHub không đồng nghĩa với Orchestrator.
9. Execution Security theo MEM-007 tiếp tục là ràng buộc xuyên suốt mọi hoạt động thực thi; Gateway chưa triển khai và không được mở quyền L1–L3 trên máy thật trước khi có đường thực thi tuân thủ hoặc sandbox được kiểm chứng.
10. MEM-014 làm rõ và thay thế cách diễn giải trước đây rằng Orchestrator là lớp điều phối ngang điều khiển Tầng 1–4. Các module Orchestrator trong blueprint được hiểu là năng lực phục vụ Tầng 4; AI Conversation Tầng 1 và công cụ Tầng 2–3 không phải worker do Orchestrator tiếp quản trước handover.

**Không phê duyệt:** triển khai Orchestrator, agent registry, phòng ban/agent, workflow tự động, framework cụ thể, cấp quyền thực thi mới, billing/subscription, auto-merge, auto-release hoặc auto-deploy.

**Tài liệu chuẩn:** [FACTORY_ARCHITECTURE.md](../../docs/factory/FACTORY_ARCHITECTURE.md), [OPERATING_MODEL.md](../../docs/factory/OPERATING_MODEL.md), [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](../../docs/factory/ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md), [FACTORY_STATE.md](../../FACTORY_STATE.md).


## MEM-015 — Quy trình năm tầng: ChatGPT research → AI Advisory → Builder → Local Engineering → Product Factory

**Trạng thái:** ĐÃ CHẤP THUẬN ĐỊNH HƯỚNG VẬN HÀNH; TẦNG 5 ĐANG THIẾT KẾ  
**Ngày:** 2026-11-30

**Quyết định của Product Owner được làm rõ trong phiên này:**

1. **Tầng 1 — Khởi tạo ý tưởng và nghiên cứu SRC:** bắt đầu bằng trao đổi với ChatGPT Web; ChatGPT gợi ý nguồn SRC; Product Owner tải/chọn nguồn và đưa lên NotebookLM để nghiên cứu; sau đó chuyển ý tưởng và bối cảnh nghiên cứu sang Tầng 2.
2. **Tầng 2 — Ban tham mưu AI:** dùng AI Conversation tổ chức họp giữa ChatGPT, Gemini, DeepSeek và các AI Web khác. Các AI phân tích, tranh luận, phản biện và tổng hợp; Product Owner đánh giá, chỉnh sửa và duyệt.
3. Sau khi duyệt, lưu báo cáo/kết luận phù hợp và đưa kết quả vào NotebookLM để đối chiếu với nguồn SRC. Nếu có mâu thuẫn/thiếu bằng chứng thì quay lại Ban tham mưu; nếu ổn, ChatGPT hỗ trợ đưa approved brief/decision lên GitHub.
4. **Tầng 3 — Builder:** dùng Google AI Studio Build để tạo nền móng, scaffold, prototype hoặc một phần source code khi cần; Product Owner review và đẩy kết quả lên GitHub.
5. **Tầng 4 — Local AI Engineering:** dùng coding agents chạy trong IDE trên máy tính để inventory/setup môi trường, cài công cụ, build/test, chẩn đoán lỗi và hỗ trợ phát triển code. Baseline ưu tiên IntelliJ IDEA + Cline + Roo Code + Gemini Free; GitHub Copilot dự phòng; VS Code có thể dùng khi phù hợp. Product Owner giám sát và cấp quyền.
6. **Tầng 5 — Orchestrated Product Factory:** là kiến trúc mục tiêu đang thiết kế, dự kiến nhận Product Handover Package từ Tầng 4 và điều phối agent/phòng ban để hoàn thiện sản phẩm. Chưa triển khai.
7. **NotebookLM không phải tầng:** là Knowledge & Memory Service hỗ trợ nghiên cứu SRC, đối chiếu kết luận và tra cứu tri thức xuyên suốt. Không có quyền phê duyệt và không thay thế GitHub.
8. **GitHub không phải tầng:** là System of Record cho brief/decision đã duyệt, source, branch, commit, PR và evidence.
9. **Execution Security** tiếp tục là policy xuyên suốt: Workspace Isolation, Gateway-only Execution, Restricted GUI. Không được cho rằng Gateway đã triển khai hoặc agents có quyền hệ thống mặc định.
10. MEM-015 thay thế cách đánh số/diễn giải bốn tầng tại MEM-014. Các nguyên tắc human oversight, Product Handover, GitHub system-of-record, không auto-merge/release/deploy và bảo mật đã nêu trong MEM-014 vẫn có hiệu lực nếu không mâu thuẫn với thứ tự tầng mới. Orchestrator blueprint được chuyển thành Tầng 5.

**Không phê duyệt:** cài đặt công cụ, tạo credential/API key, bật billing, cấp quyền local execution, triển khai Gateway, Orchestrator, agent registry, phòng ban hoặc workflow tự động.

**Tài liệu chuẩn:** [FACTORY_ARCHITECTURE.md](../../docs/factory/FACTORY_ARCHITECTURE.md), [OPERATING_MODEL.md](../../docs/factory/OPERATING_MODEL.md), [FACTORY_STATE.md](../../FACTORY_STATE.md), [AI_CONTEXT.md](../../AI_CONTEXT.md).



## MEM-016 — Tầng 4 chỉ chuẩn bị nền tảng; Tầng 5 chọn Paperclip + LangGraph

**Trạng thái:** ĐÃ ĐƯỢC PRODUCT OWNER CHẤP THUẬN  
**Ngày:** 2026-11-30  
**Phạm vi:** Làm rõ ranh giới Tầng 4/Tầng 5 và lựa chọn kiến trúc nền tảng Tầng 5.

**Quyết định của Product Owner:**

1. **Tầng 4 — Local AI Engineering / Factory Platform Enablement** chỉ chịu trách nhiệm kiểm kê, chuẩn bị, cài đặt, cấu hình, bảo mật và kiểm chứng môi trường/công cụ/hạ tầng cần thiết để Tầng 5 hoạt động.
2. Tầng 4 có thể chuẩn bị Paperclip, LangGraph, Integration Bridge, Agent Runtime, Provider/Model access, GitHub integration, storage/logging, Gateway/sandbox và các dependency đã được duyệt.
3. Tầng 4 không nhận backlog sản phẩm, không phát triển tính năng, không sửa bug và không chịu trách nhiệm hoàn thiện source code sản phẩm.
4. Đầu ra Tầng 4 → Tầng 5 là **Factory Operational Readiness Package / Operational Readiness Handover**, gồm inventory, component/version manifest, cấu hình không chứa secret, runtime/provider readiness, security posture, test evidence, runbook, recovery/rollback và giới hạn. Đây là bàn giao nền tảng, không phải bàn giao sản phẩm.
5. Tầng 5 nhận **Product Intake** từ approved brief/decisions ở Tầng 2/GitHub và Builder Artifact tùy chọn từ Tầng 3; đồng thời chỉ thực thi khi Operational Readiness phù hợp đã đạt gate.
6. **Paperclip được chọn làm AI Organization Control Plane:** quản lý company/org chart, chức danh/Agent profile, reporting hierarchy, project/task assignment, delegation, budget, approval và audit.
7. **LangGraph được chọn làm Workflow & Agent Orchestration:** điều phối graph/state, Agent/node calls, dependency, branching/parallelism, checkpoint/resume, quality gate, rework và human-in-the-loop.
8. Paperclip và LangGraph có trách nhiệm bổ sung, không thay thế nhau. Integration Bridge, Agent Runtime, Provider/Model, Tool và Execution Security là các lớp riêng; khả năng tích hợp phải qua PoC.
9. Không giả định có Paperclip–LangGraph adapter native. Chưa chốt SDLC workflow, runtime cuối cùng, task-state mapping với GitHub, Gateway/sandbox hoặc cơ chế triển khai cụ thể.
10. GitHub tiếp tục là System of Record cho approved brief/decisions, source, branch/commit, PR và evidence. Trạng thái tổ chức thuộc Paperclip; workflow-run state thuộc LangGraph. Mapping task với GitHub phải được thiết kế để không tạo hai nguồn trạng thái xung đột.
11. Product Owner giữ quyền duyệt scope/architecture, tuyển hoặc thay đổi Agent nhạy cảm, quyền, ngân sách, provider/billing, merge/release/deploy và ngoại lệ rủi ro.
12. MEM-016 làm rõ và thay thế các phần mâu thuẫn tại MEM-015 về nhiệm vụ Tầng 4 và loại bàn giao Tầng 4 → Tầng 5. Các nội dung MEM-015 khác tiếp tục có hiệu lực nếu không mâu thuẫn với MEM-016.

**Không phê duyệt:** cài đặt/triển khai Paperclip hoặc LangGraph, xây Bridge, tạo Agent hàng loạt, bật billing, tạo API key, mở quyền thực thi, triển khai Gateway/sandbox hoặc tự chọn SDLC workflow. Các việc này cần PoC/approval riêng.

**Tài liệu chuẩn:** [FACTORY_ARCHITECTURE.md](../../docs/factory/FACTORY_ARCHITECTURE.md), [OPERATING_MODEL.md](../../docs/factory/OPERATING_MODEL.md), [TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md](../../docs/factory/TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md), [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](../../docs/factory/ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md), [TOOLING_LANDSCAPE.md](../../docs/factory/TOOLING_LANDSCAPE.md), [FACTORY_STATE.md](../../FACTORY_STATE.md).



## MEM-017 — Hoàn thiện khung kiến trúc Tầng 5: AI Agent Organization & SDLC Execution

**Trạng thái:** ĐÃ ĐƯỢC PRODUCT OWNER CHẤP THUẬN Ở CẤP KIẾN TRÚC TỔNG THỂ  
**Ngày:** 2026-11-30  
**Phạm vi:** Chuẩn hóa các thành phần và năng lực của Tầng 5; chuyển từ kiến trúc khung sang giai đoạn thiết kế chi tiết.

**Quyết định của Product Owner:**

1. Kiến trúc tổng thể Tầng 5 đã hình thành đủ để chuyển sang thiết kế chi tiết. Không cần tiếp tục tìm một phần mềm quản lý trung tâm khác chỉ để lấp chỗ trống trong mô hình Paperclip + LangGraph hiện tại.
2. **Paperclip — AI Company Management / Organization Control Plane:** quản lý company, CEO/Manager, phòng ban, Agent profiles, chức danh/trách nhiệm, reporting hierarchy, project/task, delegation, budget, approval và audit.
3. **LangGraph — SDLC Orchestration:** điều phối workflow/state, Agent/node invocation, dependency, branching/parallel execution, checkpoint/resume, quality gate, rework loop, escalation và human-in-the-loop.
4. **Agent Workforce:** pool nhân sự AI chuyên môn theo Product/BA, Architecture, Development, Testing/QA, Security, DevOps/SRE và Documentation/Delivery. Vai trò logic được xác định ở cấp kiến trúc; Agent instance cụ thể chưa khảo sát/chọn hết.
5. **Runtime & AI Access:** tách Agent Runtime (CLI/SDK/adapters/tools), Model Providers và năng lực AI Provider Access Gateway/Router. Gemini, Qwen, DeepSeek, Kimi và provider khác là pool khảo sát; provider/model/runtime/quota cụ thể chưa chốt.
6. **AI Provider Access Gateway/Router:** nhu cầu kiến trúc gồm source selection/routing, allowlist, fallback, usage/quota signal, concurrency và cost policy. Giải pháp cụ thể chưa chọn. Không được giả định Gateway/Router có thể đọc hoặc hợp nhất quota của mọi Web account hay CLI account; chỉ áp dụng kiểm soát chính xác khi provider/access mode hỗ trợ.
7. **QA + Quality Gates:** năng lực Quality Assurance/Governance xuyên SDLC, bao gồm review, test, security/privacy/license checks, evidence, defect/rework, DoR/DoD và escalation. Tiêu chí và gate sequence cụ thể chờ SDLC design.
8. **Product Delivery:** năng lực nghiệm thu, release readiness, packaging, release notes, documentation/runbook, handover và rollback. Product Owner/người có thẩm quyền giữ quyền quyết định acceptance, merge, release, deploy và production handover.
9. Ba năng lực xuyên suốt là **Human-in-the-loop**, **Governance & Observability**, và **Quota & Resource Management**; áp dụng xuyên Paperclip, LangGraph, Workforce, Runtime/AI Access, QA và Product Delivery.
10. Phân biệt **Execution Gateway/Security Gateway** theo MEM-007 (bảo vệ filesystem/CLI/Git/package manager/GUI) với **AI Provider Access Gateway/Router** (truy cập/routing model). Hai chức năng không thay thế nhau.
11. Khung kiến trúc này đủ để đi vào thiết kế chi tiết, nhưng không xác nhận các thành phần đã cài đặt/tích hợp/vận hành. Integration Bridge, Runtime, Provider/Model, Gateway/Router implementation, quota, Agent cụ thể, QA policy và Product Delivery flow cần khảo sát/PoC.
12. SDLC workflow cụ thể vẫn là quyết định riêng của Product Owner. Việc chọn LangGraph không có nghĩa quy trình SDLC đã chốt.
13. Giữ nguyên ranh giới hiện hành: Tầng 4 chuẩn bị/cài đặt/cấu hình/bảo mật/kiểm chứng nền tảng để Tầng 5 hoạt động; Tầng 4 không phát triển tính năng, sửa bug hoặc hoàn thiện sản phẩm. Tầng 5 tiếp nhận Product Intake từ Tầng 2/GitHub và Builder Artifact tùy chọn từ Tầng 3 cùng Operational Readiness từ Tầng 4.
14. Product Owner giữ quyền quyết định cuối cùng về scope/architecture, Agent permission, provider/billing, risk exception, acceptance, merge, release và deploy. Không auto-merge/release/deploy.

**Không phê duyệt:** chọn Agent instance cụ thể, chọn Runtime/Provider/Model cuối cùng, tạo API key, bật billing, chốt quota, chọn Gateway/Router implementation, xây Integration Bridge, tự chọn SDLC workflow, triển khai production, mở quyền thực thi hoặc thay đổi Windows. Các nội dung này cần thiết kế/PoC/approval riêng.

**Tài liệu chuẩn:** [FACTORY_ARCHITECTURE.md](../../docs/factory/FACTORY_ARCHITECTURE.md), [TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md](../../docs/factory/TIER_5_PAPERCLIP_LANGGRAPH_DESIGN.md), [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](../../docs/factory/ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md), [TOOLING_LANDSCAPE.md](../../docs/factory/TOOLING_LANDSCAPE.md), [OPERATING_MODEL.md](../../docs/factory/OPERATING_MODEL.md), [FACTORY_STATE.md](../../FACTORY_STATE.md).


## MEM-018 — NotebookLM SRC Evidence Pack được giao cho AI Council ở Round 3

**Trạng thái:** ĐÃ ĐƯỢC PRODUCT OWNER CHẤP THUẬN LUỒNG VẬN HÀNH; EXTENSION END-TO-END CÒN CẦN PoC  
**Ngày:** 2026-12-01  
**Phạm vi:** Hai prompt Tầng 1–2 và cách sử dụng AI Conversation.

**Quyết định của Product Owner:**

1. Chatbot tạo đồng thời đúng hai prompt từ một Research Contract/Research ID: **P1 — NotebookLM SRC Evidence Discovery** và **P2 — AI Council Debate & Evidence Review**.
2. PO chạy P1 trước. NotebookLM đóng vai trò Research Evidence Assistant: tìm SRC, trích xuất evidence, lập Source Register, Claim–Evidence Map, Conflicts & Gaps và Handoff Notes. NotebookLM không viết proposal, chọn kiến trúc, xếp hạng hoặc đưa kết luận/khuyến nghị cuối thay hội đồng.
3. P2 được đặt trong **Conversation Topic**. SRC Evidence Pack do P1 tạo, sau khi PO kiểm tra, được đặt toàn bộ vào **Message to agents during the conversation**. Message được chuẩn bị trước khi bắt đầu session và cấu hình delivery ở Round 3.
4. AI Conversation cấu hình **Rounds = 4**; mỗi AI trả lời một lượt trong mỗi round, sau đó có **Final Summary Round riêng**. Round 1–2 hình thành nhận định và cross-review trước khi nhận SRC; Round 3 kiểm chứng Evidence Pack; Round 4 rebuttal/revision.
5. Participants hiện tại: **ChatGPT** (Lead Analyst), **DeepSeek** (Critical Reviewer), **Grok** (Independent Challenger), **Qwen** (Technical Reviewer). **Gemini Web** là Summarizer-only, không tham gia debate. **NotebookLM** là công cụ P1, không đồng nhất với Gemini Web.
6. Final Summary do Gemini Web tổng hợp, phải giữ evidence, đóng góp, consensus/dissent, claim đã thay đổi, trade-off, confidence, risk, open issues và quyết định cần PO. PO là người quyết định cuối; majority vote không thay evidence.
7. Các giới hạn delivery, history visibility, payload, partial input và semantics của extension vẫn cần PoC. UI mô tả Message gửi ở đầu round đã chọn, nhưng không coi nhãn UI là bằng chứng end-to-end. Phải kiểm tra nội dung Message đã nhập đầy đủ trước khi start; lỗi mismatch/partial thì dừng.
8. Quyết định này thay thế baseline workflow P1 → phase 1 → P2 continuation và profile ChatGPT/Gemini/DeepSeek tại các tài liệu vận hành hiện hành; không xóa hồ sơ lịch sử các quyết định trước. Không thay đổi ranh giới Tầng 3–5.

**Không phê duyệt:** sửa/triển khai extension, browser automation, API, credential, billing, runtime hoặc quyền thực thi. Các nội dung này cần approval riêng.

**Tài liệu chuẩn:** [AI_CONTEXT.md](../../../../AI_CONTEXT.md), [AI Rulebook](../../../governance/AI_RULEBOOK.md), [Two-prompt Spec](../../../research/prompts/TWO_PROMPT_GENERATION_SPEC.md), [Tier 1–2 Workflow](../../../architecture/tiers/tier-1-2-research-council-workflow.md), [Tier 2 AI Conversation](../../../architecture/tiers/tier-2-ai-conversation.md), [Runbook](../QUY_TRINH_BAN_THAM_MUU.md).


## MEM-019 — Multi-AI Chat Desktop làm Workbench trung tâm cho năm tầng

**Trạng thái:** ĐỊNH HƯỚNG NỀN TẢNG ĐÃ ĐƯỢC PRODUCT OWNER CHẤP THUẬN; MODULE/CONNECTOR/SDLC IMPLEMENTATION CÒN PoC.  
**Ngày:** 2026-12-02  
**Phạm vi:** Nền tảng desktop, điều phối năm tầng và vòng lặp AI Web–Builder–GitHub–IDE Agent.

**Quyết định của Product Owner:**

1. Dùng **Multi-AI Chat Desktop** làm desktop Workbench/control surface trung tâm xuyên cả năm tầng; ưu tiên reuse source, WebView/adapters, workflow engine, bridge, persistence và UI hiện có.
2. **Tầng 1:** Workbench quản lý Idea/Research intake, context, prompt và evidence; NotebookLM tiếp tục là Knowledge/SRC service.
3. **Tầng 2:** Workbench điều phối AI Web chat riêng/đa AI, phân vai, debate, review và synthesis. Provider mapping Factory phải được PoC; không giả định lineup upstream tương đương pool Factory.
4. **Tầng 3:** Google AI Studio Build/công cụ phù hợp tạo prototype/scaffold. Workbench quản lý brief, handoff, artifact và GitHub linkage; không giả định API/auto-sync đã có.
5. **Tầng 4:** bổ sung Project Viewer, GitHub Connector, IDE/Agent Connector, workspace/runtime và Execution Gateway. Project Viewer đọc/quan sát/review; không thay IDE.
6. **Tầng 5:** mở rộng orchestration sang task/dependency/state/checkpoint/rework/QA/delivery. IDE Agents là execution workers; AI Web là advisor/reviewer. Vòng review → IDE fix → GitHub revision → review lại là luồng mục tiêu.
7. GitHub tiếp tục là System of Record cho approved brief/decision, source, branch, commit, PR, task references và evidence. Workbench giữ session/orchestration state và artifact references.
8. Ưu tiên Context Pack/Task Contract có nguồn, revision và quyền; không chuyển toàn bộ chat history. Mỗi workspace/branch chỉ có một writer.
9. **MEM-016/017 được giữ làm hồ sơ lịch sử.** Việc chọn Paperclip + LangGraph làm kiến trúc Tầng 5 được chuyển sang đánh giá lại theo Workbench mới; hai công cụ là candidate capabilities, không phải dependency bắt buộc. Ưu tiên built-in workflow và tránh control plane/engine trùng lặp.
10. Giữ nguyên các quyết định an toàn: PO duyệt scope, data sharing, permission, budget, acceptance, merge/release/deploy; mọi local execution tuân MEM-007; không auto-merge/release/deploy, tự bật billing hoặc né quota.

**Không phê duyệt:** triển khai Project Viewer/connector/Bridge/Gateway, chọn IDE Agent/runtime/ACP/Junie, chọn SDLC engine cuối, tạo credential/API key, bật billing, mở quyền local execution hoặc chạy production. Mỗi hạng mục cần thiết kế/PoC và approval tương ứng.

**Tài liệu chuẩn:** [Workbench Architecture](../../../../docs/architecture/multi-ai-chat-workbench.md), [Factory Architecture](../../../../docs/architecture/factory-architecture.md), [Tier 2](../../../../docs/architecture/tiers/tier-2-ai-conversation.md), [Tier 3](../../../../docs/architecture/tiers/tier-3-builder.md), [Tier 5](../../../../docs/architecture/tiers/tier-5/architecture.md), [Factory State](../../../../docs/operations/factory-state.md).
