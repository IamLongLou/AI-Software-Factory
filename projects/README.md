# Các Project

Thư mục này là danh mục và ranh giới lưu trữ của các sản phẩm, prototype và thử nghiệm riêng trong AI Software Factory. Nó điều hướng tới từng project, không chứa trạng thái hay mã nguồn chi tiết của project.

Mỗi thư mục con là một ranh giới project độc lập. Mã nguồn, manifest dependency, cấu hình build, scaffold AI Studio, yêu cầu, tài liệu kỹ thuật, bằng chứng kiểm thử và task tracking của project phải nằm trong thư mục đó.

Quy tắc Factory, quy trình AI dùng chung, mẫu bàn giao và bộ nhớ vận hành AI Team nằm ở root repository và `docs/operations/ai-coordination/`. Bản đồ chức năng tất cả file Markdown nằm tại [FILE_MAP.md](../docs/reference/file-map.md).

## Project hiện tại

- [telegram-auto-backup](telegram-auto-backup/README.md) — Telegram Auto Backup – Desktop Edition, project thử nghiệm đầu tiên.

## Quy tắc đặt tên

Dùng Project ID ổn định theo dạng chữ thường, ngăn cách bằng dấu gạch ngang, ví dụ `projects/telegram-auto-backup/` hoặc `projects/new-product-id/`. Không đặt tệp riêng của project trực tiếp trong thư mục này hoặc tại root repository.
