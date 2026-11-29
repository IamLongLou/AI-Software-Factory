# Independent Review Report — ChatGPT

## Hướng dẫn
Mỗi lượt review phải gắn với một commit SHA hoặc Pull Request cụ thể. Không review “dự án nói chung” khi chưa xác định phiên bản code.

## Review hiện tại
- **Trạng thái:** Chưa thực hiện review code cho Technical Spike.
- **Repository:** IamLongLou/SaoLuuTelegram
- **Branch/Commit:** Chưa áp dụng.
- **Phạm vi:** Chưa có code implementation để review trong task Technical Spike.
- **Ghi chú:** Các phát hiện QA trước đây được lưu trong `QA_CORRECTIONS.md`; không xem đó là bằng chứng đã chạy test trên Windows.

## Template cho mỗi lượt review

### Thông tin
- Ngày:
- Reviewer:
- Task ID:
- Pull Request:
- Commit SHA:
- Phạm vi file:
- Môi trường kiểm tra:

### Kết quả tổng quan
- Verdict: APPROVE / REQUEST_CHANGES / COMMENT
- Tóm tắt:
- Test đã tự chạy:
- Test chưa chạy:

### Findings

| ID | Severity | File / vị trí | Trạng thái | Mô tả | Đề xuất sửa | Test xác nhận |
|---|---|---|---|---|---|---|
| REV-001 | Medium | ... | Needs verification | ... | ... | ... |

### Kiểm tra bảo mật
- [ ] Không có token/API Hash/session/mật khẩu.
- [ ] Không có dữ liệu người dùng hoặc database thật.
- [ ] Không có lệnh xóa dữ liệu không được duyệt.
- [ ] Không có dependency/API trả phí ngoài phạm vi.
- [ ] Electron IPC không mở quyền Node.js không cần thiết.

### Quyết định
- [ ] Có thể tích hợp.
- [ ] Cần sửa rồi review lại.
- [ ] Cần thêm bằng chứng/test.
- [ ] Chuyển Product Owner quyết định.

Không ghi APPROVE nếu còn finding Critical/High chưa được xử lý hoặc chấp nhận.
