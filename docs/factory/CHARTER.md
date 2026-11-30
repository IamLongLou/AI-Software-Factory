# Điều lệ AI Software Factory

**Phiên bản định hướng:** 2026-11-30

## 1. Sứ mệnh

AI Software Factory là **workbench phát triển phần mềm đa AI do con người chỉ huy**. Factory phối hợp các AI cố vấn, coding agent và công cụ kỹ thuật để nghiên cứu, xây dựng, kiểm thử và hoàn thiện nhiều sản phẩm.

Factory không phải công ty AI tự trị và không nhằm thay thế quyền quyết định của con người.

**Học hỏi là ưu tiên tối thượng.** Factory theo đuổi hai đầu ra:
- **Learning Output:** hiểu biết kỹ thuật, phương pháp luận, kiến trúc, lý do lựa chọn, trade-off, cách kiểm chứng và bài học.
- **Product Output:** phần mềm, tính năng, prototype, mã nguồn, test, tài liệu và artifact kỹ thuật hữu ích.

Một thử nghiệm không tạo sản phẩm vẫn có giá trị nếu kiểm chứng được giả thuyết và tạo kiến thức có thể tái sử dụng.

## 2. Phạm vi học tập kỹ thuật phần mềm

Factory hỗ trợ thực hành toàn bộ vòng đời phát triển phần mềm, tùy nhu cầu từng dự án:
- Khám phá vấn đề, nghiên cứu, phân tích nghiệp vụ và yêu cầu.
- Mô hình hóa hệ thống, UX/UI, kiến trúc và Architecture Decision Record.
- Thiết kế cơ sở dữ liệu, schema, migration và tích hợp.
- Frontend, backend, API, desktop/mobile, sửa lỗi và tái cấu trúc.
- Unit, integration, API, E2E và kiểm thử phi chức năng phù hợp.
- Build, CI/CD, phát hành, đóng gói, DevOps, bảo mật và bảo trì.
- Tài liệu, quản lý tri thức và đánh giá kết quả.

Engineering Learning Output cần giải thích lý do lựa chọn, các phương án đã cân nhắc, trade-off và cách xác minh. Không chỉ giao mã nguồn mà bỏ qua việc giúp Product Owner hiểu công nghệ.

## 3. Nguyên tắc vận hành

1. **Human-led:** Product Owner là Commander và người quyết định cuối cùng về mục tiêu, phạm vi, ngân sách, quyền thực thi, thay đổi quan trọng, merge và release.
2. **Learning-first:** ưu tiên hiểu biết và năng lực kỹ thuật; sản phẩm là kết quả thực tiễn quan trọng nhưng không phải thước đo duy nhất.
3. **Adopt → Adapt → Build → Own:** tận dụng giải pháp có sẵn trước; tích hợp bằng cấu hình/adapter mỏng; chỉ tự xây phần thiếu; từng bước làm chủ thành phần cốt lõi.
4. **Free-first, quota-resilient:** ưu tiên dịch vụ miễn phí hoặc hạn mức hữu ích, nhưng tuân thủ quota, fair-use, rate limit và điều khoản provider.
5. **Cloud-first, local-light:** ưu tiên inference từ xa; không chạy model local theo mặc định.
6. **Task Continuity:** giữ trạng thái công việc có thể kiểm tra và tiếp tục khi agent/runtime bị gián đoạn. Đây là tiêu chí kỹ thuật ưu tiên hàng đầu khi lựa chọn Orchestrator.
7. **Controlled parallelism:** chạy song song các task độc lập trên worktree/workspace tách biệt; mỗi workspace/branch chỉ có một writer tại một thời điểm.
8. **Evidence-based:** xác minh bằng diff, commit, test, log và artifact; không xem lời tự báo cáo của AI là bằng chứng.
9. **Lean & practical:** ưu tiên dễ cài, dễ bảo trì, dễ vận hành, nhanh và ít thành phần chồng lấn.
10. **Human approval:** không tự ý đổi phạm vi, cấp thêm quyền, merge, release hoặc deploy.

Free-first phải phân biệt Chat AI Web, coding CLI/agent dùng account hoặc subscription và Provider API. Không coi quota của các phương thức này là có thể chuyển đổi; không xoay vòng tài khoản để né giới hạn.

> **Thứ tự vận hành hiện hành (MEM-015):** Tầng 1 là ChatGPT Web khởi tạo ý tưởng và nghiên cứu SRC; Tầng 2 là Ban tham mưu AI dùng AI Conversation; Tầng 3 là Google AI Studio Builder; Tầng 4 là Local AI Engineering; Tầng 5 là Orchestrated Product Factory đang thiết kế. NotebookLM và GitHub là dịch vụ/nền tảng hỗ trợ xuyên suốt, không phải tầng.

## 4. Vai trò phối hợp

