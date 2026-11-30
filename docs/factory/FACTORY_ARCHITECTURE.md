# Kiến trúc tổng thể AI Software Factory — mô hình năm tầng

**Ngày cập nhật định hướng:** 2026-11-30  
**Trạng thái:** Mô hình vận hành Tầng 1–4 được Product Owner làm rõ; Tầng 5 là kiến trúc mục tiêu đang thiết kế. Công cụ và execution controls chưa mặc nhiên được triển khai.  
**Phạm vi:** Kiến trúc dùng chung cho toàn Factory, không gắn riêng với Telegram Auto Backup.

## 1. Nguyên tắc tổng thể

AI Software Factory là mô hình phát triển phần mềm do Product Owner trực tiếp chỉ huy ở các giai đoạn khởi tạo, tham mưu, dựng nền móng và local engineering; giai đoạn tiếp theo dự kiến có Orchestrated Product Factory để tiếp nhận sản phẩm và điều phối quy trình hoàn thiện.

- Product Owner giữ quyền quyết định về ý tưởng, mục tiêu, scope, quyết định sản phẩm, quyền thực thi, rủi ro, chi phí, merge/release/deploy.
- AI tư vấn và thực thi trong phạm vi được giao; không tự đổi mục tiêu, tự cấp quyền hoặc vượt approval gate.
- Free-first, quota-resilient; tuân thủ quota, fair-use, rate limit và điều khoản provider; không dùng API nếu chưa được duyệt.
- Adopt → Adapt → Build → Own; ưu tiên công cụ có sẵn, chỉ tự xây khi có khoảng trống đã được chứng minh.
- Evidence-based: xác minh bằng nguồn, tài liệu, diff, commit, test và artifact; không xem lời tự báo cáo của AI là bằng chứng.
- Không auto-merge, auto-release hoặc auto-deploy.

## 2. Sơ đồ luồng tổng thể

```mermaid
flowchart TB
  PO["PRODUCT OWNER — Người khởi tạo, điều hành và phê duyệt"]
  L1["TẦNG 1 — IDEA & SOURCE RESEARCH<br/>ChatGPT Web → gợi ý SRC → người dùng tải nguồn"]
  N["NOTEBOOKLM — Knowledge Service<br/>Nghiên cứu SRC, tổng hợp, tra cứu, đối chiếu"]
  L2["TẦNG 2 — AI ADVISORY COUNCIL<br/>AI Conversation: ChatGPT · Gemini · DeepSeek · AI Web khác"]
  V{"Product Owner duyệt<br/>và NotebookLM đối chiếu ổn?"}
  L3["TẦNG 3 — BUILDER<br/>Google AI Studio Build → scaffold / prototype / initial source"]
  G["GITHUB — System of Record<br/>Approved brief/decisions + source + history"]
  L4["TẦNG 4 — LOCAL AI ENGINEERING<br/>IntelliJ IDEA / VS Code + Cline + Roo Code<br/>Gemini Free ưu tiên · Copilot dự phòng"]
  H["PRODUCT HANDOVER PACKAGE<br/>Repo/branch/commit · code · architecture · backlog · tests · risks"]
  L5["TẦNG 5 — ORCHESTRATED PRODUCT FACTORY<br/>Orchestrator + Functional Departments + Project Squads<br/>Kiến trúc mục tiêu, đang thiết kế"]
  OUT["PRODUCT COMPLETION / RELEASE READINESS"]
  PO --> L1 --> N --> L2 --> V
  V -- "Chưa ổn: quay lại tham mưu" --> L2
  V -- "Đã duyệt" --> G --> L3 --> G --> L4 --> G --> H --> L5 --> OUT
  N -. "Tri thức/đối chiếu xuyên suốt" .-> L1
  N -.-> L2
  N -.-> L3
  N -.-> L4
  N -.-> L5
```

**Thứ tự bắt đầu là Tầng 1 — ChatGPT Web, không phải NotebookLM.** NotebookLM chỉ được đưa vào sau khi người dùng đã có nguồn SRC để nghiên cứu; sau cuộc họp Tầng 2, kết quả đã được duyệt lại được đưa vào NotebookLM để kiểm tra tính nhất quán trước khi ghi nhận chính thức lên GitHub.

