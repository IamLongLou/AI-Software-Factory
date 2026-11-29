# Product Brief

> Tài liệu được chuẩn bị qua ChatGPT Web. Đây là hợp đồng về phạm vi sản phẩm và kiến trúc đã được duyệt cho lần dựng nền tảng ban đầu bằng Google AI Studio.

## Thông tin bàn giao

- Handoff ID: \`<PROJECT-YYYYMMDD-###>\`
- Product ID: \`<stable-product-id>\`
- Tên sản phẩm: \`<name>\`
- Product Owner: \`User\`
- Phiên bản brief: \`1.0\`
- Trạng thái: \`DRAFT | APPROVED_FOR_BUILD\`
- Handoff trước đó: \`None | <handoff-id>\`
- GitHub repository chuẩn: \`<owner/repository>\`
- Đích intake AI Studio: \`<branch riêng hoặc repository staging Private>\`

## 1. Mục tiêu sản phẩm

Mô tả vấn đề, người dùng mục tiêu và kết quả mong muốn bằng ngôn ngữ dễ hiểu.

## 2. Hành trình người dùng và yêu cầu cốt lõi

Liệt kê tập hợp nhỏ nhất nhưng đầy đủ các hành trình cần có cho nền tảng ban đầu. Mỗi yêu cầu cần mã ID ổn định, ví dụ \`REQ-001\`.

| ID | Yêu cầu | Ưu tiên | Tiêu chí chấp nhận |
|---|---|---|---|
| REQ-001 | ... | Must | ... |

## 3. Những nội dung rõ ràng không thuộc phạm vi

Liệt kê tính năng, tích hợp, migration, deployment và thao tác thực tế không được triển khai trong lần bàn giao này.

## 4. Kiến trúc và công nghệ đã được duyệt

| Khu vực | Lựa chọn đã duyệt | Ghi chú/ràng buộc |
|---|---|---|
| Desktop shell | ... | ... |
| Frontend | ... | ... |
| Backend | ... | ... |
| Cơ sở dữ liệu | ... | ... |
| Dịch vụ bên ngoài | ... | ... |
| Công cụ build/test | ... | ... |

Chỉ đánh dấu **đã duyệt** nếu Product Owner đã chấp thuận rõ. Các phương án thay thế phải nằm trong Câu hỏi còn mở.

## 5. Cấu trúc project ban đầu bắt buộc

Mô tả thư mục, entry point, module, interface và quy ước đặt tên cần có. Có thể kèm cây thư mục đề xuất.

## 6. Hợp đồng tích hợp

Mô tả ranh giới module, API/IPC contract, luồng dữ liệu, xử lý lỗi và quyền sở hữu. Không tự tạo credential hoặc giới hạn dịch vụ chưa được tài liệu hóa.

## 7. Ràng buộc bảo mật và quyền riêng tư

- Không đưa API key, mật khẩu, token, session hoặc dữ liệu cá nhân vào Git.
- Dùng dữ liệu giả lập/đã ẩn danh.
- Không thực hiện thao tác thực với tài khoản/dữ liệu người dùng.
- Không deploy hoặc công khai sản phẩm nếu chưa được duyệt rõ.

## 8. Yêu cầu chất lượng

Nêu unit/integration test, accessibility, usability, performance, resilience, logging và yêu cầu đóng gói. Phân biệt yêu cầu của scaffold ban đầu với các giai đoạn sau.

## 9. Tiêu chí chấp nhận bàn giao AI Studio

Chỉ chấp nhận khi:
- Cấu trúc project bắt buộc tồn tại.
- Kiến trúc đã duyệt được tuân theo hoặc sai lệch được liệt kê rõ.
- Không có secret hoặc dữ liệu người dùng thật.
- Có \`AI_STUDIO_HANDOFF.md\` và \`manifest.json\`.
- Mọi kết quả test được tuyên bố đều kèm lệnh chính xác và kết quả thực tế.
- Kiểm tra chưa chạy được đánh dấu \`NOT_RUN\`.
- Xác định được repository GitHub và revision đã đồng bộ chính xác.
- Không có transcript hội thoại hoặc prompt nội bộ trong artifact được đưa lên repository Public.

## 10. Câu hỏi còn mở và giả định

| ID | Câu hỏi/giả định | Tác động | Người phụ trách | Cần giải quyết trước khi lập trình? |
|---|---|---|---|---|
| Q-001 | ... | ... | Product Owner / AI | Yes / No |

## 11. Product Owner phê duyệt

- Phạm vi đã duyệt: \`YES | NO\`
- Kiến trúc đã duyệt: \`YES | NO\`
- Cho phép dựng scaffold ban đầu: \`YES | NO\`
- Ghi chú/ngày chấp thuận: \`<explicit approval>\`

Nếu bất kỳ mục phê duyệt nào là \`NO\` hoặc để trống, AI Studio không được coi brief là quyền triển khai quyết định đó.
