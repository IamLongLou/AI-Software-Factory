# Bộ nhớ vận hành AI Team

**Không gian:** Bộ nhớ vận hành AI Team  
**Repository chuẩn:** \`IamLongLou/AI-Software-Factory\` (Public)  
**Đối tượng sử dụng:** Product Owner, PowerShell Orchestrator và AI Agent được giao quyền phù hợp.

## Mục đích

Thư mục này lưu quyết định Factory đã duyệt, trạng thái điều phối, bridge record đã làm sạch và bối cảnh vận hành được phép chia sẻ giữa các project. Nó không thay thế bộ nhớ/trạng thái riêng của từng project.

Vì repository là Public, mọi nội dung trong thư mục này đều có thể được người ngoài đọc. Chỉ ghi thông tin kỹ thuật/vận hành đã được phép công khai. Không lưu hội thoại riêng, prompt nội bộ/thử nghiệm, credential hoặc dữ liệu cá nhân.

## Hai không gian bộ nhớ độc lập

| Không gian bộ nhớ | Nơi lưu | Nội dung | Quyền truy cập |
|---|---|---|---|
| Bộ nhớ thảo luận ChatGPT | Repository Private riêng | Hội thoại theo phiên, phân tích, lý do lựa chọn, phương án, prompt nội bộ và chủ đề còn mở | Chỉ người dùng và ChatGPT Web |
| Bộ nhớ vận hành AI Team | \`IamLongLou/AI-Software-Factory\` (Public) | Quy tắc Factory đã duyệt, trạng thái dùng chung, bridge record đã làm sạch và bối cảnh điều phối được phép công khai | Công khai; Agent chỉ sử dụng trong phạm vi công việc được giao |

Không cấp quyền cho Orchestrator, AI Studio hoặc coding Agent truy cập Bộ nhớ thảo luận ChatGPT. Chỉ thông tin được người dùng chấp thuận rõ ràng và đã làm sạch mới được chuyển qua \`BRIDGE_CONTRACT.md\`.

## Các tệp

- \`SESSION_STATE.md\` — trạng thái vận hành hiện tại của toàn Factory.
- \`APPROVED_DECISIONS.md\` — quyết định Factory đã được Product Owner chấp thuận.
- \`BRIDGE_CONTRACT.md\` — quy tắc chuyển thông tin đã duyệt từ bộ nhớ riêng.
- \`SESSION_LOG_TEMPLATE.md\` — mẫu nhật ký phiên vận hành của AI Team.
- \`bridge-records/\` — lịch sử các lần chuyển nội dung đã được chấp thuận.

Trạng thái, task board, ADR, bằng chứng kiểm thử và handoff riêng của project nằm trong \`projects/<project-id>/\`.

## Chính sách điểm lưu

1. Lưu sau quyết định quan trọng đã duyệt, cột mốc có ý nghĩa, kết quả được xác minh, trở ngại được giải quyết hoặc yêu cầu rõ ràng của người dùng.
2. Ghi ngày, Project ID, repository, branch, commit SHA, tệp thay đổi, lệnh thực sự đã chạy, kết quả, vấn đề còn mở và hành động tiếp theo.
3. Không tuyên bố có đồng bộ chat nền hoặc tự động phát hiện lúc đóng tab.
4. Lưu bản tóm tắt có cấu trúc, không lưu transcript chat thô theo mặc định.
5. Không lưu credential, API key, Telegram token/API hash, session, dữ liệu backup thật, dữ liệu cá nhân hoặc secret.
6. Không ghi prompt nội bộ/thử nghiệm vào repository Public. Nếu cần lưu prompt, hãy lưu trong bộ nhớ Private.

## Thứ tự khôi phục bối cảnh

1. Đọc AI_CONTEXT.md, PROJECTS.md và FACTORY_STATE.md ở root.
2. Đọc \`ai-coordination/AI_WORKFLOW.md\` và thư mục bộ nhớ này.
3. Xác định project được giao trong PROJECTS.md.
4. Đọc README.md, AI_CONTEXT.md, PROJECT_STATE.md và task board của project đó.
5. Xác minh branch, commit nền và phạm vi task chính xác.

Orchestrator không được đọc, clone hoặc yêu cầu credential để truy cập repository Bộ nhớ thảo luận ChatGPT Private.

## Quyền kiểm soát của con người

Người dùng vẫn là Commander và người ra quyết định cuối cùng. Agent có thể cập nhật trạng thái vận hành trong phạm vi quyền hạn, nhưng không được âm thầm thay đổi phạm vi project, kiến trúc đã duyệt, chính sách bảo mật, hành vi production hoặc merge code vào main.
