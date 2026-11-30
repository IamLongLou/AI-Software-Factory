# Nhật ký thay đổi điều phối AI

## 2026-11-29
- Khởi tạo bộ tài liệu điều phối AI trên branch `chore/ai-coordination-system`.
- Bổ sung quy trình vai trò, phân công, đánh giá độc lập, kiểm thử, bàn giao và Git workflow.
- Xác định GitHub là nguồn dữ liệu chuẩn cho tài liệu, mã nguồn, quyết định và trạng thái vận hành đã được ghi nhận.
- Khởi tạo Task Board phản ánh Technical Spike đang chờ Product Owner phê duyệt.
- Tạo Draft Pull Request #1 để người dùng xem xét; chưa merge tại thời điểm ghi nhận.
- Không thay đổi mã nguồn ứng dụng; không thực hiện build hoặc runtime test.

## 2026-11-30
- Bổ sung ranh giới Factory monorepo: quy định dùng chung ở root, project nằm dưới `projects/<project-id>/`.
- Xác định Telegram Auto Backup tại `projects/telegram-auto-backup/`.
- Hoàn tất chuyển tài liệu và ranh giới project trong PR #4.
- PR #4 đã merge vào `main`, merge commit `4353e18fd59646e8c43b4d0796c4382c94582601`.
- Repository AI Software Factory được người dùng cho phép để Public; chỉ công bố tài liệu kỹ thuật, trạng thái, kết quả và thông tin đã được duyệt; loại bỏ credential và dữ liệu cá nhân.
- PR #9 đã merge vào `main`, bổ sung thiết kế YandexGPT làm Cố vấn AI số 2: đánh giá độc lập, tranh biện, kích hoạt thủ công/tự động, tích hợp GitHub và các ranh giới bảo mật. Merge commit: `02079e585cf3b33715227c65cb05c96371f92928`.
- Đồng bộ `memory/SESSION_STATE.md` để ghi nhận MEM-009, trạng thái chưa triển khai của YandexGPT và các bước tiếp theo cần xác minh trước khi tích hợp.


- Làm rõ Factory là workbench phát triển phần mềm Human-led Multi-Agent, không phải hệ thống AI tự trị.
- Bổ sung mục tiêu kép Product Output + Learning Output; học hỏi là ưu tiên tối thượng.
- Ghi nhận Reuse-first, phân biệt Chat AI Web/CLI subscription/Provider API và builder AI Studio tùy chọn.
- Đặt Task Continuity làm tiêu chí kiến trúc ưu tiên; Orchestrator/workflow engine chưa được chọn.
- Bổ sung shortlist nghiên cứu Paperclip, Armada, OpenHands, MetaGPT, ChatDev, LangGraph, Temporal, LiteLLM và OmniRoute.
