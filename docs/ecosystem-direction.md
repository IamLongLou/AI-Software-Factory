# DevForge — Định hướng hệ sinh thái

**Trạng thái:** Định hướng phát triển trong tương lai  
**Cập nhật:** 2026-12-05

## Tầm nhìn

DevForge là một hệ sinh thái mở, biến tri thức thành những giá trị và sản phẩm có thể ứng dụng trong thực tế. Hệ sinh thái kết nối các không gian làm việc độc lập dành cho phát triển phần mềm và nghiên cứu khoa học; mỗi không gian có thể hoạt động riêng nhưng vẫn trao đổi dữ liệu và kết quả với nhau.

**Nguyên tắc xuyên suốt:** Tri thức là tài sản chung của nhân loại.

DevForge phát triển thành nhiều dòng sản phẩm có khả năng liên kết, không phải một ứng dụng khổng lồ. Mỗi phân hệ tự quản lý lĩnh vực, quy trình, mô hình dữ liệu và trải nghiệm sử dụng; các năng lực dùng chung chỉ được hình thành khi có ranh giới và giao diện tích hợp rõ ràng.

## Các phân hệ sản phẩm

### 1. Software Factory — Phân hệ phát triển phần mềm

**Mục tiêu:** hỗ trợ con người khảo sát, tìm hiểu, tái tạo, xây dựng và cải tiến phần mềm.

Sản phẩm và năng lực định hướng:

- **MultiAiChat@LongLou:** ứng dụng làm việc với nhiều AI và điều phối quy trình. Đây là một sản phẩm thuộc Software Factory, không phải toàn bộ phân hệ.
- **Quy trình khảo sát và tái tạo website/giao diện:** kiểm tra các trang và hành trình sử dụng được phép truy cập, ghi nhận cách giao diện hoạt động, sau đó tái tạo và kiểm chứng sản phẩm.
- **Các quy trình phát triển phần mềm trong tương lai:** phân tích yêu cầu, khảo sát kiến trúc, bàn giao triển khai, kiểm thử, so sánh và cải tiến qua từng vòng.

MultiAiChat@LongLou và Telegram Auto Backup được xếp dưới `projects/software-factory/`. Bản MultiAiChat V2 là bản đang được ưu tiên xem xét; bản nhập từ kho cũ được giữ riêng tại `multi-ai-chat-legacy-import/` để đối chiếu. Chưa có việc loại bỏ hay hợp nhất mã nguồn giữa hai bản.

### 2. Open Science — Phân hệ khoa học mở

**Mục tiêu:** giúp mọi người khám phá, tiếp cận, đọc, tổ chức, trích dẫn và tái sử dụng tri thức khoa học.

Các năng lực dự kiến, theo thứ tự phát triển:

1. Khám phá nguồn khoa học và xây dựng danh mục nguồn.
2. Thu thập thông tin mô tả tài liệu và loại bỏ bản ghi trùng lặp.
3. Tìm kiếm bản toàn văn được phép truy cập và tải về hợp pháp.
4. Xây dựng thư viện nghiên cứu có thể tìm kiếm và trình đọc tài liệu.
5. Quản lý trích dẫn và tài liệu tham khảo.
6. Tổ chức bộ sưu tập nghiên cứu, ghi chú và đối chiếu bằng chứng.
7. Bổ sung nghiên cứu có AI hỗ trợ sau khi nền tảng dữ liệu và bằng chứng đủ tin cậy.

Open Science ưu tiên nguồn miễn phí truy cập và có quyền sử dụng rõ ràng. Tài liệu đọc miễn phí không đồng nghĩa với việc được phép sao chép, phân phối hoặc đăng lại toàn văn. Mỗi tài liệu được lưu phải giữ thông tin nguồn gốc, địa chỉ nguồn và trạng thái giấy phép/quyền truy cập tương ứng.

## Các năng lực dùng chung của hệ sinh thái

Các phân hệ có thể từng bước sử dụng chung những dịch vụ sau khi xác định được ranh giới phù hợp:

- Quản lý danh tính và tùy chọn người dùng.
- Tìm kiếm và khám phá thông tin.
- Quản lý tài liệu và sản phẩm đầu ra.
- Nguồn gốc dữ liệu, trích dẫn và tham chiếu bằng chứng.
- Lập chỉ mục và truy xuất tri thức.
- Theo dõi quy trình, lượt thực thi và thông báo.
- Khung kết nối với API, MCP và các kho dữ liệu bên ngoài.
- Quản lý quyền, nhật ký kiểm toán, quyền riêng tư và quản trị dữ liệu.

Đây là mục tiêu kiến trúc trong tương lai, không phải khẳng định các dịch vụ trên đã được triển khai. Tránh tập trung hóa quá sớm; mỗi phân hệ phải có giá trị sử dụng độc lập.

## Mô hình liên kết giữa các phân hệ

Có thể hình dung mối quan hệ này như các ứng dụng độc lập trong một hệ sinh thái làm việc: bảng tính và trình soạn thảo văn bản có mục đích, mô hình dữ liệu riêng nhưng vẫn có thể tham chiếu, nhúng, xuất và bàn giao nội dung cho nhau.

Trong DevForge:

