# Bộ nhớ vận hành AI Team

**Không gian:** Bộ nhớ vận hành AI Team  
**Repository:** `IamLongLou/AI-Software-Factory` (Public)  
**Đối tượng sử dụng:** Product Owner, AI assistant/agent được giao quyền phù hợp; Orchestrator tương lai chỉ được đọc phần context đã được phép.

## Mục đích

Thư mục này lưu quyết định Factory đã duyệt, trạng thái điều phối, hồ sơ công bố thông tin và bối cảnh vận hành được phép chia sẻ giữa các project. Nó không thay thế bộ nhớ/trạng thái riêng của từng project. `APPROVED_DECISIONS.md` là sổ quyết định; `SESSION_STATE.md` là snapshot hỗ trợ khôi phục; `FACTORY_STATE.md` ở root vẫn là trang trạng thái toàn Factory. Tra `../../FILE_MAP.md` để xác định đúng vai trò từng file.

Vì repository là Public, mọi nội dung trong thư mục này đều có thể được người ngoài đọc. Chỉ ghi thông tin kỹ thuật/vận hành cần thiết và đã được phép công bố. Không lưu credential, dữ liệu cá nhân, dữ liệu người dùng thật hoặc nội dung chưa được duyệt.

## Các tệp

- `SESSION_STATE.md` — trạng thái vận hành hiện tại của toàn Factory.
- `APPROVED_DECISIONS.md` — quyết định Factory đã được Product Owner chấp thuận.
- `BRIDGE_CONTRACT.md` — quy trình xem xét, làm sạch và công bố thông tin đã được duyệt.
- `SESSION_LOG_TEMPLATE.md` — mẫu nhật ký phiên vận hành của AI Team.
- `bridge-records/` — hồ sơ các quyết định/cập nhật quan trọng đã được phép ghi nhận công khai.

Trạng thái, task board, ADR, bằng chứng kiểm thử và handoff riêng của project nằm trong `projects/<project-id>/`.

## Chính sách điểm lưu

1. Ghi nhận sau quyết định quan trọng đã duyệt, cột mốc có ý nghĩa, kết quả được xác minh, trở ngại được giải quyết hoặc yêu cầu rõ ràng của Product Owner.
2. Ghi ngày, Project ID, repository, branch, commit SHA, tệp thay đổi, lệnh thực sự đã chạy, kết quả, vấn đề còn mở và hành động tiếp theo.
3. Chỉ ghi nội dung cần thiết cho vận hành Factory và đã được phép công bố.
4. Không lưu credential, API key, Telegram token/API hash, session, dữ liệu backup thật, dữ liệu cá nhân hoặc secret.
5. Không đưa nội dung trao đổi chưa được duyệt công khai, bản nháp cá nhân hoặc dữ liệu nhạy cảm vào nhật ký.
6. Tách rõ quyết định đã duyệt, đề xuất, câu hỏi còn mở và kết quả đã xác minh.

## Thứ tự khôi phục bối cảnh

1. Đọc AI_CONTEXT.md, PROJECTS.md và FACTORY_STATE.md ở root.
2. Đọc `ai-coordination/AI_WORKFLOW.md` và thư mục bộ nhớ này.
3. Xác định project được giao trong PROJECTS.md.
4. Đọc README.md, AI_CONTEXT.md, PROJECT_STATE.md và task board của project đó.
5. Xác minh branch, commit nền và phạm vi task chính xác.

## Quyền kiểm soát của con người

Người dùng vẫn là Commander và người ra quyết định cuối cùng. Agent có thể cập nhật trạng thái vận hành trong phạm vi quyền hạn, nhưng không được âm thầm thay đổi phạm vi project, kiến trúc đã duyệt, chính sách bảo mật, hành vi production hoặc merge code vào main.
