# Phạm vi và tiêu chí bàn giao Google AI Studio Build

**BLUF:** tạo đúng scaffold/prototype trong Product Brief đã duyệt; không tự quyết định scope/architecture. Áp dụng **Tinh-gọn-mạnh**: yêu cầu cụ thể, câu chủ động, bỏ lặp; giữ path, contract, security, test và acceptance.


## Tiêu chí bàn giao

- Cấu trúc project phù hợp với Product Brief.
- Sai lệch so với kiến trúc đã duyệt được liệt kê đầy đủ.
- Dependency và biến môi trường được ghi rõ; không ghi giá trị secret.
- Mọi kiểm thử được báo cáo bằng lệnh và kết quả thực tế.
- Kiểm tra chưa chạy phải ghi `NOT_RUN`; preview trực quan phải ghi `PREVIEW_ONLY`.
- Xác định đúng repository, branch và commit đã đồng bộ.
- Gói bàn giao không chứa credential, dữ liệu cá nhân hoặc nội dung chưa được phép công bố.
