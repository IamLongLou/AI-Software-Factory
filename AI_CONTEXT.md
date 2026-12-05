# Bối cảnh DevForge

DevForge là hệ sinh thái gồm hai phân hệ có thể hoạt động độc lập và liên kết với nhau:

- **Software Factory:** nghiên cứu, phân tích, tái tạo và phát triển phần mềm. MultiAiChat và Telegram Auto Backup thuộc phân hệ này.
- **Open Science:** khám phá, tiếp cận, tổ chức và trích dẫn tri thức khoa học mở. Hiện có tài liệu định hướng; chưa xác minh sản phẩm đã triển khai.

**Favorites** là danh mục độc lập ở thư mục gốc, lưu các dự án mã nguồn mở đã sử dụng hoặc tham khảo; không phải phân hệ sản phẩm của DevForge.

Thông điệp chung: **Tri thức là tài sản chung của nhân loại.**

## Quy trình Software Factory

Người dùng nhập yêu cầu → chọn AI → giao nhiệm vụ → thu thập và đối chiếu phản hồi → tạo tài liệu/sản phẩm → bàn giao dự án → tiếp tục phát triển trong IDE → build/run/test → đưa kết quả về workspace để cải tiến.

MultiAiChat là workbench hiện có, không phải toàn bộ DevForge. DevForge tận dụng mã nguồn Multi-AI Chat và IDE người dùng đang sử dụng; không dùng mô hình kiến trúc 5 tầng.

## Cấu trúc kho mã nguồn

- `Favorites/`: danh mục mã nguồn mở tham khảo.
- `projects/software-factory/`: các sản phẩm thuộc Software Factory.
- `projects/open-science/`: tài liệu và sản phẩm thuộc Open Science.
- `docs/`: định hướng, quy trình, nghiên cứu và trạng thái chung.
- `AI_CONTEXT.md`: bối cảnh tổng quan của kho mã nguồn.

## Tình trạng hiện tại

Open Science đang ở giai đoạn định hướng. Các tích hợp bàn giao, GitHub, IDE, agent và tự động hóa được mô tả trong tài liệu là mục tiêu hoặc năng lực cần xác minh, trừ khi có bằng chứng triển khai cụ thể.
