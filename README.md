# AI Software Factory

**Workbench phát triển phần mềm do con người chỉ huy; ưu tiên tối thượng: học hỏi.** AI và công cụ phối hợp nghiên cứu, thiết kế, xây dựng, kiểm thử và cải tiến nhiều sản phẩm. Không phải mọi thử nghiệm đều phải tạo sản phẩm hoàn chỉnh.

## Nguyên tắc

- PO giữ quyền quyết định cuối cùng.
- Adopt → Adapt → Build → Own; không tự xây khi giải pháp sẵn có đáp ứng.
- Ưu tiên cloud inference, quota hợp lệ và provider có thể thay thế.
- Least privilege; không tự đổi scope, cấp quyền, merge hoặc deploy.
- Chỉ báo hoàn thành khi có evidence.
- Mọi AI tuân thủ [AI Rulebook](docs/governance/AI_RULEBOOK.md): viết ít, hiểu nhanh, giải quyết nhiều; không mất nghĩa, safety hoặc evidence. [Writing Standard](docs/governance/writing-standard.md) hướng dẫn trình bày chi tiết.

## Cấu trúc repository

| Đường dẫn | Vai trò |
|---|---|
| `docs/governance/AI_RULEBOOK.md` | Bộ quy tắc gốc cho mọi AI trong Factory |
| `AI_CONTEXT.md` | Bối cảnh, quyền hạn và quy trình của Factory |
| `docs/` | Vision, architecture, operations, governance, research |
| `projects/<id>/` | Source, dependency, tài liệu, test và state riêng |
| `platform/` | Chỉ thêm khi có thành phần platform triển khai thực tế |

Bắt đầu: [Documentation Index](docs/README.md) → [AI Context](AI_CONTEXT.md) → tài liệu project được giao.

## Project

Xem [Projects Index](docs/operations/projects-index.md) hoặc [projects/](projects/README.md).

## Thay đổi

Mọi thay đổi vào `main` qua PR và PO approval. Không commit secret, dữ liệu người dùng thật hoặc nội dung chưa được phép công khai.

**Repository:** `IamLongLou/AI-Software-Factory` · **Visibility:** Public · **Mô hình:** Factory monorepo.