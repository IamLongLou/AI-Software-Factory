# Product Brief

> **BLUF:** nêu vấn đề, người dùng, kết quả và quyết định cần PO duyệt ngay đầu brief. Áp dụng **Tinh-gọn-mạnh**: câu ngắn, chủ động, không lặp; giữ đủ requirement, acceptance, constraint và evidence. Đây là hợp đồng scope/architecture cho lần dựng ban đầu bằng Google AI Studio.

## Thông tin bàn giao

- Handoff ID: `<PROJECT-YYYYMMDD-###>`
- Product ID: `<stable-product-id>`
- Tên sản phẩm: `<name>`
- Product Owner: `User`
- Phiên bản brief: `1.0`
- Trạng thái: `DRAFT | APPROVED_FOR_BUILD`
- Handoff trước đó: `None | <handoff-id>`
- GitHub repository chuẩn: `<owner/repository>`
- Đích tiếp nhận AI Studio: `<branch bàn giao hoặc kho tiếp nhận đã được phê duyệt>`

## 1. Mục tiêu sản phẩm

Mở đầu bằng một câu nêu vấn đề và kết quả cần đạt; sau đó ghi người dùng, tác động và tiêu chí thành công.

## 2. Hành trình người dùng và yêu cầu cốt lõi

Chỉ liệt kê hành trình cần thiết cho lần bàn giao. Mỗi requirement có ID ổn định, mô tả kiểm chứng được và acceptance criteria; không lặp cùng một ý ở nhiều dòng.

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

Mô tả path, entry point, module, interface và naming cần thiết; dùng cây thư mục khi giúp loại bỏ mơ hồ.

## 6. Hợp đồng tích hợp

Nêu module owner, API/IPC contract, data flow, error handling và permission. Không tự tạo credential hoặc khẳng định limit chưa có nguồn.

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
- Có `AI_STUDIO_HANDOFF.md` và `manifest.json`.
- Mọi kết quả test được tuyên bố đều kèm lệnh chính xác và kết quả thực tế.
- Kiểm tra chưa chạy được đánh dấu `NOT_RUN`.
- Xác định được repository GitHub và revision đã đồng bộ chính xác.
- Không có credential, dữ liệu cá nhân hoặc nội dung chưa được phép công bố trong artifact bàn giao.

## 10. Câu hỏi còn mở và giả định

| ID | Câu hỏi/giả định | Tác động | Người phụ trách | Cần giải quyết trước khi lập trình? |
|---|---|---|---|---|
| Q-001 | ... | ... | Product Owner / AI | Yes / No |

## 11. Product Owner phê duyệt

- Phạm vi đã duyệt: `YES | NO`
- Kiến trúc đã duyệt: `YES | NO`
- Cho phép dựng scaffold ban đầu: `YES | NO`
- Ghi chú/ngày chấp thuận: `<explicit approval>`

Nếu bất kỳ mục phê duyệt nào là `NO` hoặc để trống, AI Studio không được coi brief là quyền triển khai quyết định đó.
