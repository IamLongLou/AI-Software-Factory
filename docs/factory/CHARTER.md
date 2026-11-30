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

## 4. Vai trò phối hợp

- **Human Commander / Product Owner:** xác định mục tiêu, duyệt brief/phạm vi, phân xử bất đồng, kiểm soát quyền và chi phí, duyệt PR và quyết định cuối cùng.
- **Advisor 01:** cố vấn chính; hỗ trợ nghiên cứu, phân tích, kiến trúc, lập kế hoạch và giải thích.
- **AI Advisor 02 — Web peer:** vai trò hội thoại độc lập mà Product Owner mong muốn có chất lượng/trải nghiệm ít nhất tương đương ChatGPT Web, context chung gồm Project Context + Live Discussion + Work State, có thể hoạt động song song và có GitHub integration đủ sâu. Lựa chọn provider vẫn mở; Gemini Web là ứng viên ưu tiên thử thực tế, chưa được chọn.
- **Independent API Reviewer:** YandexGPT theo MEM-009 đã được chấp thuận ở cấp thiết kế cho blind independent review và debate/counter-review qua GitHub. Đây là luồng API review riêng, không chứng minh YandexGPT đáp ứng vai trò Web peer nói trên; chưa tích hợp runtime.
- **Execution Agents:** các vai trò logic như Researcher, Planner, Developer, Tester/QA, Reviewer, Security Reviewer và Technical Writer. Không cần một model riêng cho mỗi vai trò.
- **Orchestrator / Control Plane:** quản lý task, dependency, runtime, workspace, quyền, trạng thái, checkpoint, handoff và báo cáo. Lộ trình Level 0–1 đã chọn: GitHub Issues/Projects/PR, IntelliJ IDEA + Cline/Roo Code + Gemini Free cho PoC Tầng 3, Copilot dự phòng; Orchestrator riêng chưa triển khai. JetBrains Air không còn là baseline bắt buộc. LangGraph hiện là ứng viên nghiên cứu Level 3, chưa được chọn/cài.
- **Builder tùy chọn:** Google AI Studio Build hoặc công cụ phù hợp có thể tạo scaffold/prototype khi thực sự tiết kiệm thời gian; không phải bước bắt buộc.
- **GitHub:** nơi lưu mã nguồn, issue, branch, PR, quyết định, bằng chứng và artifact được phép chia sẻ.

Các vai trò là chức năng logic, không phải sơ đồ phòng ban cố định hay cam kết mỗi vai trò dùng một provider riêng.

## 5. Luồng làm việc tham chiếu

1. Product Owner nêu vấn đề, mục tiêu hoặc quyết định cần hỗ trợ.
2. Advisor 01 phân tích và trình bày phương án cùng giả định, bằng chứng và câu hỏi mở.
3. Khi có giá trị hoặc được yêu cầu, **Independent API Reviewer (YandexGPT theo MEM-009)** thực hiện blind review trước khi xem kết luận Advisor 01; sau đó có thể mở debate/counter-review. AI Advisor 02 dạng Web peer là luồng hội thoại shared-context và tương tác song song, không mặc định thực hiện vòng blind review tự động.
4. Product Owner xem xét các ý kiến và quyết định hướng đi, phạm vi, acceptance criteria.
5. Tạo Product/Experiment Brief và kế hoạch task. Builder có thể được dùng để scaffold khi hữu ích; task nghiên cứu, backend, CLI hoặc sửa lỗi có thể giao trực tiếp cho coding agent.
6. Giao task theo năng lực, quyền và quota đã được duyệt. Task độc lập có thể chạy song song trên workspace riêng.
7. Agent thực thi, ghi trạng thái và bàn giao diff, commit, test evidence cùng Learning Output phù hợp.
8. Reviewer/Tester xác minh; xử lý finding và cập nhật báo cáo.
9. Product Owner xem PR và quyết định merge/release.
10. Factory lưu quyết định, kết quả và bài học có thể tái sử dụng.

Không bắt buộc gọi Advisor 02, Builder hoặc mọi vai trò cho mọi task. Chọn thành phần theo mức độ quan trọng, rủi ro và lợi ích thực tế.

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

Baseline Tầng 3 đã được làm rõ bởi MEM-012: IntelliJ IDEA + Cline + Roo Code + Gemini Free; GitHub Copilot là fallback. Đây là PoC đã được chọn về mặt định hướng, chưa xác nhận cài đặt, provenance, entitlement, quota hay Gateway compliance. JetBrains Air không phải baseline bắt buộc. GitHub Issues/Projects là task source of truth giai đoạn đầu và GitHub Actions là quality/automation layer. LangGraph là ứng viên được đưa vào shortlist Orchestrator Level 3 sau thảo luận mới hơn; cùng Paperclip, Armada, OpenHands SDK và Temporal, nó chưa được chọn/cài. Không coi định hướng hoặc tài liệu thiết kế là bằng chứng tích hợp đã hoạt động.

Ưu tiên đánh giá công cụ có sẵn theo Task Continuity, human control, dễ cài/vận hành, bảo mật, quota/chi phí, khả năng thay thế và giá trị học hỏi trước khi quyết định tự xây.
