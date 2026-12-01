# Phạm vi và tiêu chí bàn giao Google AI Studio Build

**BLUF:** tạo đúng scaffold/prototype trong Product Brief đã duyệt; không tự quyết định scope/architecture. Áp dụng **Tinh-gọn-mạnh**: yêu cầu cụ thể, câu chủ động, bỏ lặp; giữ path, contract, security, test và acceptance.

## Nguyên tắc thực hiện

- Chỉ triển khai nội dung nằm trong Product Brief đã được duyệt.
- Giữ nguyên stack, kiến trúc và ranh giới module đã được chấp thuận.
- Không tự mở rộng phạm vi hoặc thay đổi công nghệ nền tảng.
- Không đưa credential, dữ liệu cá nhân hoặc dữ liệu người dùng thật vào mã nguồn.
- Không thực hiện thao tác production hoặc thao tác Telegram thật nếu chưa được cho phép.
- Mọi thay đổi phải được ghi nhận trong báo cáo bàn giao và manifest.

## Tiêu chí bàn giao

- Cấu trúc project phù hợp với Product Brief.
- Sai lệch so với kiến trúc đã duyệt được liệt kê đầy đủ.
- Dependency và biến môi trường được ghi rõ; không ghi giá trị secret.
- Mọi kiểm thử được báo cáo bằng lệnh và kết quả thực tế.
- Kiểm tra chưa chạy phải ghi `NOT_RUN`; preview trực quan phải ghi `PREVIEW_ONLY`.
- Xác định đúng repository, branch và commit đã đồng bộ.
- Gói bàn giao không chứa credential, dữ liệu cá nhân hoặc nội dung chưa được phép công bố.
