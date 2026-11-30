# AI Roundtable — yêu cầu và đánh giá OpenTeam

**Ngày:** 2026-11-30  
**Trạng thái:** YÊU CẦU ĐÃ GHI NHẬN; OpenTeam NO-GO; CHƯA CHỌN NỀN TẢNG THAY THẾ  
**Chủ sở hữu quyết định:** Product Owner

## 1. Mục tiêu người dùng

Người dùng muốn một phòng thảo luận thời gian thực có ba thành viên: người dùng, ChatGPT và một AI cố vấn khác. Đây phải là một luồng hội thoại chung, không phải nhiều cửa sổ độc lập cần người dùng sao chép văn bản qua lại.

Các yêu cầu cốt lõi:

- Một phòng chat và một lịch sử chung mà cả ba thành viên có thể đọc.
- Khi người dùng gửi tin nhắn, cả hai AI có thể nhận được cùng ngữ cảnh.
- Hai AI có thể tự đọc, phản biện và trả lời lập luận của nhau qua nhiều lượt mà không cần người dùng kích hoạt từng lượt.
- Người dùng có thể tham gia, chen ngang, đổi chủ đề, tạm dừng hoặc dừng cuộc tranh biện.
- Có giới hạn lượt, timeout, retry hữu hạn, chống vòng lặp và khả năng khôi phục trạng thái.
- Ưu tiên tận dụng các công cụ/phần mềm có sẵn; không tự xây nền tảng chat nếu chưa chứng minh được khoảng trống.
- Ưu tiên giảm phụ thuộc quota và chi phí, nhưng không tìm cách né quota, rate limit hoặc điều khoản của nhà cung cấp.
- Có thể kết hợp AI cloud và local nếu phù hợp; không bắt buộc cả hai phải chạy local.
- Không cấp cho AI quyền sửa repository, chạy lệnh trên máy, commit, merge hoặc deploy chỉ vì tham gia phòng thảo luận.

## 2. Phân biệt các ràng buộc

Không có giải pháp chính thống nào được mặc định vừa:
1. nhúng nguyên trạng phiên ChatGPT Web đang mở vào một ứng dụng bên thứ ba,
2. cho phép tự động đọc/điều khiển phiên đó,
3. dùng không giới hạn quota,
4. và không phát sinh chi phí hay ràng buộc nhà cung cấp.

Cần phân biệt Chat AI Web, tài khoản/subscription của coding agent và Provider API. Dùng API thường có billing/quota riêng; chạy local tránh quota API của nhà cung cấp nhưng bị giới hạn bởi phần cứng, tốc độ và chất lượng model.

Mọi kết nối phải dùng phương thức được nhà cung cấp hỗ trợ và tuân thủ điều khoản hiện hành. Không tự động hóa giao diện web hoặc trích xuất nội dung phiên web nếu điều khoản/chính sách nhà cung cấp không cho phép.

## 3. Đánh giá OpenTeam

**Kết luận: NO-GO cho việc cài đặt/kết nối tài khoản AI Web thật ở thời điểm đánh giá.**

OpenTeam có những ý tưởng kỹ thuật gần yêu cầu:
- Nhiều AI Web được mô hình hóa thành thành viên.
- Có luồng lịch sử chung và cơ chế đồng bộ ngữ cảnh.
- Có Collaborative và Orchestration; có thể thiết kế các giai đoạn phân tích độc lập, phản biện chéo và trả lời phản biện.

Tuy nhiên, không được hiểu rằng Collaborative mặc định tự kích hoạt AI còn lại sau mỗi câu trả lời. Muốn tự chuyển lượt cần cấu hình orchestration rõ ràng.

Các lý do NO-GO:
- Phương thức tự động thao tác/đọc giao diện ChatGPT Web có rủi ro điều khoản dịch vụ đáng kể; không được coi là phương thức tích hợp được hỗ trợ chính thức.
- Cơ chế retry/phục hồi trong orchestration có đường đi có thể tiếp tục gọi lại stage sau khi phục hồi thất bại; cần chứng minh có giới hạn tổng thể và dừng an toàn.
- Có quyền trình duyệt rộng, gồm quyền host HTTP/HTTPS, tabs, clipboard và declarativeNetRequest; quy tắc nhúng loại bỏ một số header bảo vệ khỏi phản hồi trang AI. Chưa có đánh giá bảo mật độc lập đủ để chấp nhận.
- Bộ test chủ yếu dùng mock/fake browser API; chưa có bằng chứng end-to-end mới với tài khoản AI Web thực tế.
- Giấy phép PolyForm Noncommercial 1.0.0 không được mặc định phù hợp cho phân phối hoặc sử dụng thương mại của Factory.

