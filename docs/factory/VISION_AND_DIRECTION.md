# AI Software Factory — Ý đồ, mục đích và hướng phát triển

**Phiên bản:** 1.0  
**Ngày:** 2026-11-30  
**Đối tượng:** Người mới tìm hiểu, cộng tác viên, AI agent và bất kỳ ai cần hiểu Factory trước khi tham gia.  
**Trạng thái:** Tuyên ngôn định hướng đã được Product Owner chấp thuận; các công nghệ và cách triển khai cụ thể vẫn phải tuân thủ trạng thái trong `FACTORY_STATE.md`.

## Đọc trong 3 phút

AI Software Factory là một **xưởng/workbench phát triển phần mềm do con người chỉ huy**, nơi nhiều công cụ và AI có thể phối hợp để nghiên cứu, thiết kế, xây dựng, kiểm thử và cải tiến nhiều sản phẩm khác nhau.

Đây không phải một chatbot, một dự án phần mềm đơn lẻ, một nền tảng AI tự trị hay mục tiêu xây thật nhiều agent cho đẹp. Factory là lớp tổ chức dùng chung; mỗi sản phẩm có không gian, tài liệu, mã nguồn, kiểm thử và trạng thái riêng bên dưới `projects/<project-id>/`.

**Mục tiêu tối thượng là học hỏi và tích lũy năng lực.** Factory đồng thời tạo ra sản phẩm có ích. Mỗi công việc quan trọng nên giúp chúng ta hiểu rõ hơn vấn đề, công nghệ, cách lựa chọn, trade-off và cách kiểm chứng. Không phải thử nghiệm nào cũng cần kết thúc bằng một sản phẩm hoàn chỉnh.

## 1. Vì sao xây dựng Factory?

Khi phát triển phần mềm với nhiều AI và công cụ khác nhau, công việc dễ bị phân tán: bối cảnh nằm trong các phiên chat, code nằm ở Git, task ở nhiều nơi, mỗi agent có giới hạn/quyền riêng, và khi phiên làm việc kết thúc thì rất khó tiếp tục chính xác.

Factory được xây dựng để giải quyết những vấn đề đó:

- **Tập trung điều phối:** biết mục tiêu, project, task, người/agent phụ trách, trạng thái và bước tiếp theo.
- **Tận dụng AI đúng việc:** dùng cố vấn để nghiên cứu/phản biện; dùng coding agent để thao tác code; dùng reviewer/tester để kiểm chứng.
- **Liên tục công việc:** có thể tiếp tục sau khi phiên chat, model, agent hoặc máy chạy bị gián đoạn mà không phải đoán xem việc gì đã xảy ra.
- **Kiểm soát được:** con người kiểm soát phạm vi, quyền, dữ liệu, chi phí, thay đổi và quyết định cuối cùng.
- **Học được từ quá trình:** giữ lại lý do, bằng chứng, bài học và kiến thức có thể tái sử dụng cho dự án sau.
- **Không khóa vào một nhà cung cấp:** có thể thay công cụ/model mà không mất task state, tài liệu hay lịch sử quyết định.

## 2. Nguyên tắc tối thượng: Adopt → Adapt → Build → Own

Thứ tự này là bộ lọc cho mọi quyết định công nghệ:

1. **Adopt — Tận dụng:** ưu tiên phần mềm, framework, coding agent, dịch vụ cloud và module có sẵn, đã giải quyết đúng vấn đề.
2. **Adapt — Thích nghi/tích hợp:** cấu hình, plugin, workflow hoặc adapter mỏng để công cụ phối hợp với nhau.
3. **Build — Tự xây phần còn thiếu:** chỉ xây khi có khoảng trống thực tế được chứng minh, hoặc giải pháp có sẵn không đáp ứng yêu cầu về bảo mật, kiểm soát, tích hợp hay chi phí vòng đời.
4. **Own — Từng bước làm chủ:** làm chủ dữ liệu, task state, policy, interface, artifact và khả năng thay thế/tự vận hành thành phần cốt lõi.

Tự chủ không có nghĩa tự viết lại mọi framework, tự huấn luyện model nền hay self-host tất cả. Không xây một hệ thống phức tạp chỉ vì có thể xây. Thời gian tiết kiệm được phải dành cho sản phẩm, nghiên cứu và học hỏi.

## 3. Con người, AI và quyền quyết định

