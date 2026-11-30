# Quy ước xem xét và công bố thông tin

## Mục đích

Quy ước này xác định cách đưa yêu cầu, quyết định và kết quả vào hồ sơ vận hành công khai của AI Software Factory. Mục tiêu là bảo đảm thông tin chính xác, có nguồn gốc, đúng trạng thái phê duyệt và không chứa dữ liệu nhạy cảm.

## Nguồn context hội thoại riêng

Kho context hội thoại ChatGPT do Product Owner chỉ định là repository Private:

- Repository: `IamLongLou/Luu-tru-phien-chat-AI-ChatGPT`
- Chuỗi hiện được lưu: `conversations/chatgpt/telegram-backup/05.md` đến `20.md`, cùng `INDEX.md`.
- Repository này giữ transcript và bối cảnh thảo luận; nó không tự động trở thành nguồn quyết định đã duyệt cho Factory.
- Không giả định mọi AI/agent trong repository Public có quyền đọc kho Private. Chỉ dùng transcript/context pack khi Product Owner cung cấp hoặc cấp quyền cụ thể.
- Khi cần chuyển tri thức sang Factory Public, chỉ chuyển phần tóm tắt, yêu cầu hoặc quyết định đã được chọn lọc, làm sạch và được Product Owner cho phép công bố. Không sao chép nguyên văn transcript riêng tư.

## Nguyên tắc

- Product Owner là người quyết định cuối cùng về phạm vi và nội dung được phép công bố.
- Chỉ ghi nhận quyết định đã được Product Owner chấp thuận như cơ sở triển khai.
- Ý tưởng, giả định và phương án chưa được duyệt phải được gắn nhãn rõ ràng.
- Không tự suy diễn rằng nội dung mới hơn đồng nghĩa với nội dung đã được chấp thuận.
- Mọi nội dung đưa lên repository Public phải được rà soát trước khi commit.

## Nội dung có thể ghi nhận

- Yêu cầu sản phẩm và acceptance criteria đã được duyệt.
- Quyết định kiến trúc và ràng buộc đã được duyệt.
- Lựa chọn công nghệ và phương án đã được đánh giá, kèm trạng thái xác minh.
- Task specification, mức ưu tiên và kết quả thực hiện.
- Câu hỏi còn mở liên quan trực tiếp tới công việc.
- Liên kết tới tệp project chuẩn, branch, commit hoặc PR liên quan.
- Bằng chứng kiểm thử đã làm sạch và không chứa dữ liệu nhạy cảm.

## Nội dung không được công bố

- API key, mật khẩu, authentication token, Telegram Bot Token, API hash, session file, private key, cookie hoặc dữ liệu credential.
- Nội dung tin nhắn Telegram thực tế, backup archive thật hoặc dữ liệu riêng tư của người dùng.
- Thông tin cá nhân, đường dẫn ổ đĩa hoặc thông tin nhận diện máy/tài khoản không cần thiết.
- Trao đổi cá nhân, bản nháp chưa duyệt hoặc nội dung chưa được cho phép công bố.
- Ý tưởng chưa duyệt được trình bày như quyết định cuối cùng.

## Hồ sơ ghi nhận

Mỗi cập nhật quan trọng nên có:
- Mã tham chiếu hoặc Task ID.
- Ngày ghi nhận.
- Product/project ID.
- Tiêu đề quyết định hoặc cập nhật.
- Trạng thái: `APPROVED`, `PROPOSED`, `OPEN_QUESTION` hoặc `VERIFIED_RESULT`.
- Người có thẩm quyền chấp thuận.
- Tài liệu/task đích trong AI Software Factory.
- Bằng chứng hoặc commit liên quan.
- Các nội dung đã loại bỏ vì lý do bảo mật/quyền riêng tư.
- Xác nhận nội dung được phép công bố.

Chỉ mục `APPROVED` mới được thay đổi baseline triển khai. `PROPOSED` và `OPEN_QUESTION` chỉ được đưa vào làm bối cảnh khi có ích; phải gắn nhãn rõ và không được triển khai như yêu cầu đã duyệt.

## Trình tự xem xét

1. Xác định mục đích và đối tượng đọc tài liệu.
2. Xác minh nội dung có căn cứ từ brief, quyết định, commit hoặc bằng chứng.
3. Phân biệt rõ nội dung đã duyệt, đề xuất và câu hỏi còn mở.
4. Loại bỏ credential, dữ liệu cá nhân và thông tin không cần thiết.
5. Product Owner xác nhận nội dung cần thiết trước khi công bố.
6. Ghi vào đúng vị trí trong Factory monorepo và cập nhật các liên kết liên quan.

## Giải quyết xung đột

Nếu các tài liệu trong Factory không thống nhất:
1. Kiểm tra chấp thuận rõ ràng mới nhất của Product Owner.
2. Kiểm tra tệp quyết định chuẩn của project và task đang hoạt động.
3. Nếu vẫn mơ hồ, dừng và hỏi Product Owner. Không tự suy luận rằng nội dung mới hơn đương nhiên đã được duyệt.

## Định tuyến trong Monorepo

Mỗi cập nhật thuộc một sản phẩm phải nêu Project ID và đường dẫn đích dưới `projects/<project-id>/`. Quy tắc toàn Factory nằm trong `ai-coordination/`. Tài liệu phải được đặt đúng phạm vi, có liên kết rõ ràng và không chứa dữ liệu chưa được phép công bố.