## 3. Tầng 1 — Khởi tạo ý tưởng và nghiên cứu nguồn SRC

**Công cụ đầu mối:** ChatGPT Web. Đây là điểm bắt đầu của luồng.

1. Product Owner trao đổi ý tưởng, vấn đề, mục tiêu sơ bộ với ChatGPT Web.
2. ChatGPT giúp làm rõ vấn đề và đề xuất danh sách nguồn SRC cần thiết: tài liệu chính thức, tiêu chuẩn, repository, nghiên cứu, tài liệu kỹ thuật hoặc nguồn đáng tin cậy khác.
3. Product Owner tự tìm kiếm, tải và chọn lọc các nguồn SRC.
4. Product Owner đưa nguồn SRC đã chọn lên NotebookLM.
5. NotebookLM nghiên cứu các nguồn được cung cấp, tóm tắt, đối chiếu, trả lời câu hỏi có dẫn nguồn và chỉ ra phần còn thiếu.
6. Product Owner chuyển ý tưởng cùng bối cảnh/tri thức đã nghiên cứu sang Tầng 2.

**Đầu ra:** Problem/Idea Brief sơ bộ + bộ nguồn SRC + ghi chú nghiên cứu có nguồn. ChatGPT đề xuất nguồn không đồng nghĩa nguồn đã được xác minh; Product Owner lựa chọn và kiểm tra nguồn trước khi dùng.

## 4. Tầng 2 — Ban tham mưu AI

**Công cụ:** AI Conversation, sử dụng các AI Web đã đăng nhập như ChatGPT, Gemini, DeepSeek và provider phù hợp khác.

1. Product Owner tạo cuộc họp và đưa ý tưởng, câu hỏi, mục tiêu cùng bối cảnh SRC từ Tầng 1 vào.
2. Các AI phân tích, tranh luận, phản biện, đánh giá chéo và đề xuất phương án.
3. AI Conversation hỗ trợ tổng hợp kết luận; không mặc định ép một thứ tự luân phiên cố định giữa các provider.
4. Product Owner xem xét, đánh giá, chỉnh sửa và phê duyệt kết luận.
5. Lưu báo cáo hoặc transcript phù hợp; phân biệt raw transcript, advisory report và approved decision.
6. Đưa báo cáo/kết luận đã được duyệt vào NotebookLM để đối chiếu với nguồn SRC và tri thức hiện có.
7. Nếu có mâu thuẫn, thiếu bằng chứng hoặc điểm chưa rõ, quay lại Ban tham mưu để thảo luận và điều chỉnh. Nếu ổn, Product Owner chấp thuận bộ tài liệu chính thức.
8. ChatGPT hỗ trợ cập nhật các brief/decision đã duyệt lên GitHub; chỉ công bố nội dung đã làm sạch và được phép đưa vào repository Public.

**Đầu ra:** Approved Product Brief, scope, requirements, acceptance criteria sơ bộ, approved decisions và các open questions được ghi nhận trên GitHub.

## 5. Tầng 3 — Builder

**Công cụ ưu tiên:** Google AI Studio Build.

- Đọc brief và quyết định đã được phê duyệt.
- Tạo nền móng, scaffold, prototype hoặc một phần source code ban đầu khi hữu ích.
- Không bắt buộc dùng Builder nếu dự án không cần hoặc task có thể đi thẳng tới local engineering.
- Product Owner kiểm tra source, cấu trúc, dependency, license, secret, kiến trúc và khả năng build/test.
- Đưa đầu ra đã kiểm tra lên GitHub theo branch/commit; không ghi thẳng vào main.

**Đầu ra:** Initial Codebase / Prototype / Scaffold có repository, branch và commit để Tầng 4 tiếp tục.

## 6. Tầng 4 — Local AI Engineering

