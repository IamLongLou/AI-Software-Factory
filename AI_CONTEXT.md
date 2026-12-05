# AI_CONTEXT.md — Bối cảnh kho mã nguồn

Kho mã nguồn `IamLongLou/Dev_Forge-` lưu tài liệu định hướng và nhiều dự án. Kho hiện ở chế độ công khai; mọi nội dung được đưa vào Git đều phải được xem là công khai.

## Định hướng sản phẩm hiện tại

**DevForge là hệ sinh thái gồm các phân hệ độc lập nhưng có thể liên kết: Software Factory và Open Science.** Software Factory tập trung nghiên cứu, phân tích, tái tạo và phát triển phần mềm; MultiAiChat@LongLou là sản phẩm hiện có thuộc phân hệ này. Open Science tập trung khám phá, tiếp cận, tổ chức và trích dẫn tri thức khoa học mở; hiện mới ở giai đoạn định hướng, chưa có chức năng triển khai được xác minh. Thông điệp chung: “Tri thức là tài sản chung của nhân loại”. Xem [Định hướng hệ sinh thái](docs/ecosystem-direction.md). Quy trình phối hợp AI hiện hành được mô tả tại [Quy trình phát triển sản phẩm](docs/product-development-workflow.md).

Luồng làm việc hiện có: người dùng nhập yêu cầu → chọn các AI đã tích hợp qua WebView/nhà cung cấp → giao nhiệm vụ riêng → điều phối và thu thập phản hồi → tổng hợp/đối chiếu → tạo tài liệu và sản phẩm đầu ra → bàn giao vào thư mục trên máy hoặc GitHub → mở bằng IntelliJ IDEA/VS Code → dùng trợ lý AI trong IDE để phát triển → biên dịch/chạy/kiểm thử → đưa kết quả về DevForge để cải tiến. Đây là mô tả quy trình hướng tới; không có nghĩa mọi bước bàn giao và tích hợp IDE đều đã được triển khai.

## Nguyên tắc làm việc

- Tận dụng mã nguồn Multi-AI Chat hiện có trong DevForge: WebView/nhà cung cấp AI, các chế độ quy trình, cơ chế gửi/nhận, giao diện và lưu trữ. Không viết lại phần đã có nếu không có yêu cầu cụ thể.
- Không sử dụng mô hình 5 tầng hoặc các quy trình cũ làm kiến trúc hiện hành.
- Không dựng Builder, Factory Orchestrator hoặc IDE riêng để thay thế năng lực hiện có và IDE người dùng đang sử dụng.
- Hỗ trợ MCP khi một tích hợp cần giao thức này; mỗi bộ kết nối phải có năng lực và phạm vi quyền rõ ràng.
- Người dùng chọn AI, giao nhiệm vụ, kiểm tra kết quả và quyết định nơi bàn giao.
- Phân biệt năng lực đã triển khai với định hướng tương lai. Quy trình sao chép giao diện website (Website UI Clone) hiện mới là đề xuất, chưa được tích hợp.
- Giữ phản hồi gốc và nguồn gốc của từng kết quả; bản tổng hợp phải thể hiện mâu thuẫn, thiếu sót và nội dung chưa xác minh.
- Phân biệt ý tưởng, đề xuất, quyết định đã chấp thuận và năng lực đã được kiểm chứng.
- Mọi tích hợp với hệ thống tệp cục bộ, thao tác ghi GitHub, mở/điều khiển IDE, terminal, biên dịch/chạy/kiểm thử đều cần thử nghiệm mẫu thực tế và quyền hạn rõ ràng. Không giả định AI trong WebView tự có quyền truy cập máy hoặc IDE.
- Không tự sửa dự án khác ngoài phạm vi nhiệm vụ được giao.

## Bảo toàn dự án và Git

- Giữ nguyên mã nguồn, giấy phép, thông báo bản quyền, thư viện phụ thuộc, cấu hình biên dịch/kiểm thử và lịch sử Git của mọi dự án hiện có.
- Mỗi dự án nằm dưới `projects/<project-id>/`; tuân theo README, AI_CONTEXT và PROJECT_STATE riêng của dự án đó.
- Không ghi trực tiếp lên nhánh `main`; sử dụng nhánh riêng và yêu cầu hợp nhất (Pull Request).
- Không ép đẩy mã (force-push), viết lại lịch sử, tự động hợp nhất, phát hành hoặc triển khai nếu không có yêu cầu rõ ràng.
- Trước khi ghi vào kho mã nguồn đích, xác minh chủ sở hữu/kho/nhánh, hiển thị danh sách tệp thay đổi và yêu cầu xác nhận khi có ghi đè hoặc đẩy mã lên kho.

## Bảo mật

- Không đưa khóa API, mật khẩu, token, cookie, khóa riêng, phiên đăng nhập, hồ sơ trình duyệt, hội thoại riêng, dữ liệu người dùng thật hoặc bản sao lưu chứa dữ liệu riêng vào kho mã nguồn công khai.
- Không vượt qua đăng nhập, tường phí, giới hạn tần suất, hạn mức hoặc cơ chế bảo vệ của nhà cung cấp.
- Không tự cấp thêm quyền, bật thanh toán hoặc gửi ngữ cảnh riêng tư sang dịch vụ bên ngoài khi chưa được cho phép.
- Mọi thao tác công cụ có tác động phải kiểm tra quyền, yêu cầu phê duyệt khi cần, ghi nhật ký kiểm toán, giới hạn tài nguyên và hỗ trợ tạm dừng/dừng/thu hồi quyền.
- Không bật thực thi tiến trình cục bộ, truy cập hệ thống tệp hoặc điều khiển IDE trước khi Gateway đáp ứng MEM-007: cô lập không gian làm việc và chỉ thực thi thông qua Gateway, cùng nguyên tắc quyền tối thiểu, phê duyệt, kiểm toán, tạm dừng/dừng/thu hồi và khôi phục.
- Quyền riêng tư mạng toàn hệ thống được định hướng dùng VPN toàn tuyến ở cấp Windows để bảo vệ đường truyền chung của các quy trình cục bộ. MultiAiChat chỉ có thể bổ sung Network Privacy Manager theo hướng đọc trạng thái, không phụ thuộc nhà cung cấp và không tự cài đặt/cấu hình VPN. VPN Windows không bao phủ bộ thực thi chạy trên đám mây và không thay thế Egress Gateway/MEM-007. Chi tiết: [Bảo vệ quyền riêng tư mạng toàn hệ thống](docs/architecture/system-wide-network-privacy.md).
- Dùng dữ liệu giả lập trong kiểm thử nếu chưa có kế hoạch dữ liệu an toàn được phê duyệt.

## Cập nhật tài liệu

Khi định hướng phát triển thay đổi, cập nhật quy trình chuẩn, README và trạng thái của các dự án liên quan. Không duy trì nhiều tài liệu kiến trúc mâu thuẫn hoặc khôi phục mô hình phân tầng đã bị thay thế.
