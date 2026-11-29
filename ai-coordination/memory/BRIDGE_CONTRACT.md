# Quy ước cầu nối — Bộ nhớ thảo luận ChatGPT → Bộ nhớ vận hành AI Team

## Mục đích

Chỉ chuyển những nội dung cần thiết để AI Team thực thi định hướng đã được Product Owner chấp thuận. Cầu nối này không phải cơ chế sao chép toàn bộ lịch sử và không được làm lộ repository thảo luận ChatGPT Private cho Orchestrator hoặc Agent khác.

Đích nhận là repository AI Software Factory **Public**. Vì vậy, nội dung chuyển qua phải được cho phép công khai, làm sạch và chỉ chứa thông tin kỹ thuật/vận hành cần thiết.

## Hướng chuyển và quyền quyết định

\`\`\`text
Thảo luận ChatGPT riêng
        |
        v
Bộ nhớ thảo luận ChatGPT (Private)
        |
        | Product Owner chấp thuận rõ ràng
        v
Quyết định / Product Brief / Task Specification đã làm sạch
        |
        v
AI Software Factory — Bộ nhớ vận hành AI Team (Public)
        |
        v
PowerShell Orchestrator và AI Agent có phạm vi
\`\`\`

Product Owner là người quyết định một nội dung đã được duyệt hay chưa. Gợi ý, brainstorm, so sánh hoặc giả định chưa xác nhận không phải chỉ thị đã duyệt.

## Nội dung có thể chuyển

- Yêu cầu sản phẩm và acceptance criteria đã duyệt.
- Quyết định kiến trúc và ràng buộc đã duyệt.
- Lựa chọn công nghệ đã duyệt và phương án bị loại khi lý do có ý nghĩa với triển khai.
- Task specification và mức ưu tiên đã làm sạch.
- Câu hỏi còn mở liên quan trực tiếp tới việc chặn triển khai.
- Liên kết tới tệp project chuẩn, branch, commit hoặc PR liên quan.

Chỉ chuyển nếu nội dung cần thiết cho AI Team và có thể chia sẻ công khai.

## Nội dung không được chuyển

- Transcript chat thô đầy đủ theo mặc định.
- Chi tiết cá nhân, nhạy cảm, không liên quan hoặc ghi chú riêng.
- Prompt trao đổi/thử nghiệm nội bộ, chuỗi chỉ dẫn riêng và bản nháp chưa được duyệt công khai.
- API key, mật khẩu, authentication token, Telegram Bot Token, API hash, session file, private key, cookie hoặc dữ liệu credential.
- Nội dung tin nhắn Telegram thực tế, backup archive thật hoặc dữ liệu riêng tư của người dùng.
- Ý tưởng chưa duyệt được trình bày như quyết định cuối cùng.
- Đường dẫn ổ đĩa, tên profile tài khoản hoặc thông tin nhận diện máy cá nhân nếu không cần cho tài liệu kỹ thuật công khai.

## Hồ sơ cầu nối bắt buộc

Mỗi lần chuyển nên tạo một record gồm:
- Bridge ID.
- Ngày và phiên nguồn (không cần công khai nội dung transcript hay tên file riêng nếu không cần thiết).
- Product/project ID.
- Tiêu đề quyết định hoặc brief.
- Trạng thái: \`APPROVED\`, \`PROPOSED\` hoặc \`OPEN_QUESTION\`.
- Ghi chú chấp thuận chính xác của Product Owner đối với nội dung đã duyệt.
- Tài liệu/task đích trong AI Software Factory.
- Ngày chuyển.
- Các nội dung đã loại bỏ vì lý do riêng tư/bảo mật.
- Xác nhận nội dung được phép công khai.

Chỉ mục \`APPROVED\` mới được thay đổi baseline triển khai. \`PROPOSED\` và \`OPEN_QUESTION\` chỉ được đưa vào làm bối cảnh khi có ích; phải gắn nhãn rõ và không được triển khai như yêu cầu.

## Hành vi đồng bộ

- Bộ nhớ thảo luận ChatGPT và AI Software Factory vẫn là hai repository riêng.
- Không cấu hình token rộng để Orchestrator truy cập đồng thời cả hai repository.
- Người dùng hoặc ChatGPT Web chủ động xuất bản bridge record đã duyệt vào repository Public.
- Orchestrator chỉ đọc AI Software Factory; không clone/truy vấn repository Bộ nhớ thảo luận ChatGPT.
- Kết nối GitHub của ChatGPT chỉ được cấp quyền cần thiết; tránh cấp quyền rộng không cần thiết.

## Giải quyết xung đột

Nếu ghi chú trong bộ nhớ ChatGPT và Bộ nhớ AI Team không thống nhất:
1. Kiểm tra chấp thuận rõ ràng mới nhất của Product Owner.
2. Kiểm tra tệp quyết định chuẩn của project và task đang hoạt động.
3. Nếu vẫn mơ hồ, dừng và hỏi Product Owner. Không tự suy luận rằng nội dung mới hơn đương nhiên đã được duyệt.

## Định tuyến trong Monorepo

Mỗi bridge item đã được duyệt thuộc một sản phẩm phải nêu Project ID và đường dẫn đích dưới \`projects/<project-id>/\`. Quy tắc toàn Factory nằm trong \`ai-coordination/memory/\`. Toàn bộ thảo luận ChatGPT và prompt nội bộ vẫn ở repository Private, không sao chép sang repository Public.
