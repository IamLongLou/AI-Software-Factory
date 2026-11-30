# AI Software Factory

**AI Software Factory** là workbench phát triển phần mềm do con người chỉ huy, phối hợp AI cố vấn, Builder tùy chọn và AI Agent Organization để nghiên cứu, xây dựng, kiểm thử, nghiệm thu và hoàn thiện sản phẩm.

**Mục tiêu tối thượng: HỌC HỎI.** Prototype và sản phẩm là kết quả có thể đạt được khi khả thi và hữu ích, không phải nghĩa vụ của mọi thử nghiệm.

## Nguyên tắc cốt lõi

- Con người giữ quyền quyết định cuối cùng.
- Ưu tiên tận dụng công cụ, framework và Agent có sẵn trước khi tự xây.
- Ưu tiên dịch vụ AI đám mây, quota hợp lệ và khả năng thay thế provider.
- Phân quyền tối thiểu; không tự ý sửa phạm vi, merge hoặc deploy.
- Chỉ tuyên bố hoàn thành khi có bằng chứng kiểm chứng.

## Repository layout

- `docs/` — tài liệu, kiến trúc, vận hành, governance và nghiên cứu cấp Factory.
- `platform/` — nền tảng thực thi Factory; chỉ bổ sung khi có thành phần triển khai thực tế.
- `projects/` — source code, tài liệu và kiểm thử của từng sản phẩm độc lập.
- `AI_CONTEXT.md` — quy tắc bắt buộc cho AI/Agent làm việc trong repository.

Bắt đầu tại [Documentation Index](docs/README.md), sau đó đọc [AI Context](AI_CONTEXT.md).

## Projects

Xem [danh mục project](docs/operations/projects-index.md) hoặc [thư mục projects](projects/README.md).

## Quy trình thay đổi

Mọi thay đổi vào `main` phải qua Pull Request và được Product Owner xem xét/phê duyệt. Không commit secret, token, dữ liệu người dùng thật hoặc nội dung chưa được phép công khai.

**Repository:** `IamLongLou/AI-Software-Factory`  
**Visibility:** Public  
**Mô hình:** Factory monorepo — tài liệu và nền tảng dùng chung + các project độc lập
