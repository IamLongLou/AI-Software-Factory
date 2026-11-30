# AI Roundtable — yêu cầu và đánh giá OpenTeam

**Ngày:** 2026-11-30  
**Trạng thái:** Nghiên cứu / lựa chọn công cụ; chưa có triển khai  
**Chủ sở hữu quyết định:** Commander / Product Owner  
**Liên quan:** AI Software Factory, Advisor 02, Multi-Agent Collaboration

## 1. Nhu cầu đã làm rõ

Mục tiêu không phải là mở nhiều tab rồi sao chép nội dung giữa các AI. Người dùng muốn một **phòng thảo luận thời gian thực dùng chung**, có tối thiểu ba thành viên:

- Người dùng: tham gia trực tiếp, đặt câu hỏi, chất vấn, ngắt lời, dừng hoặc kết luận.
- AI 01: phân tích, nghiên cứu và bảo vệ lập luận.
- AI 02: nghiên cứu độc lập, đọc lập luận của AI 01 và phản biện; AI 01 cũng phải đọc và trả lời phản biện đó.

Yêu cầu chức năng:

1. Một luồng hội thoại và một lịch sử dùng chung.
2. Cả hai AI nhận được tin nhắn của người dùng.
3. Tin nhắn và câu trả lời của một AI được chuyển tới AI còn lại mà người dùng không phải sao chép.
4. Có thể tự động chuyển lượt và tranh biện nhiều vòng.
5. Người dùng có thể chen ngang, tạm dừng, dừng và đổi chủ đề.
6. Có giới hạn vòng, timeout, retry hữu hạn, chống vòng lặp và khả năng khôi phục.
7. Lưu được kết luận, bất đồng, nguồn bằng chứng và quyết định đã duyệt.

## 2. Ràng buộc và thực tế quota

- “Không cần API key” không có nghĩa là không bị quota. Khi dùng phiên AI Web, vẫn chịu hạn mức, chính sách và cơ chế kiểm soát của nhà cung cấp.
- API cloud có quota, billing và điều khoản riêng, tách biệt với gói Chat AI Web.
- Mô hình local có thể tránh quota của nhà cung cấp đối với inference local, nhưng bị giới hạn bởi RAM/VRAM, tốc độ, điện năng và model có thể chạy.
- Không xoay vòng tài khoản hoặc tự động hóa để né quota/giới hạn.
- Không đánh đổi tuân thủ điều khoản, bảo mật tài khoản hoặc ổn định máy tính chỉ để có cảm giác “miễn phí, vô hạn”.

## 3. Đánh giá OpenTeam

Repository được kiểm tra: https://github.com/afumu/openteam  
Commit main mới nhất quan sát được trong lần audit: `ac77aba6b154bfef966c1a88f97a4e3f7746b0` (2026-06-24).  
Manifest tại commit này khai báo phiên bản `1.0.3`.

### Những phần phù hợp về kiến trúc

- Có mô hình nhiều thành viên trong một phòng.
- `src/group/promptBuilder.ts` có chế độ collaborative, đưa danh sách thành viên và ngữ cảnh nhóm vào prompt.
- `src/group/contextSync.ts` thu thập các tin nhắn mới chưa đồng bộ cho từng thành viên.
- `src/background/orchestrationRuntime.ts` hỗ trợ các giai đoạn tuần tự, fan-out song song, review và nhánh quay lại; `maybeAdvanceOrchestrationRun` chuyển sang giai đoạn sau khi nhận kết quả.
- Bộ kiểm thử `src/background/orchestrationRuntime.test.ts` có test cho fan-out, chuyển giai đoạn và chuyển ngữ cảnh collaborative.

Kết luận: về mặt cấu trúc, dự án có các thành phần cần thiết để mô phỏng luồng “AI 01 → AI 02 → AI 01 → AI 02”. Chỉ bật Collaborative không tự tạo vòng tranh biện; cần cấu hình Orchestration cụ thể.

### Lý do NO-GO cho việc dùng tài khoản AI Web thật

1. **Rủi ro điều khoản:** luồng ChatGPT Web dựa vào extension tự động điền prompt và trích xuất đầu ra từ giao diện. Điều khoản nhà cung cấp có thể hạn chế truy cập/tự động trích xuất theo cách này. Cần kiểm tra điều khoản hiện hành và chỉ dùng tích hợp được nhà cung cấp cho phép; không coi khả năng kỹ thuật là sự cho phép.
2. **Quyền trình duyệt rộng:** manifest khai báo `tabs`, `unlimitedStorage`, `declarativeNetRequest`, `clipboardRead`, `clipboardWrite`, cùng host permission rộng `https://*/*` và `http://*/*`.
3. **Thay đổi header bảo vệ:** `public/openteam-frame-rules.json` có các rule loại bỏ `content-security-policy` và `x-frame-options` cho các trang AI được nhúng. Đây là thay đổi đáng kể đối với lớp bảo vệ trang web.
4. **Retry của orchestration:** `startStage` tiếp tục thử chuẩn bị stage khi iframe chưa sẵn sàng; test “keeps retrying stage preparation after the retry delay list is exhausted” xác nhận tiếp tục retry sau khi hết danh sách delay. Đây là lỗ hổng vận hành cần được đánh giá riêng, dù runtime có giới hạn số lần thực thi node và có hàm stale-run detection 10 phút.
5. **Stale-run wiring:** có hàm `detectAndHandleStaleRuns`, nhưng trong lần đọc `src/background/index.ts` không tìm thấy call site tới hàm này. Chưa xác minh toàn bộ đường chạy khác; không được coi timeout là bảo vệ đã được chứng minh.
6. **Phụ thuộc UI:** adapters dựa vào DOM/selector của các website AI, dễ bị ảnh hưởng khi giao diện thay đổi. Unit test DOM giả lập không thay thế kiểm thử end-to-end với website thật.
7. **Giấy phép:** repository dùng PolyForm Noncommercial 1.0.0; không mặc định phù hợp cho việc tích hợp hoặc phân phối thương mại.

