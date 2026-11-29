# Danh mục Project

Mọi sản phẩm, prototype và thử nghiệm riêng trong AI Software Factory phải nằm dưới \`projects/\`. Đây là danh mục; mỗi project tự quản lý mã nguồn, yêu cầu, kiến trúc, trạng thái, kiểm thử và báo cáo của mình.

## Danh mục hiện tại

| Project ID | Tên hiển thị | Đường dẫn | Vai trò | Trạng thái hiện tại |
|---|---|---|---|---|
| telegram-auto-backup | Telegram Auto Backup – Desktop Edition | projects/telegram-auto-backup/ | Project thử nghiệm / case study đầu tiên | Đã chuẩn bị Technical Spike; đang chờ Product Owner phê duyệt |

## Quy ước thư mục project

Mỗi project nên có, tùy mức độ phù hợp:

- README.md — mục đích, phạm vi và tóm tắt công nghệ.
- AI_CONTEXT.md — ràng buộc và chỉ dẫn bắt buộc riêng của project.
- PROJECT_STATE.md — trạng thái chuẩn hiện tại, trở ngại, công việc tiếp theo và cổng phê duyệt.
- ai-coordination/ — task board và artifact điều phối riêng của project.
- docs/ — yêu cầu, kiến trúc, cơ sở dữ liệu, ADR, kế hoạch phát triển và báo cáo.
- Mã nguồn, kiểm thử, script và cấu hình build của project.

Dùng Project ID ổn định theo dạng chữ thường, ngăn cách bằng dấu gạch ngang. Giữ quy trình Factory dùng chung và mẫu biểu trong \`ai-coordination/\` ở root. Không sao chép toàn bộ quy tắc Factory vào từng project; tài liệu ngữ cảnh project chỉ cần tham chiếu quy tắc chung và nêu ràng buộc riêng.

## Thêm project mới

1. Tạo \`projects/<project-id>/\` trên branch riêng.
2. Thêm README.md, AI_CONTEXT.md và PROJECT_STATE.md.
3. Tạo thư mục docs, source và test riêng khi cần.
4. Đăng ký project trong tệp này.
5. Rà soát ranh giới đường dẫn, lệnh build, secret và đích bàn giao trước khi chấp nhận thay đổi từ AI Studio hoặc Orchestrator.