**Mục tiêu:** coding agents làm việc trực tiếp trong môi trường máy tính của Product Owner, thay vì chỉ đưa hướng dẫn để người dùng tự chạy lệnh, tự cài công cụ và tự chuyển log qua chatbot.

**Baseline ưu tiên hiện tại:**
- IntelliJ IDEA là IDE ưu tiên.
- Cline và Roo Code là các coding agent được chọn để đánh giá/PoC.
- Gemini Free là model/provider ưu tiên nếu entitlement, model, quota, terms và data policy được xác minh.
- GitHub Copilot là phương án dự phòng; không mặc định có entitlement hoặc quota phù hợp.
- VS Code là môi trường có thể sử dụng khi phù hợp, không thay đổi ưu tiên IntelliJ IDEA hiện tại.

**Nhiệm vụ dự kiến cho agent khi được cấp quyền phù hợp:**
- Kiểm kê máy, IDE, JDK/SDK, Git, build tools, dependency và trạng thái project.
- Lập kế hoạch cài đặt/cấu hình; nêu rõ file, lệnh, quyền, side effect và rollback.
- Cài đặt/cấu hình công cụ phát triển trong phạm vi được duyệt.
- Chạy terminal/PowerShell, build, test, lint, đọc log và phân tích lỗi.
- Sửa source/config/test trong workspace được giao; xác minh bằng build/test và diff.
- Báo cáo chính xác file thay đổi, lệnh đã chạy, kết quả, evidence và điểm cần người dùng quyết định.

**Human oversight và bảo vệ máy là điều kiện bắt buộc:**
- Không tự ý xóa/sửa file ngoài workspace hoặc phạm vi được cấp.
- Không tự nâng quyền, gọi UAC/admin, thay đổi policy hoặc mở rộng quyền.
- Không tắt/gỡ/vô hiệu hóa antivirus, Microsoft Defender, Firewall hoặc công cụ bảo vệ.
- Không tự ý xóa dữ liệu, format, dọn hệ thống hoặc chạy lệnh phá hủy.
- Các thao tác cài đặt hệ thống, thay đổi PATH/JAVA_HOME, registry, service, driver, firewall hoặc quyền admin cần approval riêng, nêu trước tác động và phương án rollback.
- Quota/token hết thì dừng hoặc chuyển sang provider đã được phép; không tự bật billing hay tìm cách né giới hạn.

**Execution Security:** MEM-007 yêu cầu Workspace Isolation, Gateway-only Execution và Restricted GUI. Execution Gateway hiện chưa triển khai. Do đó, mô tả trên là mục tiêu vận hành có kiểm soát, không phải xác nhận agents hiện đã có quyền thao tác an toàn trên máy thật. Chỉ mở quyền ghi/chạy sau khi có Gateway hoặc sandbox được kiểm chứng và approval tương ứng. Git worktree không tự nó là sandbox hệ điều hành.

**Đầu ra:** Local Development Environment và codebase đã được kiểm tra/hoàn thiện thêm, kèm diff, commit, build/test evidence và Product Handover Package.

## 7. Cổng bàn giao từ Tầng 4 sang Tầng 5

Product Handover Package tối thiểu gồm:
- Approved product brief, scope, decisions và acceptance criteria.
- Repository, branch, commit SHA, hướng dẫn build/run.
- Source code, cấu trúc project, dependency và config mẫu không chứa secret.
- Chức năng đã có/chưa có, lỗi đã biết, giới hạn kỹ thuật.
- Architecture, API/interface contract, schema/database và ADR.
- Backlog, non-functional requirements, priority và dependency.
- Test hiện có, build/test results, review findings và evidence.
- Rủi ro, giả định, open questions và các quyết định cần Product Owner.

Tầng 5 trong tương lai kiểm tra Definition of Ready (DoR). Thiếu thông tin thì trả lại để bổ sung, không tự suy diễn scope hoặc yêu cầu.

## 8. Tầng 5 — Orchestrated Product Factory (đang thiết kế)

Tầng 5 là kiến trúc mục tiêu dự kiến tiếp nhận Product Handover Package từ Tầng 4 và điều phối quy trình hoàn thiện sản phẩm bằng Orchestrator, Functional Departments và Project Squads.

