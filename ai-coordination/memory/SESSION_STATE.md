# Trạng thái phiên và bàn giao vận hành AI Team

**Mục đích:** Snapshot ngắn để một phiên AI/người cộng tác tiếp theo khôi phục điểm làm việc. File này không phải nguồn trạng thái Factory, sổ quyết định, nhật ký đầy đủ hay bản sao của project state.

**Cập nhật:** 2026-11-30  
**Repository:** `IamLongLou/AI-Software-Factory` — Public monorepo  
**Nguồn trạng thái toàn Factory:** [`FACTORY_STATE.md`](../../FACTORY_STATE.md)  
**Nguồn quyết định đã duyệt:** [`APPROVED_DECISIONS.md`](APPROVED_DECISIONS.md)  
**Nguồn quy tắc thực thi:** [`AI_CONTEXT.md`](../../AI_CONTEXT.md) và [`AI_WORKFLOW.md`](../AI_WORKFLOW.md)

## 1. Điểm bàn giao hiện tại

- Định hướng Factory đã được thống nhất theo nguyên tắc **Adopt → Adapt → Build → Own**, Human-led và Learning Output là ưu tiên tối thượng.
- Baseline công cụ và lộ trình Orchestrator hiện hành được ghi trong `FACTORY_STATE.md`; không chép lại danh sách provider, quota hoặc các quyết định ở đây.
- PR tài liệu hiện tại tập trung làm rõ mục đích/chức năng file, comment trong source và quyền sở hữu nội dung giữa các tài liệu.
- Đợt rà soát giữ nguyên ranh giới MEM-007: Workspace isolation, Gateway-only execution và Restricted GUI. Execution Gateway chưa được triển khai.

## 2. Quy trình khôi phục một phiên mới

1. Đọc `FACTORY_STATE.md` để lấy trạng thái chuẩn và bước tiếp theo của Factory.
2. Đọc `APPROVED_DECISIONS.md` để xác định quyết định còn hiệu lực; không suy diễn nội dung từ tài liệu đề xuất.
3. Đọc `AI_CONTEXT.md` và `AI_WORKFLOW.md` trước khi thao tác trên repository.
4. Xác định project/task đang được giao; đọc README, AI_CONTEXT và PROJECT_STATE của chính project đó.
5. Kiểm tra GitHub branch, commit, issue và PR hiện tại trước khi tiếp tục; không dựa vào snapshot này để suy đoán trạng thái Git mới nhất.
6. Chỉ cập nhật file này khi có điểm dừng/bàn giao mới có ích cho phiên tiếp theo.

## 3. Quy tắc duy trì

- Chỉ ghi: mục tiêu phiên gần nhất, kết quả đã xác minh, điểm dừng, rủi ro đang mở và bước resume.
- Không sao chép nguyên tắc, tool/provider matrix, danh sách quyết định hoặc trạng thái project từ nguồn chuẩn.
- Khi thông tin trong file này khác nguồn chuẩn, luôn ưu tiên `FACTORY_STATE.md`, `APPROVED_DECISIONS.md`, `PROJECT_STATE.md` và trạng thái GitHub thực tế.
- Không lưu secret, credential, private transcript hoặc dữ liệu người dùng thật trong repository Public.