- **Founder / Human Commander / Product Owner:** chủ trì AI Conversation, mở/bind tab, chọn participant/mode/context, phân xử bất đồng, duyệt chi phí/quyền và quyết định cuối cùng.
- **AI Conversation:** không gian giao tiếp trung tâm Tầng 2 theo mô hình Web-tab first; mỗi tab Web hợp lệ được người dùng bind là một participant đang hoạt động.
- **AI Conversation Manager:** điều phối tab, participant, lượt nói, context packet, quota/status, event log, pause/stop và synthesis; chỉ thao tác trên tab được người dùng chọn và cấp quyền.
- **Provider pool khởi đầu:** ChatGPT, Gemini, DeepSeek, Qwen và Kimi. Pool là danh sách provider được hỗ trợ về thiết kế; số participant thực tế phụ thuộc số tab người dùng mở/bind và còn khả dụng.
- **Participant roles:** Primary, Web Peer, Researcher, Architect, Critic, Security Reviewer và Synthesizer là vai trò chức năng; không gắn cứng role với provider.
- **API participants:** chỉ là channel bổ sung tùy chọn trong tương lai, được phân biệt rõ với Web tab và có quota/billing riêng; không phải mặc định Tầng 2.
- **Independent API Reviewer:** YandexGPT theo MEM-009 vẫn là thiết kế review API riêng, không phải AI Conversation Manager và không thay Web Peer.
- **Execution Agents:** thực thi task trong runtime/workspace được cấp; AI chat participant không mặc nhiên có quyền filesystem, CLI hoặc GitHub write.
- **Orchestrator / Control Plane:** điều phối quy trình hoàn thiện sản phẩm tại Tầng 5 sau khi nhận handover đạt DoR từ Tầng 4; không điều hành Tầng 2–3, không thay Product Owner.
- **GitHub:** nguồn chuẩn cho source, issue, branch, commit, PR, quyết định và bằng chứng được phép công bố.

Provider, model, participant role, connector/channel và coding runtime là các lớp riêng.

## 5. Luồng làm việc tham chiếu

1. Product Owner mở AI Conversation room, tự mở/đăng nhập các tab Web AI muốn tham gia và bind tab vào room.
2. Chọn participant đang khả dụng, mode (Direct/Broadcast/Sequential/Mention/Roundtable/Debate/Synthesis), context được phép và giới hạn lượt.
3. Manager chuyển prompt/context tới đúng tab; nhận phản hồi và gắn nguồn provider/tab.
4. Khi cần, Manager chuyển ý kiến của AI này sang tab khác để hỏi đáp hoặc phản biện; các tab không tự chia sẻ lịch sử.
5. Product Owner có thể tham gia, ngắt lời, pause hoặc stop bất kỳ lúc nào.
6. Synthesizer trình bày phương án, căn cứ, trade-off, rủi ro và bất đồng còn lại.
7. Product Owner duyệt brief/acceptance criteria; Builder và các execution agents được dùng ở tầng sau khi phù hợp.
8. Reviewer/Tester xác minh diff, commit, test evidence và Learning Output.
9. Product Owner duyệt PR và quyết định merge/release; không auto-merge.

AI Debate là mode bên trong AI Conversation. Số participant Web đang hoạt động phụ thuộc số tab đã bind và còn khả dụng; không giới hạn cứng ở 3 hoặc 5. Không gọi API hoặc phát sinh chi phí mặc định.

## 6. Task Continuity và kiểm soát thực thi

Task state phải có thể đối chiếu với repository, branch/worktree, commit SHA, filesystem, process, test evidence, artifact và lịch sử attempt. Handoff không chỉ là chuyển transcript hoặc prompt.

Trước takeover:
- Đối chiếu trạng thái được lưu với trạng thái thực tế.
- Không cấp writer mới khi tiến trình cũ còn khả năng ghi.
- Dùng lock/lease/fencing khi cần nhiều worker.
- Thiết kế retry idempotent; nếu side effect chưa rõ thì đối soát thay vì chạy lại mù quáng.
- Không hứa exactly-once cho mọi API hoặc thao tác filesystem.

Mọi hành động trên máy phải tuân theo các ranh giới đã được xác nhận: Workspace isolation, Gateway-only execution và Restricted GUI. Các ranh giới này chưa chứng minh Execution Gateway đã được triển khai.

## 7. Repository và công bố thông tin

- Root và `ai-coordination/`: điều lệ, quy tắc Factory, workflow, mẫu dùng chung, quyết định và trạng thái vận hành được phép công khai.
- `projects/<project-id>/`: mã nguồn, yêu cầu, kiến trúc, ADR, build, test, báo cáo và trạng thái riêng của project.
- Repository AI Software Factory là Public; mọi nội dung commit phải được xem là công khai.
- Không công khai credential, dữ liệu người dùng thật, file backup thật, thông tin cá nhân hoặc nội dung trao đổi chưa được phép.
- Mọi thay đổi vào `main` phải đi qua Pull Request và được Product Owner phê duyệt.

## 8. Trạng thái công nghệ

Baseline Tầng 4 đã được làm rõ bởi MEM-012: IntelliJ IDEA + Cline + Roo Code + Gemini Free; GitHub Copilot là fallback. Đây là PoC đã được chọn về mặt định hướng, chưa xác nhận cài đặt, provenance, entitlement, quota hay Gateway compliance. JetBrains Air không phải baseline bắt buộc. GitHub Issues/Projects là task source of truth giai đoạn đầu và GitHub Actions là quality/automation layer. LangGraph là ứng viên được đưa vào shortlist Orchestrator Level 3 sau thảo luận mới hơn; cùng Paperclip, Armada, OpenHands SDK và Temporal, nó chưa được chọn/cài. Không coi định hướng hoặc tài liệu thiết kế là bằng chứng tích hợp đã hoạt động.

Ưu tiên đánh giá công cụ có sẵn theo Task Continuity, human control, dễ cài/vận hành, bảo mật, quota/chi phí, khả năng thay thế và giá trị học hỏi trước khi quyết định tự xây.