Năng lực dự kiến:
- Intake và Definition-of-Ready gate.
- Phân tích gap giữa codebase hiện tại và acceptance criteria.
- Lập kế hoạch hoàn thiện, phân rã task và quản lý dependency.
- Chọn các phòng ban/agent phù hợp: Product/Requirements, Architecture, UX/UI, Software Engineering, QA, Security, DevOps/SRE, Documentation, Integration và Delivery.
- Điều phối workspace, agent/runtime, quality gates, evidence, recovery và reporting.
- Chuẩn bị integrated product và release readiness.

Không cần gọi tất cả phòng ban cho mọi dự án. Product Owner vẫn duyệt thay đổi scope/kiến trúc trọng yếu, quyền nhạy cảm, chi phí, merge/release/deploy và ngoại lệ rủi ro.

**Trạng thái:** Blueprint đang thiết kế; Orchestrator, agent registry, phòng ban, Project Squad và workflow tự động chưa được triển khai. Không coi GitHub là Orchestrator.

## 9. NotebookLM và GitHub — dịch vụ/nền tảng hỗ trợ, không phải tầng

### NotebookLM — Knowledge & Memory Service
- Bắt đầu được dùng sau khi Product Owner tải/chọn nguồn SRC ở Tầng 1.
- Hỗ trợ nghiên cứu nguồn trước cuộc họp Tầng 2.
- Đối chiếu kết luận sau Ban tham mưu, chỉ ra mâu thuẫn/thiếu bằng chứng để quay lại thảo luận khi cần.
- Hỗ trợ tra cứu tài liệu và tri thức được phép chia sẻ trong Tầng 3–5.
- Không có quyền phê duyệt, không tự sửa source of truth và không mặc định tự đồng bộ GitHub.

### GitHub — System of Record
- Lưu brief/decision đã duyệt, source code, branch, commit, PR, Issues, Projects, Actions và evidence.
- Nhận tài liệu chính thức sau Tầng 2; nhận scaffold/source sau Tầng 3; nhận code và handoff/evidence từ Tầng 4.
- Repository Factory là Public: chỉ commit nội dung đã được Product Owner cho phép công khai. Không đưa raw transcript riêng, secrets, credentials hoặc dữ liệu cá nhân lên repo.

## 10. Execution Security xuyên suốt

- Workspace isolation: giới hạn dữ liệu và file agent được truy cập.
- Gateway-only execution: mọi filesystem, CLI/PowerShell, Git, package manager và GUI execution phải đi qua lớp thực thi kiểm soát.
- Restricted GUI: không điều khiển toàn Desktop mặc định.
- Least privilege, command allowlist, approval theo rủi ro, audit, pause/stop/revoke và rollback.
- Không tắt Defender/Firewall/antivirus, không tự nâng quyền, không xóa dữ liệu ngoài scope.

## 11. Lộ trình triển khai

1. Chuẩn hóa quy trình Tầng 1–2 và định dạng brief/decision; giữ NotebookLM làm công cụ tra cứu/đối chiếu.
2. Chuẩn hóa GitHub làm nơi lưu quyết định đã duyệt và artifact chính thức.
3. Thử nghiệm Builder Tầng 3 với intake/branch/commit/review rõ ràng.
4. Kiểm kê máy và xác minh plugin/provider/quota ở Tầng 4; thiết kế Gateway/sandbox trước khi cấp quyền thực thi.
5. Vận hành Tầng 4 với scope nhỏ, synthetic project, approval và evidence.
6. Hoàn thiện Product Handover Package; chỉ sau khi handover ổn định mới tiếp tục thiết kế/PoC Tầng 5.
7. Tầng 5 theo Adopt → Adapt → Build → Own; bắt đầu bằng human/manual operation, configuration-first, rồi mới thin automation hoặc framework khi có bottleneck đo được.

**Tài liệu này là nguồn chuẩn về thứ tự và ranh giới năm tầng.** Các tài liệu blueprint Tầng 5 không được diễn giải thành trạng thái triển khai hiện tại.
