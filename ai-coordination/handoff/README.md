# Quy trình bàn giao sản phẩm ba giai đoạn

**Phiên bản:** 1.1  
**Mục đích:** Giúp Product Owner chỉ cần thực hiện ba thao tác chính: xác định sản phẩm cùng ChatGPT, dựng nền tảng với Google AI Studio, sau đó tiếp tục phát triển qua Orchestrator cục bộ.

Quy trình này bổ sung cho \`AI_WORKFLOW.md\`. Các quy tắc QA, Git, bảo mật và review hiện có vẫn có hiệu lực.

**Lưu ý về quyền riêng tư:** Repository AI Software Factory là Public. Prompt trao đổi/thử nghiệm nội bộ và lịch sử chat không được lưu tại đây. Nội dung hướng dẫn cụ thể để điều khiển AI Studio được chuẩn bị trong Bộ nhớ thảo luận ChatGPT Private; repository Public chỉ lưu brief và artifact bàn giao đã được duyệt, làm sạch.

## 1. Ba thao tác

### Thao tác 1 — Xác định sản phẩm với ChatGPT Web

Product Owner thảo luận mục tiêu sản phẩm, yêu cầu, trải nghiệm người dùng, ràng buộc và kiến trúc với ChatGPT.

Sau khi thiết kế xong:
- Chuẩn bị Product Brief để Product Owner xem xét.
- Tách quyết định đã duyệt, đề xuất và câu hỏi còn mở.
- Nếu cần chỉ dẫn riêng cho AI Studio, lưu prompt đó trong bộ nhớ Private; không tự động commit prompt vào repository Public.
- Chỉ đưa Product Brief vào gói bàn giao khi Product Owner đã chấp thuận phạm vi và các quyết định chính.

ChatGPT phải phân biệt:
- **Quyết định đã duyệt:** Product Owner đã chấp thuận rõ ràng.
- **Đề xuất:** ý tưởng vẫn cần được duyệt.
- **Câu hỏi còn mở:** thông tin chưa biết, không được tự quyết thay người dùng.

### Thao tác 2 — Dựng nền tảng và bàn giao bằng Google AI Studio

Product Owner mở Google AI Studio Build và sử dụng chỉ dẫn đã chuẩn bị riêng, cùng Product Brief đã được duyệt, để tạo nền tảng ban đầu.

AI Studio cần:
1. Đọc và tuân theo Product Brief.
2. Tạo cấu trúc dự án ban đầu và chỉ triển khai phần nền tảng đã được duyệt.
3. Giữ nguyên stack và kiến trúc đã duyệt. Không thay sản phẩm desktop Java/Electron thành ứng dụng web-only Node.js chỉ vì đó là môi trường mặc định của Build.
4. Tạo báo cáo bàn giao và manifest có thể đọc bằng máy theo mẫu trong thư mục này.
5. Chỉ báo cáo những test/preview thực sự đã chạy.
6. Đồng bộ/push dự án và gói bàn giao vào vị trí GitHub intake đã cấu hình.
7. Dừng sau khi bàn giao. Không merge vào nhánh \`main\` chuẩn và không deploy dịch vụ production.

Gói bàn giao được lưu theo cấu trúc:

\`\`\`text
ai-coordination/handoffs/<HANDOFF_ID>/
  PRODUCT_BRIEF.md
  AI_STUDIO_HANDOFF.md
  manifest.json
\`\`\`

Các artifact trong repository Public phải được rà soát để không chứa prompt nội bộ, credential hoặc dữ liệu riêng tư.

### Thao tác 3 — Tiếp tục bằng PowerShell Orchestrator

Product Owner mở Orchestrator và nhập mục tiêu phát triển tiếp theo.

Orchestrator phải:
1. Lấy metadata bàn giao mới nhất từ GitHub.
2. Tìm gói mới nhất có trạng thái \`AI_STUDIO_READY\`.
3. Ghi chính xác source repository, branch và commit SHA đã kiểm tra.
4. Xác minh manifest, tệp bắt buộc, sai lệch kiến trúc, bằng chứng test và bảo mật secret.
5. So sánh đầu ra AI Studio với repository sản phẩm chuẩn.
6. Nhập các thay đổi được chấp nhận vào worktree/branch cô lập; không ghi đè trực tiếp lên \`main\`.
7. Dùng mục tiêu mới của Product Owner để yêu cầu AI Planner chia công việc thành task.
8. Định tuyến task tới model phù hợp theo năng lực, quota, chi phí và mức sẵn sàng.
9. Ghi phân công, đầu ra, bằng chứng test và vấn đề chưa giải quyết vào GitHub, sau khi làm sạch thông tin riêng tư.
10. Tạo Pull Request để review. Không merge nếu chưa được Product Owner chấp thuận.

Nếu xác minh phát hiện secret, thay thế kiến trúc ngoài dự kiến, ghi đè mơ hồ, thiếu bằng chứng bàn giao hoặc xung đột không thể giải quyết an toàn, hãy dừng và giải thích trở ngại. Không tự phỏng đoán.

## 2. Ranh giới trách nhiệm

| Thành phần | Chịu trách nhiệm | Không chịu trách nhiệm |
|---|---|---|
| Product Owner | Mục tiêu, duyệt phạm vi, ưu tiên, quyết định merge/deploy cuối cùng | Tự định tuyến model cho từng task |
| ChatGPT Web | Khám phá sản phẩm, thảo luận kiến trúc, brief đã duyệt, chỉ dẫn AI Studio được lưu riêng | Truy cập trực tiếp tab trình duyệt hoặc tự đọc chat khác |
| Google AI Studio Build | Scaffold/prototype ban đầu, báo cáo triển khai và bàn giao GitHub | Tự thay kiến trúc đã duyệt; merge vào main chuẩn |
| GitHub | Lịch sử phiên bản, gói bàn giao, task, báo cáo và dấu vết review | Tự chuyển lịch sử chat giữa các công cụ AI |
| PowerShell Orchestrator | Xác minh intake, lập kế hoạch task, định tuyến model, cô lập worktree, theo dõi trạng thái/mức sử dụng | Quyết định sản phẩm, tiết lộ secret hoặc hành động production chưa duyệt |
| Coding/review model | Triển khai, phân tích hoặc review trong phạm vi giới hạn | Thay đổi phạm vi dự án hoặc tự merge công việc của mình |

**Quan trọng:** ChatGPT Web và Google AI Studio Web là giao diện do con người thao tác. Orchestrator không thể đọc lịch sử chat riêng của chúng. Orchestrator chỉ đọc artifact đã được commit/sync lên GitHub. Model API/CLI kết nối với Orchestrator là các tích hợp riêng.

## 3. Intake GitHub và an toàn repository chuẩn

Repository sản phẩm chuẩn cùng nhánh \`main\` là nguồn dữ liệu chuẩn.

Hành vi GitHub sync của Google AI Studio phải được kiểm tra trong tài khoản thực tế. Không giả định Build có thể chọn bất kỳ branch nào:
- Nếu giao diện AI Studio hiện tại cho phép chọn và xác nhận branch bàn giao riêng, dùng \`handoff/aistudio/<HANDOFF_ID>\`.
- Nếu AI Studio chỉ ghi vào default branch, kết nối nó với một **repository staging/intake riêng ở chế độ Private**, không dùng repository sản phẩm chuẩn.
- Orchestrator phải được cấu hình cả \`canonical_repo\` và \`ai_studio_intake_repo\` khi dùng staging.

Repository staging chỉ là vùng tiếp nhận, không phải nguồn dữ liệu chuẩn cuối cùng. Orchestrator nhập thay đổi đã review vào branch mới của repository chuẩn và mở PR.

Trước mỗi lần AI Studio sync, phải xác minh repository và branch đích hiển thị trên giao diện. Không dựa vào giả định.

## 4. Máy trạng thái bàn giao

\`\`\`text
DRAFT
  -> APPROVED_FOR_BUILD
  -> AI_STUDIO_BUILDING
  -> AI_STUDIO_READY
  -> ORCHESTRATOR_VALIDATING
  -> READY_FOR_ORCHESTRATION
  -> IN_PROGRESS
  -> REVIEW
  -> WAITING_FOR_PRODUCT_OWNER
  -> ACCEPTED
\`\`\`

Bất kỳ giai đoạn nào cũng có thể chuyển sang \`BLOCKED\` khi thiếu quyết định, dependency, xác minh hoặc quyền cần thiết.

Chỉ Product Owner được duyệt Product Brief, thay đổi phạm vi, triển khai production và merge vào \`main\` chuẩn. Orchestrator chỉ cập nhật trạng thái vận hành sau khi thu thập được bằng chứng.

## 5. Hợp đồng bàn giao tiêu chuẩn

Mỗi lần bàn giao sử dụng một ID bất biến, ví dụ \`SLA-20261129-001\`.

Artifact bắt buộc:

| Tệp | Người tạo | Mục đích |
|---|---|---|
| \`PRODUCT_BRIEF.md\` | ChatGPT chuẩn bị, Product Owner duyệt | Hợp đồng về phạm vi và kiến trúc sản phẩm |
| \`AI_STUDIO_HANDOFF.md\` | Google AI Studio | Báo cáo dễ đọc về phần dựng và xác minh |
| \`manifest.json\` | Google AI Studio, Orchestrator xác minh | Metadata để định tuyến và tiếp nhận bằng máy |
| \`ORCHESTRATOR_INTAKE.md\` | Orchestrator | Quyết định tiếp nhận, SHA nguồn, xác minh, xung đột và task tiếp theo |

Ba tệp đầu được tạo trước khi Orchestrator tiếp nhận. Tệp thứ tư được Orchestrator tạo sau khi đã lấy và xác minh đúng commit nguồn.

Không chỉnh sửa gói bàn giao đã hoàn tất để viết lại lịch sử. Nếu có thay đổi quan trọng, tạo handoff ID mới và liên kết tới lần trước.

## 6. Giới hạn và xác minh AI Studio

Google AI Studio Build hữu ích cho scaffold/prototype, nhưng môi trường web mặc định dùng React và Node.js. Nếu sản phẩm đã duyệt là Electron + React + Java 21, AI Studio không được thay backend Java hoặc tuyên bố đã test Java/Maven/Electron nếu thực tế không chạy các công cụ đó trong môi trường phù hợp.

Dùng các nhãn:
- \`PASS\`: đã chạy lệnh và thành công; phải kèm lệnh và kết quả liên quan.
- \`FAIL\`: đã chạy lệnh nhưng thất bại; kèm lỗi.
- \`NOT_RUN\`: chưa thực thi.
- \`PREVIEW_ONLY\`: chỉ xem preview trực quan, không phải runtime test.
- \`UNVERIFIED\`: không có bằng chứng đáng tin cậy.

## 7. Quy tắc bảo mật và tài nguyên

- Không commit API key, giá trị \`.env\`, Telegram Bot Token, API Hash, user session, file backup thật hoặc dữ liệu riêng tư.
- Chỉ dùng dữ liệu kiểm thử giả lập.
- Không upload/download Telegram thật nếu chưa được Product Owner duyệt riêng.
- Không push trực tiếp vào \`main\` chuẩn, không force-push hoặc auto-merge.
- Ưu tiên suy luận model từ xa; không tải hoặc chạy model cục bộ nếu Product Owner chưa thay đổi chính sách.
- Mặc định một coding agent tại một thời điểm để giảm CPU/RAM cục bộ. Chỉ chạy song song các task độc lập khi được bật rõ ràng.
- Có thể ghi provider/model, task, usage token/chi phí ước tính khi có dữ liệu và lý do fallback. Không bao giờ ghi API key.

## 8. Ý nghĩa của “ba thao tác”

Product Owner không cần tự chép task list giữa nhiều AI Agent, tự chọn model cho từng task lập trình hoặc duy trì các bản ghi bộ nhớ AI riêng rẽ.

Quy trình con người lặp lại chỉ gồm:
1. Thảo luận và duyệt sản phẩm với ChatGPT.
2. Dựng nền tảng ban đầu trong Google AI Studio và đồng bộ gói bàn giao.
3. Mở Orchestrator và nêu mục tiêu tiếp theo.

Orchestrator thực hiện các bước intake, định tuyến, theo dõi task và báo cáo ở giữa. Orchestrator chỉ dừng để xin phê duyệt tại các cổng an toàn và quyết định sản phẩm đã định nghĩa.

## 9. Hợp đồng đích trong Monorepo

Repository này là Factory monorepo. Mọi handoff phải nêu Project ID rõ ràng.

- Intake/staging của AI Studio không phải thư mục project chuẩn.
- Orchestrator phải xác minh repository nguồn, branch, commit SHA, manifest, secret, kiến trúc và xung đột tệp trước khi nhập.
- Tệp sản phẩm được chấp nhận phải nằm dưới \`projects/<project-id>/\`; không đặt \`package.json\`, \`src/\`, \`backend/\`, \`apps/\`, \`docs/\` hoặc tệp sản phẩm khác ở root Factory.
- Quy định Factory, quy tắc điều phối AI và mẫu dùng chung nằm ở root / \`ai-coordination/\`.
- Nếu AI Studio không thể nhắm an toàn tới thư mục lồng nhau, dùng repository intake riêng ở chế độ Private hoặc branch cô lập; Orchestrator thực hiện ánh xạ đường dẫn có kiểm soát.
- Product Owner xem xét PR kết quả. Không ghi trực tiếp lên main chuẩn.