- **Product Owner / Commander (con người):** đặt mục tiêu, chọn ưu tiên, duyệt phạm vi, rủi ro, chi phí, quyền thực thi và kết quả; quyết định merge/release/deploy.
- **AI Advisor 01:** ChatGPT Web là cố vấn chính trong bối cảnh hiện tại.
- **AI Advisor 02 — Web peer:** mục tiêu là một AI Web độc lập có thể tham gia cùng bối cảnh, hiểu Project Context + Live Discussion + Work State, hoạt động song song và có GitHub integration đủ sâu. Provider chưa được chọn; Gemini Web là ứng viên ưu tiên thử thực tế theo transcript mới hơn, nhưng còn các giới hạn về snapshot GitHub và usage policy cần kiểm chứng.
- **Independent API Reviewer:** YandexGPT theo MEM-009 có thiết kế blind review rồi debate/counter-review qua GitHub. Đây là reviewer API riêng, không thay thế yêu cầu Web peer và chưa được tích hợp.
- **Coding / Execution Agents:** làm việc trong task và workspace được giao; có thể đọc/sửa code, chạy build/test theo quyền đã cấp.
- **Reviewers / Testers / Security reviewers:** kiểm tra độc lập và đưa ra bằng chứng/finding; không tự cấp quyền hoặc phê duyệt thay Product Owner.
- **Orchestrator:** khi cần, điều phối task, dependency, agent, workspace, trạng thái, handoff, quota và quality gates. Nó thi hành policy đã duyệt, không phải “sếp AI” thay con người.

Một role không bắt buộc gắn với một model hay provider. Chọn runtime/model theo năng lực đã kiểm chứng, quyền, dữ liệu, quota và chi phí.

## 4. Factory và các project

Factory là lớp dùng chung cho nhiều dự án:

- Root repository: sứ mệnh, quy tắc, kiến trúc, trạng thái Factory và danh mục project.
- `ai-coordination/`: quy trình, mẫu handoff, registry và vận hành AI dùng chung.
- `projects/<project-id>/`: từng sản phẩm/thử nghiệm độc lập, gồm README, yêu cầu, kiến trúc, mã nguồn, test, tài liệu và trạng thái riêng.

**Telegram Auto Backup là project đầu tiên/case study**, không phải mục đích duy nhất của Factory. Các project tương lai sẽ được đưa vào cùng cấu trúc mà không trộn code hoặc trạng thái sản phẩm với lớp dùng chung.

## 5. Hướng triển khai hiện tại

Không bắt đầu bằng cách tự viết một multi-agent platform lớn. Lộ trình được chọn:

- **Level 0 — Dùng công cụ sẵn có:** GitHub Issues/Projects/PR làm nơi quản lý task và bằng chứng; PoC Tầng 3 dùng IntelliJ IDEA + Cline + Roo Code với Gemini Free, GitHub Copilot là fallback. Điều phối thủ công, con người kiểm soát; JetBrains Air không còn là baseline bắt buộc.
- **Level 1 — Chuẩn hóa:** Issue templates, labels, Project fields, `AGENTS.md`, GitHub Actions cho quality gates và registry YAML/Markdown.
- **Level 2 — Tự động hóa mỏng:** chỉ viết script/CLI nhỏ khi có điểm nghẽn lặp lại, đo được như handoff, routing, quota, worktree hoặc recovery.
- **Level 3 — Nền tảng nâng cao:** chỉ đánh giá framework/control plane/durable workflow khi PoC chứng minh Level 0–2 không đáp ứng.

Không tự xây coding agent, task database, CI server hoặc multi-agent platform ngay từ đầu. LangGraph hiện là một ứng viên đáng nghiên cứu cho orchestration có state/checkpoint/human-in-the-loop, nhưng chỉ ở shortlist Level 3: chưa được chọn, cài đặt hoặc phê duyệt triển khai. Không cài Paperclip, Armada, LangGraph, Temporal hay công cụ tương tự chỉ vì chúng nằm trong danh sách nghiên cứu.

**Lưu ý quan trọng về an toàn:** MEM-007 yêu cầu Workspace isolation, Gateway-only execution và Restricted GUI. Gateway chưa được triển khai. Vì vậy, việc Cline, Roo Code hoặc Copilot có khả năng thao tác terminal, filesystem hoặc GUI không đồng nghĩa được phép cho agent tự do thực thi; mọi PoC phải nằm trong ranh giới thực thi đã được duyệt. Không được bypass Gateway, tắt Defender/Firewall/antivirus, tự nâng quyền hoặc truy cập/xóa dữ liệu ngoài workspace.

## 6. Quản lý task và tính liên tục

