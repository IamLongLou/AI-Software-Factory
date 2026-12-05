# Phạm vi và tiêu chí bàn giao Google AI Studio Build

**Kết luận trước:** chỉ tạo bộ khung/bản mẫu thử nghiệm đúng với Bản mô tả sản phẩm đã được duyệt; không tự quyết định phạm vi hoặc kiến trúc. Áp dụng cách làm **tinh-gọn-mạnh**: yêu cầu cụ thể, câu chủ động, bỏ ý lặp; giữ nguyên đường dẫn, giao ước tích hợp, bảo mật, kiểm thử và tiêu chí nghiệm thu.

## Tiêu chí bàn giao

- Cấu trúc dự án phù hợp với Bản mô tả sản phẩm.
- Liệt kê đầy đủ mọi điểm khác biệt so với kiến trúc đã duyệt.
- Ghi rõ thư viện phụ thuộc và biến môi trường; không ghi giá trị bí mật.
- Báo cáo mọi kiểm thử bằng câu lệnh và kết quả thực tế.
- Kiểm tra chưa chạy phải ghi `NOT_RUN`; bản xem trước trực quan phải ghi `PREVIEW_ONLY`.
- Xác định chính xác kho mã, nhánh và commit đã đồng bộ.
- Gói bàn giao không chứa thông tin xác thực, dữ liệu cá nhân hoặc nội dung chưa được phép công bố.
