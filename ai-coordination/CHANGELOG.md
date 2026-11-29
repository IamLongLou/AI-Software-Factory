# Nhật ký thay đổi điều phối AI

## 2026-11-29
- Khởi tạo bộ tài liệu điều phối AI trên branch \`chore/ai-coordination-system\`.
- Bổ sung quy trình vai trò, phân công, đánh giá độc lập, kiểm thử, bàn giao và Git workflow.
- Xác định GitHub là nguồn dữ liệu chuẩn, nhưng không tự động kết nối hội thoại giữa các chatbot.
- Khởi tạo Task Board phản ánh Technical Spike đang chờ Product Owner phê duyệt.
- Tạo Draft Pull Request #1 để người dùng xem xét; chưa merge tại thời điểm ghi nhận.
- Không thay đổi mã nguồn ứng dụng; không thực hiện build hoặc runtime test.

## 2026-11-30
- Bổ sung ranh giới Factory monorepo: quy định dùng chung ở root, project nằm dưới \`projects/<project-id>/\`.
- Xác định Telegram Auto Backup tại \`projects/telegram-auto-backup/\`.
- Hoàn tất chuyển tài liệu và ranh giới project trong PR #4.
- PR #4 đã merge vào \`main\`, merge commit \`4353e18fd59646e8c43b4d0796c4382c94582601\`.
- Repository AI Software Factory được người dùng cho phép để Public; tài liệu công khai phải loại bỏ hội thoại riêng, prompt nội bộ và thông tin cá nhân.
