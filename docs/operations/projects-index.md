# Danh mục dự án

DevForge được tổ chức theo các phân hệ sản phẩm. Mỗi phân hệ có mục tiêu và lộ trình riêng; các sản phẩm bên trong có thể sử dụng chung dịch vụ nền tảng theo những quy ước tích hợp rõ ràng.

## Các phân hệ

| Phân hệ | Mục tiêu | Thành phần hiện có / trạng thái |
|---|---|---|
| [Software Factory](../../projects/software-factory/README.md) | Nghiên cứu, phân tích, tái tạo và phát triển phần mềm | MultiAiChat@LongLou và Telegram Auto Backup đã được xếp vào phân hệ |
| [Open Science](../../projects/open-science/README.md) | Khám phá, đọc, tổ chức và trích dẫn nghiên cứu khoa học mở | Mới ở giai đoạn định hướng; chưa xác minh có chức năng triển khai |

## Các dự án thuộc Software Factory

| Mã dự án | Tên | Vai trò | Trạng thái |
|---|---|---|---|
| `telegram-auto-backup` | Telegram Auto Backup – Desktop Edition | Dự án thuộc Software Factory | Mã nguồn nằm tại `projects/software-factory/telegram-auto-backup/` |

## Đối chiếu các bản mã nguồn MultiAiChat

Kho mã nguồn hiện có hai bản mã nguồn gần như cùng một ứng dụng:

- `projects/software-factory/multi-ai-chat-desktop-v2/`: bản được cập nhật gần nhất; có `adapters/scispace.json` và một số thay đổi mới hơn.
- `projects/software-factory/multi-ai-chat-legacy-import/`: bản nhập từ trước, được giữ lại để đối chiếu; có một số tài nguyên giao diện và chủ đề riêng không xuất hiện trong bản V2.

Không xem đây là hai sản phẩm độc lập. Bản V2 là mã nguồn đang được ưu tiên xem xét trong Software Factory; bản nhập cũ được giữ riêng để so sánh. Chỉ hợp nhất hoặc xóa bản cũ sau khi đối chiếu và kiểm thử đầy đủ.

Xem [định hướng hệ sinh thái DevForge](../ecosystem-direction.md).
