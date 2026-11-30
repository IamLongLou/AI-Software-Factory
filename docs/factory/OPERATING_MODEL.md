# Mô hình vận hành Human-led Multi-Agent

**Trạng thái:** Định hướng cấp cao đã được Product Owner làm rõ; công nghệ Orchestrator chưa được chốt.  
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

**Công nghệ Orchestrator chưa được chọn.** Factory sẽ đánh giá framework và công cụ có sẵn trước khi tự xây. PowerShell có thể là công cụ local/integration nếu phù hợp, không mặc định là toàn bộ nền tảng.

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

Chưa chốt Temporal, LangGraph hay custom task engine. Chỉ quyết định sau PoC có thử worker bị kill, quota 429, mất kết nối, context đầy, gián đoạn khi ghi file và hai worker tranh quyền.

## 7. Engineering Learning Loop

Với task quan trọng, Learning Output nên ghi vấn đề/giả thuyết, kiến thức nền, phương án và trade-off, tài liệu tham khảo, cách kiểm chứng, test/evidence, kết quả và bài học. Artifact có thể là ADR, Research Note, Experiment Report, Test Report hoặc Learning Note. Mức ghi chép phải tương xứng với giá trị task.

## 8. Reuse-first và tiêu chí chọn công cụ

Ưu tiên theo thứ tự: tính năng sẵn có trong công cụ đang dùng → framework/dự án mã nguồn mở phù hợp → adapter/extension nhỏ → tự xây phần còn thiếu hoặc cần enforcement riêng.

Đánh giá theo Task Continuity, human control, runtime/API compatibility, workspace isolation, Windows/cloud fit, bảo mật, quota/chi phí, license/dependencies, bảo trì và thời gian cài/vận hành. Không chạy nhiều orchestrator trùng chức năng; chỉ một hệ thống làm chủ task lifecycle.

## 9. Local, cloud và an toàn

Ưu tiên cloud inference; không chạy model local theo mặc định. Coding execution có thể local hoặc cloud tùy yêu cầu; cloud inference không đồng nghĩa cloud execution.

Mọi thao tác local phải tuân theo Workspace isolation, Gateway-only execution và Restricted GUI. Gateway chưa được triển khai. Không xóa dữ liệu ngoài workspace, tắt Defender/Firewall/antivirus, tự nâng quyền hoặc gửi dữ liệu nhạy cảm ra ngoài. Duy trì least privilege, approval gate, audit log, checkpoint/backup, pause/stop/revoke. Không tự merge/release/deploy.

## 10. Trạng thái định hướng

**Đã làm rõ:** Human-led Multi-Agent; Product Output + Learning Output; học hỏi là ưu tiên tối thượng; Free-first tuân thủ; Reuse-first; AI Studio là builder tùy chọn; Task Continuity là tiêu chí ưu tiên hàng đầu.

**Chưa quyết định:** Paperclip/Armada/OpenHands hay công cụ khác; tự xây Orchestrator hay adapter; Temporal/LangGraph/custom engine; provider mapping; concurrency limit; cloud/local worker topology.

Xem [TOOLING_LANDSCAPE.md](TOOLING_LANDSCAPE.md). Các công cụ trong đó chỉ là ứng viên nghiên cứu.
