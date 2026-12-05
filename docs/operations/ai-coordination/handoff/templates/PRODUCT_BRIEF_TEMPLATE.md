# Bản mô tả sản phẩm

> **Kết luận trước:** nêu vấn đề, người dùng, kết quả và quyết định cần Chủ sở hữu sản phẩm duyệt ngay đầu tài liệu. Áp dụng cách làm tinh-gọn-mạnh: câu ngắn, chủ động, không lặp; giữ đủ yêu cầu, tiêu chí nghiệm thu, ràng buộc và bằng chứng. Đây là thỏa thuận về phạm vi/kiến trúc cho lần dựng ban đầu bằng Google AI Studio.

## Thông tin bàn giao

- Mã bàn giao: `<PROJECT-YYYYMMDD-###>`
- Mã sản phẩm: `<stable-product-id>`
- Tên sản phẩm: `<name>`
- Chủ sở hữu sản phẩm: `User`
- Phiên bản bản mô tả: `1.0`
- Trạng thái: `DRAFT | APPROVED_FOR_BUILD`
- Bàn giao trước đó: `None | <handoff-id>`
- Kho mã GitHub chuẩn: `<owner/repository>`
- Đích tiếp nhận AI Studio: `<nhánh bàn giao hoặc kho tiếp nhận đã được phê duyệt>`

## 1. Mục tiêu sản phẩm

Mở đầu bằng một câu nêu vấn đề và kết quả cần đạt; sau đó ghi người dùng, tác động và tiêu chí thành công.

## 2. Hành trình người dùng và yêu cầu cốt lõi

Chỉ liệt kê hành trình cần thiết cho lần bàn giao. Mỗi yêu cầu có mã ổn định, mô tả kiểm chứng được và tiêu chí chấp nhận; không lặp cùng một ý ở nhiều dòng.

| Mã | Yêu cầu | Mức ưu tiên | Tiêu chí chấp nhận |
|---|---|---|---|
| REQ-001 | ... | Bắt buộc | ... |

## 3. Những nội dung rõ ràng không thuộc phạm vi

Liệt kê tính năng, tích hợp, chuyển đổi dữ liệu, triển khai và thao tác thực tế không được thực hiện trong lần bàn giao này.

## 4. Kiến trúc và công nghệ đã được duyệt

| Khu vực | Lựa chọn đã duyệt | Ghi chú/ràng buộc |
|---|---|---|
| Khung ứng dụng máy tính | ... | ... |
| Giao diện | ... | ... |
| Phần máy chủ | ... | ... |
| Cơ sở dữ liệu | ... | ... |
| Dịch vụ bên ngoài | ... | ... |
| Công cụ build/kiểm thử | ... | ... |

Chỉ đánh dấu **đã duyệt** nếu Chủ sở hữu sản phẩm đã chấp thuận rõ ràng. Các phương án thay thế phải nằm trong phần Câu hỏi còn mở.

## 5. Cấu trúc dự án ban đầu bắt buộc

Mô tả đường dẫn, điểm vào, mô-đun, giao diện và quy tắc đặt tên cần thiết; dùng cây thư mục khi giúp loại bỏ sự mơ hồ.

## 6. Thỏa thuận tích hợp

Nêu người phụ trách mô-đun, giao ước API/IPC, luồng dữ liệu, xử lý lỗi và quyền truy cập. Không tự tạo thông tin xác thực hoặc khẳng định giới hạn chưa có nguồn.

## 7. Ràng buộc bảo mật và quyền riêng tư

- Không đưa khóa API, mật khẩu, token, phiên đăng nhập hoặc dữ liệu cá nhân vào Git.
- Dùng dữ liệu giả lập/đã ẩn danh.
- Không thực hiện thao tác thật với tài khoản/dữ liệu người dùng.
- Không triển khai hoặc công khai sản phẩm nếu chưa được duyệt rõ ràng.

## 8. Yêu cầu chất lượng

Nêu yêu cầu về kiểm thử đơn vị/tích hợp, khả năng tiếp cận, tính dễ sử dụng, hiệu năng, khả năng phục hồi, ghi nhật ký và đóng gói. Phân biệt yêu cầu của bộ khung ban đầu với các giai đoạn sau.

## 9. Tiêu chí chấp nhận bàn giao AI Studio

Chỉ chấp nhận khi:
- Cấu trúc dự án bắt buộc tồn tại.
- Tuân theo kiến trúc đã duyệt hoặc liệt kê rõ các điểm khác biệt.
- Không có thông tin bí mật hoặc dữ liệu người dùng thật.
- Có `AI_STUDIO_HANDOFF.md` và `manifest.json`.
- Mọi kết quả kiểm thử được tuyên bố đều kèm lệnh chính xác và kết quả thực tế.
- Kiểm tra chưa chạy được đánh dấu `NOT_RUN`.
- Xác định chính xác kho mã GitHub và phiên bản đã đồng bộ.
- Sản phẩm bàn giao không chứa thông tin xác thực, dữ liệu cá nhân hoặc nội dung chưa được phép công bố.

## 10. Câu hỏi còn mở và giả định

| Mã | Câu hỏi/giả định | Tác động | Người phụ trách | Cần giải quyết trước khi lập trình? |
|---|---|---|---|---|
| Q-001 | ... | ... | Chủ sở hữu sản phẩm / AI | Có / Không |

## 11. Chủ sở hữu sản phẩm phê duyệt

- Phạm vi đã duyệt: `YES | NO`
- Kiến trúc đã duyệt: `YES | NO`
- Cho phép dựng bộ khung ban đầu: `YES | NO`
- Ghi chú/ngày chấp thuận: `<chấp thuận rõ ràng>`

Nếu bất kỳ mục phê duyệt nào là `NO` hoặc để trống, AI Studio không được coi bản mô tả là quyền triển khai quyết định đó.
