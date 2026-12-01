# AI Software Factory

**Workbench phát triển phần mềm do con người chỉ huy; ưu tiên tối thượng: học hỏi.** AI và công cụ phối hợp nghiên cứu, thiết kế, xây dựng, kiểm thử và cải tiến nhiều sản phẩm. Không phải mọi thử nghiệm đều phải tạo sản phẩm hoàn chỉnh.

## Nguyên tắc

- PO giữ quyền quyết định cuối cùng.
- Adopt → Adapt → Build → Own; không tự xây khi giải pháp sẵn có đáp ứng.
- Ưu tiên cloud inference, quota hợp lệ và provider có thể thay thế.
- Least privilege; không tự đổi scope, cấp quyền, merge hoặc deploy.
- Chỉ báo hoàn thành khi có evidence.
- Mọi câu trả lời và artifact AI tuân thủ [Global Writing Standard](docs/governance/writing-standard.md): Tinh-gọn-mạnh, không mất nghĩa hoặc evidence.

## Cấu trúc repository

| Đường dẫn | Vai trò |
|---|---|
| `AI_CONTEXT.md` | Quy tắc bắt buộc cho AI/Agent |
| `docs/` | Vision, architecture, operations, governance, research |
| `projects/<id>/` | Source, dependency, tài liệu, test và state riêng |
| `platform/` | Chỉ thêm khi có thành phần platform triển khai thực tế |

Bắt đầu: [Documentation Index](docs/README.md) → [AI Context](AI_CONTEXT.md) → tài liệu project được giao.

## Project

Xem [Projects Index](docs/operations/projects-index.md) hoặc [projects/](projects/README.md).

## Thay đổi

Mọi thay đổi vào `main` qua PR và PO approval. Không commit secret, dữ liệu người dùng thật hoặc nội dung chưa được phép công khai.

**Repository:** `IamLongLou/AI-Software-Factory` · **Visibility:** Public · **Mô hình:** Factory monorepo.