### Giới hạn của cuộc audit

- Chỉ đọc mã nguồn, manifest, issue, PR và test artifacts công khai ở GitHub.
- Không cài extension, không đăng nhập tài khoản AI, không chạy mã nguồn hoặc test build trong máy người dùng.
- Không thực hiện kiểm thử end-to-end trên ChatGPT/Gemini Web.
- Không thực hiện pentest, audit toàn bộ dependency hay kiểm toán pháp lý.
- Không khẳng định dự án có hành vi đánh cắp dữ liệu; các quyền rộng và sửa header là rủi ro/bề mặt tấn công cần đánh giá, không phải bằng chứng lạm dụng.

**Kết luận hiện tại: NO-GO** đối với việc cài OpenTeam vào trình duyệt chính hoặc cho phép nó tự động điều khiển tài khoản ChatGPT/Gemini Web. Đây không phải kết luận rằng mô hình phòng chat ba bên không khả thi.

## 4. Định hướng lựa chọn thay thế

Theo nguyên tắc **Adopt → Adapt → Build → Own**:

1. Tìm nền tảng group chat / multi-agent có sẵn, hỗ trợ một lịch sử chung và điều phối vòng tranh biện.
2. Ưu tiên giao thức/API/tích hợp được provider hỗ trợ chính thức; không dựa vào scraping/DOM automation của AI Web khi chưa được phép.
3. Cho phép kết hợp cloud và local: cloud đem lại chất lượng model, local giúp giảm phụ thuộc quota nhưng không mặc định thay thế được model cloud.
4. Xây bộ điều phối mỏng chỉ khi nền tảng được chọn thiếu timeout, finite retry, stop/pause, state persistence hoặc debate loop.
5. Giữ GitHub là nơi lưu context đã chọn lọc, quyết định, kết luận và evidence; GitHub không thay thế realtime transport.
6. Mọi AI chỉ tư vấn/đề xuất; không tự sửa source, chạy lệnh, commit, merge, release hoặc deploy nếu chưa có phê duyệt riêng.

## 5. Bộ tiêu chí PoC trước khi cài hoặc tích hợp

| Tiêu chí | Điều kiện đạt |
|---|---|
| Shared room | Người dùng và tối thiểu hai AI thấy cùng lịch sử |
| Peer context | AI B đọc được phản hồi AI A và ngược lại |
| Autonomous handoff | Không yêu cầu người dùng copy/paste hoặc gọi thủ công từng lượt |
| Debate control | Có lượt độc lập, phản biện chéo, trả lời phản biện và tổng kết |
| Human control | Người dùng chen ngang, pause, stop và đổi chủ đề |
| Bounded execution | Max turns, timeout, hữu hạn retries, cycle guard và cancel |
| Continuity | Lưu được trạng thái; tải lại/mất kết nối có thể khôi phục an toàn |
| Compliance | Phương thức tích hợp được provider cho phép |
| Security | Least privilege, không sửa header bảo vệ không cần thiết, không lộ cookie/token |
| Evidence | Test và PoC thực tế có log đã lọc secret; không chỉ dựa vào lời AI |
| Cost/quota | Ghi rõ quota, billing, rate limit và local fallback; không tuyên bố “vô hạn” nếu không có cơ sở |

Bài kiểm thử tối thiểu: người dùng đặt một vấn đề; AI 01 và AI 02 phản hồi độc lập; AI 02 phản biện AI 01; AI 01 trả lời; AI 02 đánh giá lại; người dùng chen ngang và dừng; sau đó khôi phục phòng và kiểm tra context/decision log.

## 6. Bước tiếp theo

- Nghiên cứu và so sánh các nền tảng sẵn có theo bộ tiêu chí ở trên.
- Ưu tiên phương án đáp ứng shared room + peer context + automated handoff bằng phương thức tích hợp được hỗ trợ.
- Chưa cài đặt, chưa tạo API key, chưa bật billing, chưa thay đổi browser profile hoặc Windows.
- Chỉ chạy một PoC cô lập sau khi có báo cáo GO/CONDITIONAL và phạm vi được Product Owner duyệt.

## 7. Nguồn tham chiếu

- OpenTeam source: https://github.com/afumu/openteam
- Prompt builder: https://github.com/afumu/openteam/blob/main/src/group/promptBuilder.ts
- Context sync: https://github.com/afumu/openteam/blob/main/src/group/contextSync.ts
- Orchestration runtime: https://github.com/afumu/openteam/blob/main/src/background/orchestrationRuntime.ts
- Orchestration runtime tests: https://github.com/afumu/openteam/blob/main/src/background/orchestrationRuntime.test.ts
- Extension manifest: https://github.com/afumu/openteam/blob/main/public/manifest.json
- Frame header rules: https://github.com/afumu/openteam/blob/main/public/openteam-frame-rules.json
- License: https://github.com/afumu/openteam/blob/main/LICENSE
- OpenAI Terms of Use: https://openai.com/policies/terms-of-use/
- Google Terms of Service: https://policies.google.com/terms