Giai đoạn đầu không tạo database task riêng:

- GitHub Issues: task, trạng thái, owner, priority, dependency và handoff.
- GitHub Projects: portfolio/board và góc nhìn tiến độ.
- Git: source, branch, commit, diff và PR.
- GitHub Actions/PR checks: build, test và quality evidence.
- Markdown/YAML trong repo: cấu hình, registry, quyết định và quy trình.

Task Continuity có nghĩa là **công việc có thể tiếp tục dựa trên bằng chứng**, không phải chuyển suy nghĩ nội bộ của model này sang model khác. Khi tiếp quản, agent mới phải đối chiếu Issue, branch/commit, diff, test và artifact; không tin mù quáng bản tóm tắt hoặc tự chạy lại thao tác có side effect chưa rõ.

## 7. AI, quota, dữ liệu và chi phí

Phân biệt ba loại tài nguyên: Chat AI trên web, coding CLI/agent dùng subscription và Provider API. Chúng có phương thức xác thực, quota, điều khoản và billing riêng; không coi quota của loại này là credit của loại khác.

Ưu tiên miễn phí hoặc quota rộng **trong giới hạn hợp lệ**; không giả định miễn phí vô hạn, không xoay tài khoản để né quota và không phát sinh API billing/chi phí ngoài phê duyệt. Ưu tiên cloud inference để giảm tải CPU/GPU/RAM máy người dùng; cloud inference không đồng nghĩa cloud execution.

Không đưa secret, credential, dữ liệu cá nhân hoặc nội dung private conversation vào public repository hay provider bên ngoài khi chưa được phép. Repository Private `IamLongLou/Luu-tru-phien-chat-AI-ChatGPT` hiện lưu transcript ChatGPT trong `conversations/chatgpt/telegram-backup/05.md` đến `20.md`; đây là nguồn context tham chiếu theo yêu cầu của Product Owner, không phải bộ nhớ tự động mà mọi agent được quyền đọc. Chỉ dùng context pack/tài liệu đã được cấp quyền rõ ràng và chỉ chuyển nội dung đã làm sạch, được duyệt sang Factory Public.

## 8. Thế nào là thành công?

Factory tiến bộ khi:
- Một ý tưởng có thể đi thành task rõ ràng, có acceptance criteria và người chịu trách nhiệm.
- Nhiều agent/công cụ có thể hỗ trợ đúng việc mà không mất quyền kiểm soát.
- Công việc tiếp tục được sau gián đoạn dựa trên trạng thái và bằng chứng.
- Chất lượng được xác minh bằng test/review/artifact, không chỉ bằng lời AI.
- Công cụ có thể thay thế mà không mất dữ liệu và quy trình cốt lõi.
- Thời gian dành cho việc lặp lại giảm; thời gian dành cho phát triển sản phẩm và học hỏi tăng.
- Factory không phình to hơn nhu cầu thực tế.

## 9. Đọc tiếp ở đâu?

| Muốn hiểu | Tài liệu |
|---|---|
| Ý đồ và mục đích tổng thể | Tài liệu này |
| Chức năng từng file, nơi lưu từng loại thông tin | [FILE_MAP.md](../../FILE_MAP.md) |
| Trạng thái thực tế, quyết định đã duyệt và bước tiếp theo | [FACTORY_STATE.md](../../FACTORY_STATE.md) |
| Quy tắc bắt buộc cho AI làm việc trong repo | [AI_CONTEXT.md](../../AI_CONTEXT.md) |
| Mô hình vận hành và vai trò | [OPERATING_MODEL.md](OPERATING_MODEL.md) |
| Kiến trúc Orchestrator, phòng ban và lộ trình Level 0–3 | [ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md](ORCHESTRATOR_AND_FUNCTIONAL_DEPARTMENTS.md) |
| Công cụ được chọn và các ứng viên nghiên cứu | [TOOLING_LANDSCAPE.md](TOOLING_LANDSCAPE.md) |
| Danh mục các project | [PROJECTS.md](../../PROJECTS.md) |

**Quy tắc cho người/agent mới:** đọc tài liệu này trước để hiểu *vì sao* Factory tồn tại; sau đó đọc `AI_CONTEXT.md`, `FACTORY_STATE.md` và tài liệu của project được giao để biết *được phép làm gì, hiện đang ở đâu và bước tiếp theo là gì*. Nếu tài liệu mâu thuẫn, không tự đoán: nêu mâu thuẫn và yêu cầu Product Owner xác nhận.
