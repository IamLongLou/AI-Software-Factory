# Bridge Contract — Review và công bố thông tin

**Mục tiêu:** chỉ chuyển tri thức đã xác minh, được PO cho phép và đã làm sạch vào Factory Public.

## Nguồn context riêng

Kho transcript do PO chỉ định: `IamLongLou/Luu-tru-phien-chat-AI-ChatGPT` (Private), hiện có `conversations/chatgpt/telegram-backup/05.md`–`20.md` và `INDEX.md`.

Kho này lưu transcript/context, **không phải quyết định đã duyệt**. Không giả định agent Public được quyền đọc. Chỉ dùng khi PO cung cấp/cấp quyền; không sao chép transcript riêng tư sang Factory Public.

## Quy tắc công bố

- PO quyết định nội dung và phạm vi được công bố.
- Chỉ decision đã duyệt mới làm baseline triển khai; gắn nhãn PROPOSED/OPEN_QUESTION/VERIFIED_RESULT rõ ràng.
- Nội dung mới hơn không mặc nhiên đã được duyệt.
- Review nguồn, trạng thái, dữ liệu nhạy cảm và quyền trước commit.
- Áp dụng **Triết lý Tinh-gọn-mạnh** cho phần diễn giải; giữ nguyên raw evidence cần truy vết.

**Có thể ghi:** approved requirements/acceptance, architecture decisions, evaluated technology/status, task spec, verified results, open questions liên quan và liên kết file/branch/commit/PR.

**Không công bố:** API key/password/token/Bot Token/API hash/session/private key/cookie; message/backup thật; personal data; thông tin nhận diện không cần thiết; private conversation; draft/chỉ dẫn chưa được duyệt; proposal trình bày như quyết định.

## Hồ sơ cập nhật tối thiểu

Reference/Task ID · ngày · Project ID · tiêu đề · status · người duyệt · file đích · evidence/commit · dữ liệu đã redacted · xác nhận quyền công bố.

Chỉ APPROVED được đổi baseline. PROPOSED/OPEN_QUESTION chỉ làm context, không tự triển khai.

## Quy trình

1. Xác định mục đích và đối tượng đọc.
2. Xác minh bằng brief, decision, commit hoặc evidence.
3. Phân loại approved/proposed/open/verified.
4. Redact secret, personal/private data và chi tiết không cần.
5. PO xác nhận nội dung/phạm vi công bố.
6. Ghi đúng file/project; cập nhật link liên quan.

## Xung đột và định tuyến

Nếu tài liệu mâu thuẫn: kiểm tra approval rõ ràng của PO → decision chuẩn của project → Git state. Nếu chưa rõ, dừng và hỏi PO; không suy luận từ ngày sửa.

Mỗi update project phải nêu Project ID và lưu dưới `projects/<project-id>/`; policy Factory ở `docs/operations/ai-coordination/`.