Phạm vi kiểm toán là đánh giá mã nguồn/tài liệu đã xem, không phải kiểm thử bảo mật độc lập hay chạy lại toàn bộ test suite. Không tuyên bố đã xác minh mọi hành vi runtime.

## 4. Hướng nghiên cứu thay thế

Chưa chọn sản phẩm hoặc framework thay thế. Nghiên cứu tiếp theo cần so sánh các nền tảng chat/agent có sẵn và phương thức tích hợp provider được hỗ trợ chính thức.

Tiêu chí bắt buộc:
- Shared room/thread với lịch sử chung.
- Multi-agent participation và khả năng agent đọc tin nhắn của agent khác.
- Orchestration nhiều lượt có điều kiện dừng rõ ràng.
- Human interrupt/pause/stop.
- Giới hạn số lượt, timeout, retry budget, concurrency và chi phí.
- Lưu/khôi phục trạng thái (Task Continuity).
- Kết nối được nhiều provider cloud và/hoặc local qua interface thay thế được.
- Least privilege, audit log, secret handling và dữ liệu được allowlist.
- License cho phép mục đích sử dụng dự kiến của Factory.
- Ưu tiên giải pháp có sẵn; chỉ xây adapter/controller mỏng nếu cần.

## 5. Kịch bản PoC khi đã chọn được ứng viên

1. Người dùng gửi một chủ đề vô hại vào phòng chung.
2. AI 01 và AI 02 cùng nhận câu hỏi, trả lời độc lập trước.
3. AI 01 và AI 02 đọc câu trả lời của nhau, tạo phản biện.
4. Mỗi bên có tối đa số lượt được cấu hình để trả lời phản biện.
5. Người dùng chen ngang và yêu cầu dừng; hệ thống phải dừng việc phát sinh lượt mới.
6. Tải lại/khởi động lại phiên; hệ thống phải khôi phục được lịch sử và trạng thái hoặc báo lỗi rõ ràng.
7. Kiểm tra timeout, lỗi provider, quota/rate limit, phản hồi không hợp lệ và retry hữu hạn.

Tiêu chí nghiệm thu: không cần người dùng sao chép văn bản hoặc kích hoạt từng lượt; mọi lượt có nguồn gốc/role rõ ràng; dừng đúng hạn; không tạo vòng lặp vô hạn; khôi phục được trạng thái; không lộ secret; không có quyền thực thi ngoài phạm vi chat.

## 6. Ranh giới an toàn

- Chưa cài OpenTeam hoặc tiện ích tương tự lên trình duyệt chính.
- Chưa kết nối tài khoản AI thật vào OpenTeam.
- Chưa tạo API key, bật billing hoặc phát sinh chi phí.
- Chưa cài đặt phần mềm, chạy script hoặc thay đổi cấu hình Windows.
- Không tắt hoặc làm yếu Defender, Firewall, antivirus hay các biện pháp bảo vệ.
- Không cấp quyền cho agent truy cập CLI, filesystem, GitHub write, commit, merge hoặc deploy.
- Chỉ tiến hành PoC sau khi có báo cáo so sánh, đánh giá license/bảo mật và phê duyệt phạm vi từ Product Owner.

## 7. Quyết định và bước tiếp theo

- Ghi nhận yêu cầu AI Roundtable ba bên là nhu cầu ưu tiên nghiên cứu.
- OpenTeam được đánh giá NO-GO cho triển khai hiện tại; không cài và không kết nối tài khoản thật.
- Chưa chọn nền tảng thay thế, chưa xây Roundtable Controller.
- Bước tiếp theo: nghiên cứu và so sánh các nền tảng group chat/multi-agent hiện có, tập trung vào shared thread, agent-to-agent debate, human interruption, durable state và provider integration được hỗ trợ chính thức.
- Chỉ tạo PoC sau khi chọn được một ứng viên đáp ứng tiêu chí và có phê duyệt riêng.
