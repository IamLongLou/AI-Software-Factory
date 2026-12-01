# AI Team — Operational Memory

**Repository:** `IamLongLou/AI-Software-Factory` (Public). Chỉ lưu thông tin kỹ thuật/vận hành cần thiết và được phép công khai.

## Vai trò từng file

| File | Nguồn chuẩn cho |
|---|---|
| [APPROVED_DECISIONS.md](APPROVED_DECISIONS.md) | Quyết định Factory đã được PO duyệt |
| [SESSION_STATE.md](SESSION_STATE.md) | Snapshot khôi phục phiên; không thay state chuẩn |
| [BRIDGE_CONTRACT.md](BRIDGE_CONTRACT.md) | Technical Knowledge Retention, redaction, Git branch/PR và PO approval |
| [SESSION_LOG_TEMPLATE.md](SESSION_LOG_TEMPLATE.md) | Mẫu nhật ký phiên |
| [bridge-records/](bridge-records/) | Hồ sơ cập nhật đã được phép công bố |

State/task/ADR/test/handoff riêng của project nằm dưới `projects/<project-id>/`. Factory State toàn cục nằm tại [factory-state.md](../../factory-state.md).

## Ghi nhận

Theo MEM-012 và Bridge Contract, mỗi phiên phải rà soát tri thức kỹ thuật có giá trị (cả OPEN và RESOLVED), kiểm tra trùng lặp rồi ghi đúng nguồn Research/project. Hồ sơ đã redacted được phép tạo branch/commit/push/PR theo standing approval; PO review/merge. Không tự merge.

Chỉ lưu quyết định đã duyệt, milestone có giá trị, kết quả được xác minh, blocker được xử lý hoặc yêu cầu PO, cùng hồ sơ nghiên cứu kỹ thuật đang mở/đã giải quyết có giá trị tái sử dụng. Mỗi record nên có ngày, Project ID, repo/branch/SHA, file, hành động/lệnh thực chạy, kết quả, open issue và next action.

Tách rõ APPROVED, PROPOSED, OPEN_QUESTION và VERIFIED_RESULT. Không lưu credential, API key, token/API hash, session, private transcript, dữ liệu cá nhân, backup thật hoặc nội dung chưa được duyệt.

## Khôi phục phiên

1. Đọc root AI_CONTEXT, Projects Index và Factory State.
2. Đọc AI_WORKFLOW và memory phù hợp.
3. Xác định project/task; đọc README, AI_CONTEXT, PROJECT_STATE và task board của project.
4. Xác minh branch, base SHA, issue/PR và phạm vi hiện tại.

PO giữ quyền cuối về scope, architecture, policy, production behavior và merge. Agent chỉ cập nhật trong quyền được giao.