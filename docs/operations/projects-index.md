# Projects Index

DevForge được tổ chức theo các phân hệ sản phẩm. Mỗi phân hệ có mục tiêu và lộ trình riêng; các sản phẩm bên trong có thể dùng chung dịch vụ nền tảng theo hợp đồng rõ ràng.

## Phân hệ

| Subsystem | Mục tiêu | Thành phần hiện có / trạng thái |
|---|---|---|
| [Software Factory](../../projects/software-factory/README.md) | Nghiên cứu, phân tích, tái tạo và phát triển phần mềm | MultiAiChat@LongLou là sản phẩm hiện có; source cần hợp nhất sau khi xác định bản chuẩn |
| [Open Science](../../projects/open-science/README.md) | Khám phá, đọc, tổ chức và trích dẫn nghiên cứu khoa học mở | Định hướng; chưa có implementation được xác minh |

## Các project thuộc Software Factory

| Project ID | Tên | Vai trò | Trạng thái |
|---|---|---|---|
| `telegram-auto-backup` | Telegram Auto Backup – Desktop Edition | Project thuộc Software Factory | Source được đặt tại `projects/software-factory/telegram-auto-backup/` |

## MultiAiChat source reconciliation

Repository hiện có hai bản source gần như cùng một ứng dụng:
- `projects/software-factory/multi-ai-chat-desktop-v2/` — bản được cập nhật gần nhất; có `adapters/scispace.json` và các thay đổi mới hơn.
- `projects/Du-an-mau/` — bản import trước đó, chưa di chuyển vì cần đối chiếu; có một số tài sản/theme riêng không xuất hiện ở V2.

Không coi đây là hai sản phẩm độc lập. Chưa xóa hoặc di chuyển bản nào; cần so sánh khác biệt, xác định phần cần giữ, sau đó mới chuyển source chuẩn vào Software Factory bằng một thay đổi riêng có kiểm thử.

Xem [DevForge Ecosystem Direction](../ecosystem-direction.md).
