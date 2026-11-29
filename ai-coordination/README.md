# AI Coordination System — SaoLuuTelegram

## Mục đích
Thư mục này là quy trình phối hợp thủ công có kiểm soát giữa Google AI Studio (Gemini), ChatGPT, Gemini Chat và DeepSeek khi phát triển Telegram Auto Backup.

GitHub là **nguồn dữ liệu chuẩn** cho mã nguồn, tài liệu, nhiệm vụ, báo cáo review và lịch sử thay đổi.

> GitHub không tự làm các chatbot nói chuyện với nhau. Mỗi AI chỉ thấy repository khi người dùng đã kết nối/cấp quyền hoặc cung cấp file/diff. Người dùng vẫn phải chuyển giao nhiệm vụ và kết quả giữa các dịch vụ, trừ khi có tích hợp tự động riêng.

## Bắt đầu một phiên AI mới
1. Đọc `../AI_CONTEXT.md`.
2. Đọc `AI_WORKFLOW.md`.
3. Đọc `TASK_BOARD.md`, `../CURRENT_STATUS.md` và `HANDOFF.md`.
4. Đọc `../ARCHITECTURE.md` cùng ADR liên quan đến nhiệm vụ.
5. Xác nhận branch và commit đang được review trước khi nhận việc.

## Vai trò mặc định
- **Google AI Studio Build:** lập trình viên chính; tạo/sửa code và cập nhật repository.
- **Gemini Chat:** trợ lý nghiên cứu, phản biện, đề xuất giải pháp độc lập.
- **ChatGPT:** reviewer/QA độc lập; báo lỗi, đưa patch đề xuất và kiểm tra lại sau sửa.
- **DeepSeek:** trợ lý debug/ý kiến thứ hai; không tự quyết định kiến trúc.
- **Người dùng:** Product Owner; duyệt phạm vi, quyền ghi, tích hợp vào `main` và các quyết định kỹ thuật.

## Tài liệu điều phối
- `AI_WORKFLOW.md`: quy tắc và quy trình.
- `TASK_BOARD.md`: trạng thái công việc.
- `REVIEW_REPORT.md`: báo cáo kiểm tra độc lập.
- `GEMINI_REPORT.md`: ghi nhận ý kiến Gemini phụ trợ.
- `DEEPSEEK_REPORT.md`: ghi nhận ý kiến DeepSeek.
- `HANDOFF.md`: bàn giao giữa các phiên/AI.
- `CHANGELOG.md`: lịch sử hoạt động điều phối.

## Nguyên tắc an toàn
- Không đưa Bot Token, API Hash, session, mật khẩu, file database thật hay dữ liệu cá nhân vào GitHub hoặc báo cáo AI.
- Không chạy upload Telegram thật nếu chưa có môi trường thử nghiệm và sự phê duyệt.
- Không ghi “đã test thành công” nếu không có lệnh, môi trường và kết quả thực thi.
- Không cho hai AI cùng sửa một file/branch đồng thời.
- Không force-push hoặc ghi đè lịch sử.
