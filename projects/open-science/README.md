# Open Science — Khoa học mở

Phân hệ DevForge dành cho việc khám phá, tiếp cận, đọc, tổ chức và trích dẫn tri thức khoa học.

**Trạng thái:** Đang ở giai đoạn định hướng; chưa có chức năng triển khai nào được xác minh.

## Mục tiêu

Xây dựng một thư viện nghiên cứu mở, ưu tiên tài liệu miễn phí truy cập và có quyền lưu trữ, sử dụng hoặc phân phối lại rõ ràng. Người dùng có thể tìm kiếm, đọc và tải những tài liệu đủ điều kiện mà không phải trả phí cho DevForge.

## Phạm vi dự kiến

1. **Danh mục nguồn (Source Registry):** quản lý các nguồn học thuật, API, kho lưu trữ và điều khoản sử dụng.
2. **Bộ thu thập thông tin mô tả (Metadata Harvester):** thu thập DOI, tiêu đề, tác giả, tóm tắt, năm xuất bản và danh mục tài liệu tham khảo.
3. **Bộ tìm bản toàn văn mở (Open-access Resolver):** tìm bản toàn văn từ các nguồn được phép.
4. **Quản lý quyền và nguồn gốc (Rights & Provenance):** lưu giấy phép, địa chỉ nguồn, nơi thu thập và trạng thái quyền sử dụng.
5. **Thư viện nghiên cứu (Research Library):** lập chỉ mục, tìm kiếm, đọc và tải tài liệu đủ điều kiện.
6. **Quản lý trích dẫn (Citation Manager):** hỗ trợ DOI, BibTeX, RIS và các định dạng trích dẫn.
7. **Không gian nghiên cứu (Research Workspace):** tổ chức bộ sưu tập, ghi chú và bảng đối chiếu bằng chứng.
8. **Nghiên cứu có AI hỗ trợ (AI Research):** chỉ xem xét sau khi nền tảng dữ liệu và trích dẫn đã ổn định.

## Nguyên tắc dữ liệu và quyền sử dụng

- Mục tiêu sản phẩm là cho phép người dùng truy cập miễn phí; điều đó không có nghĩa mọi nội dung trên Internet đều được phép sao chép.
- Ưu tiên giấy phép CC0, CC-BY, phạm vi công cộng (public domain) và các giấy phép cho phép hành vi sử dụng dự kiến.
- Với tài liệu chỉ được phép đọc tại nguồn, chỉ lưu thông tin mô tả và liên kết; không tự ý tải hoặc phân phối lại toàn văn.
- Không vượt tường phí (paywall), cơ chế đăng nhập, giới hạn tần suất truy cập (rate limit) hoặc biện pháp kiểm soát truy cập.
- Mỗi tài liệu phải giữ mã định danh, nguồn gốc, trạng thái giấy phép/quyền truy cập và liên kết đến nguồn ban đầu.
- Tách thông tin mô tả (metadata), nội dung toàn văn (full text) và dữ liệu trích xuất thành các lớp riêng biệt.

## Các nguồn cần đánh giá

OpenAlex, Crossref, Semantic Scholar, DOAJ, arXiv, PubMed Central/Europe PMC, CORE, CyberLeninka, eLIBRARY.RU và các kho lưu trữ của trường đại học.

Không mặc định mọi nguồn đều cung cấp API, quyền truy cập dữ liệu hàng loạt hoặc quyền tái sử dụng giống nhau. Phải thẩm định riêng điều khoản và khả năng truy cập của từng nguồn.

## Kết nối với Software Factory

Open Science có thể cung cấp tài liệu nghiên cứu, phương pháp, bộ dữ liệu và bằng chứng cho Software Factory. Theo chiều ngược lại, Software Factory có thể cung cấp mã nguồn, công cụ, kết quả thử nghiệm và báo cáo tái lập cho hồ sơ nghiên cứu.

Việc liên kết sử dụng mã định danh và tham chiếu nguồn ổn định; người dùng kiểm soát quyền chia sẻ.

Xem [định hướng hệ sinh thái DevForge](../../docs/ecosystem-direction.md).