- Open Science có thể cung cấp bài báo, phương pháp, bộ dữ liệu và bằng chứng được trích dẫn cho Software Factory.
- Software Factory có thể tạo ra mã nguồn, công cụ, thử nghiệm và sản phẩm có khả năng tái lập, đồng thời liên kết ngược về tài liệu nghiên cứu.
- Hai phân hệ có thể tham chiếu danh tính, dự án, tài liệu, trích dẫn và lịch sử quy trình thông qua mã định danh ổn định và quy ước tích hợp rõ ràng.
- Người dùng kiểm soát việc chia sẻ, nhập/xuất và các thao tác liên phân hệ.
- Không ép hai phân hệ dùng chung một giao diện, một mô hình cơ sở dữ liệu hay một chu kỳ phát hành.

**Ví dụ:** Người nghiên cứu tìm thấy một bài báo trong Open Science, lưu DOI và các đoạn bằng chứng vào bộ sưu tập nghiên cứu, sau đó tạo một nhiệm vụ trong Software Factory có liên kết đến bộ sưu tập đó. Mã nguồn, kết quả kiểm thử và phát hiện thu được có thể được đính kèm trở lại hồ sơ nghiên cứu.

## Lộ trình phát triển

| Giai đoạn | Software Factory | Open Science | Kết nối hệ sinh thái |
|---|---|---|---|
| 0 — Tổ chức | Xác định bản mã nguồn MultiAiChat cần ưu tiên và sắp xếp vào đúng phân hệ, bảo toàn lịch sử | Xác định phạm vi, chính sách nguồn và mô hình dữ liệu | Thiết lập sơ đồ phân hệ và quy ước đặt tên |
| 1 — Nền tảng | Ổn định ứng dụng AI hiện có và mô tả các quy trình phần mềm | Lập danh mục nguồn, thu thập thông tin mô tả và loại bỏ bản ghi trùng | Mã định danh ổn định, nguồn gốc dữ liệu và định dạng xuất |
| 2 — Sản phẩm độc lập hữu ích | Xây dựng, kiểm chứng quy trình khảo sát và phát triển phần mềm | Tìm kiếm, đọc, tải tài liệu mở đủ điều kiện và trích dẫn | Liên kết dự án, tài liệu và tham chiếu |
| 3 — Quy trình liên kết | Sử dụng bằng chứng nghiên cứu trong nhiệm vụ phần mềm | Tiếp nhận sản phẩm triển khai và báo cáo tái lập | Liên kết liên phân hệ và bàn giao có sự chấp thuận của người dùng |
| 4 — Năng lực trí tuệ dùng chung | Tùy chọn phân tích phần mềm có AI hỗ trợ | Tùy chọn nghiên cứu có AI hỗ trợ dựa trên bằng chứng | Dịch vụ truy xuất, điều phối quy trình và quản trị dùng chung |

Các giai đoạn trên là lộ trình định hướng, không phải cam kết thời hạn bàn giao hoặc xác nhận trạng thái triển khai hiện tại.

## Nguyên tắc kiến trúc và quản trị

- Giữ mỗi phân hệ độc lập, dễ hiểu và có thể vận hành riêng.
- Ưu tiên tái sử dụng mã nguồn hiện có trước khi tạo dịch vụ nền tảng mới.
- Phân biệt rõ năng lực đã triển khai, đã kiểm thử, đang đề xuất và chưa xác minh.
- Bảo toàn nguồn gốc dữ liệu, điều khoản giấy phép và thông tin ghi công.
- Không tìm cách vượt qua đăng nhập, tường phí, giới hạn tần suất hoặc cơ chế kiểm soát truy cập.
- Không phân phối lại nội dung nếu giấy phép hoặc sự cho phép không cho phép.
- Không đưa thông tin xác thực, cookie, hội thoại riêng tư hoặc dữ liệu người dùng vào kho mã nguồn công khai.
- Thực hiện thay đổi qua nhánh và yêu cầu hợp nhất (Pull Request). Chỉ Product Owner được quyền phê duyệt và hợp nhất.
- Tích hợp giữa các phân hệ phải có quy ước giao tiếp, quyền hạn và cách xử lý lỗi rõ ràng.

## Những điều không nằm trong mục tiêu

- Không biến Open Science thành dịch vụ vượt tường phí để lấy tài liệu trả tiền.
- Không bắt buộc phải có mô hình ngôn ngữ lớn (LLM) mới được đọc hoặc tìm kiếm trong thư viện.
- Không gộp mọi dòng sản phẩm thành một ứng dụng nguyên khối.
- Không tuyên bố một phân hệ hoặc dịch vụ dùng chung đã được triển khai khi mới chỉ có kế hoạch.

## Bản đồ thư mục hiện tại

- Tài liệu định hướng cấp kho mã nguồn và hệ sinh thái: `docs/`.
- Mã nguồn MultiAiChat đang được ưu tiên xem xét trong Software Factory: `projects/software-factory/multi-ai-chat-desktop-v2/` (cần kiểm tra trước khi thực hiện bất kỳ việc di chuyển mã nguồn nào).
- Bản MultiAiChat nhập từ kho cũ: `projects/software-factory/multi-ai-chat-legacy-import/` (có khác biệt, bao gồm một số tài nguyên giao diện riêng; không xóa hoặc ghi đè trước khi đối chiếu).
- Open Science: hiện có tài liệu lộ trình và chính sách nguồn; chưa bắt đầu triển khai.
- Telegram Auto Backup cũng nằm trong `projects/software-factory/telegram-auto-backup/`. Bản MultiAiChat cũ vẫn được giữ để đối chiếu, không phải một sản phẩm độc lập thứ ba.
