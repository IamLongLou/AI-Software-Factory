# AI Coordination

Thư mục này lưu tài liệu phối hợp AI dùng chung ở cấp repository: workflow tham chiếu, handoff templates, memory/bridge records, ghi chú provider, changelog và mẫu review. Trạng thái và tài liệu riêng của từng sản phẩm nằm trong `projects/`.

## Workflow

[Product Development Workflow](../../product-development-workflow.md) là nguồn chuẩn cho quy trình phát triển sản phẩm. [AI_WORKFLOW.md](AI_WORKFLOW.md) là bản tóm tắt thao tác; không định nghĩa pipeline hoặc số vòng/model cố định.

Các connector, handoff tự động, IDE/terminal execution và Gateway chỉ được coi là khả năng đã triển khai sau khi có PoC và bằng chứng phù hợp. Mọi local execution phải tuân MEM-007; không mặc định AI WebView có quyền truy cập máy.

## Tài liệu trong thư mục

- [Handoff](handoff/README.md) — quy trình và các mẫu brief/bàn giao.
- [Memory](memory/README.md) — bridge contract, session state và bridge records.
- [Providers](providers/YANDEXGPT_ADVISOR_DESIGN.md) — ghi chú thiết kế provider.
- [Reports](reports/AGENT_REVIEW_TEMPLATE.md) — mẫu review.
- [CHANGELOG](CHANGELOG.md) — lịch sử thay đổi.

## Bắt đầu

1. Đọc [AI Context](../../../AI_CONTEXT.md), [README](../../../README.md) và [Factory State](../factory-state.md).
2. Tra [File Map](../../reference/file-map.md).
3. Xác định Project ID, repository, branch, base SHA, phạm vi và tiêu chí nghiệm thu.
4. Đọc README, AI_CONTEXT và PROJECT_STATE của project trước khi sửa source.

## Quyền và an toàn

PO giữ quyền quyết định scope, data sharing, permission, budget, acceptance, merge, release và deploy. Không commit secret, credential, cookie, private transcript hoặc dữ liệu người dùng thật vào repository Public. Không né quota, tự bật billing hoặc làm yếu Windows Security.
