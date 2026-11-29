# Kế hoạch tích hợp YandexGPT — Cố vấn AI thứ hai

**Trạng thái:** ĐỀ XUẤT ĐƯỢC CHẤP THUẬN ĐỂ LƯU KẾ HOẠCH; CHƯA TRIỂN KHAI  
**Ngày ghi nhận:** 2026-11-30  
**Phạm vi:** AI Software Factory cấp dùng chung  
**Product Owner:** Người dùng giữ quyền quyết định cuối cùng.

## 1. Mục tiêu

Bổ sung YandexGPT (Yandex Cloud AI Studio) vào hệ sinh thái AI Software Factory với vai trò **Cố vấn AI thứ hai / Independent Advisor**. Mục tiêu là có thêm một góc nhìn độc lập để nghiên cứu, đánh giá phương án, phản biện thiết kế và review thay đổi kỹ thuật.

YandexGPT là một provider/model được đề xuất tích hợp; chưa được coi là provider đã kết nối, đã kiểm thử hoặc đang hoạt động.

## 2. Kiến trúc kết nối định hướng

GitHub là điểm phối hợp và lưu trữ artifact có phiên bản. Ở giai đoạn tích hợp, dự kiến dùng luồng:

1. Tài liệu Factory, brief, task và Pull Request được lưu trong GitHub.
2. GitHub Actions đóng vai trò cầu nối thực thi workflow và gọi API từ môi trường cloud của GitHub.
3. Workflow lấy đúng phần context cần thiết, loại bỏ secret và dữ liệu không được phép chia sẻ, rồi gửi yêu cầu tới Yandex Cloud AI Studio API.
4. YandexGPT trả về đánh giá có cấu trúc.
5. Workflow lưu kết quả dưới dạng báo cáo review hoặc nhận xét trong Pull Request.
6. ChatGPT có thể đối chiếu ý kiến của YandexGPT, chỉ ra điểm đồng thuận/bất đồng và tổng hợp phương án.
7. Product Owner xem xét và quyết định cuối cùng.

Không cần chạy mô hình AI cục bộ trên máy người dùng. Không triển khai MCP Server riêng ở giai đoạn đầu nếu GitHub Actions + API đáp ứng đủ nhu cầu.

## 3. Phân vai dự kiến

| Thành phần | Vai trò |
|---|---|
| Product Owner | Đặt mục tiêu, phê duyệt phạm vi, quyết định cuối cùng |
| ChatGPT Web | Cố vấn chính: nghiên cứu, thiết kế, phân tích, tổng hợp |
| YandexGPT | Cố vấn thứ hai: đánh giá độc lập, phản biện, tìm rủi ro và phương án thay thế |
| GitHub | Nơi lưu tài liệu, task, diff, báo cáo và lịch sử quyết định |
| GitHub Actions | Cầu nối workflow giữa GitHub và API provider |
| Orchestrator (khi được triển khai) | Điều phối provider, quota, task, quyền và kết quả |

YandexGPT mặc định chỉ được đọc context đã chọn và tạo báo cáo. Không cấp quyền sửa source code, commit, merge, deploy hoặc thay đổi cấu hình hệ thống.

## 4. Luồng đánh giá dự kiến

Một lượt cố vấn có thể gồm:

- **Đánh giá độc lập:** YandexGPT đọc brief/diff và tự đưa ra nhận định trước khi xem ý kiến của ChatGPT.
- **Phản biện:** Sau lượt độc lập, có thể cung cấp đề xuất của ChatGPT để YandexGPT kiểm tra lập luận và tìm điểm yếu.
- **Đối chiếu:** ChatGPT tổng hợp điểm đồng thuận, bất đồng, giả định chưa kiểm chứng và câu hỏi cần Product Owner quyết định.

Cần giữ dấu vết từng lượt riêng biệt để tránh việc ý kiến của cố vấn thứ hai bị neo theo kết luận của cố vấn thứ nhất.

## 5. Phạm vi quyền và bảo mật

- Chỉ gửi tài liệu, đoạn diff và thông tin cần thiết cho đúng nhiệm vụ.
- Không gửi API key, access token, mật khẩu, private key, cookie, session, dữ liệu cá nhân, dữ liệu người dùng thật hoặc nội dung backup thật.
- Lưu credential provider trong GitHub Actions Secrets; tuyệt đối không hardcode vào workflow, source, log hoặc tài liệu.
- Dùng GitHub token có quyền tối thiểu. Ưu tiên quyền đọc cho bước lấy context; chỉ cấp quyền ghi nhận xét khi workflow thực sự cần.
- Không cho phép workflow chạy mã không tin cậy từ Pull Request fork với quyền truy cập secret.
- Giới hạn payload, thời gian chạy, số lần retry, concurrency và chi phí.
- Tuân thủ quota, rate limit, fair-use và điều khoản của Yandex Cloud; không tìm cách lách giới hạn.
- Mọi kết quả AI là tư vấn, không phải phê duyệt hay bằng chứng kiểm thử.

## 6. Các bước triển khai dự kiến

### Giai đoạn 0 — Chuẩn bị (chưa thực hiện)

- Xác minh tài khoản và khả năng sử dụng Yandex Cloud AI Studio.
- Kiểm tra khu vực hỗ trợ, model ID hiện hành, API endpoint, cơ chế xác thực, giới hạn context, quota, giá và phương thức thanh toán.
- Xác định dữ liệu nào được phép gửi tới provider.
- Chọn schema phản hồi review có cấu trúc.

### Giai đoạn 1 — PoC thủ công

- Tạo GitHub Actions workflow có trigger thủ công (workflow_dispatch).
- Đọc một brief hoặc một PR diff mẫu đã được chọn lọc.
- Gọi YandexGPT API bằng credential lưu trong GitHub Actions Secrets.
- Xuất báo cáo review thành artifact hoặc nhận xét PR.
- Kiểm tra lỗi API, timeout, quota, đầu ra không hợp lệ và việc lọc secret.

### Giai đoạn 2 — Tích hợp review PR có kiểm soát

- Chỉ kích hoạt trên các sự kiện PR đã chọn sau khi PoC đạt yêu cầu.
- Chỉ đọc diff và các file context allowlist; không gửi toàn bộ repository mặc định.
- Không cho YandexGPT tự sửa code hoặc tự merge.
- Có chống lặp, giới hạn chi phí và khả năng tắt workflow.

### Giai đoạn 3 — Kết nối Orchestrator

- Đăng ký YandexGPT trong AI Provider Pool / AI Employee Registry.
- Chuẩn hóa interface, timeout, retry, quota tracking, logging đã lọc bí mật và fallback.
- Đánh giá chất lượng theo task thực tế trước khi dùng làm reviewer thường xuyên.

## 7. Quyết định còn mở

Các mục sau chưa được Product Owner chốt chi tiết:

1. Chế độ cố vấn: độc lập, tranh biện sau khi đọc đề xuất của ChatGPT, hay kết hợp cả hai.
2. Cách kích hoạt: thủ công, tự động theo Pull Request, hay hỗ trợ cả hai.
3. Model YandexGPT cụ thể và khu vực triển khai.
4. Ngân sách, quota và ngưỡng dừng.
5. Định dạng đầu ra: báo cáo artifact, PR comment hay cả hai.

**Định hướng an toàn cho PoC:** bắt đầu bằng trigger thủ công, chỉ đọc, không có quyền sửa repository. Tự động hóa PR và chế độ tranh biện nhiều lượt chỉ bật sau khi Product Owner duyệt.

## 8. Tiêu chí nghiệm thu PoC

- Gọi được model YandexGPT đã xác minh qua API từ GitHub Actions.
- Credential không xuất hiện trong log, artifact, diff hoặc commit.
- Chỉ gửi đúng context allowlist.
- Báo cáo có cấu trúc: tóm tắt, findings, mức độ, bằng chứng/giả định, đề xuất và câu hỏi còn mở.
- Xử lý được lỗi API, timeout, quota và đầu ra không hợp lệ.
- Không có quyền sửa code, commit, merge hoặc deploy.
- Có ghi nhận model ID, thời điểm, trạng thái và metadata chi phí/quota nếu provider cung cấp.

## 9. Trạng thái hiện tại và giới hạn phê duyệt

Đã chấp thuận lưu định hướng và kế hoạch nghiên cứu/tích hợp lên GitHub. Đây **không phải** phê duyệt để tạo tài khoản trả phí, bật thanh toán, tạo/lưu credential, triển khai workflow thực thi, gửi dữ liệu ra Yandex, cấp quyền GitHub mới hoặc thay đổi hệ thống Windows.

Chưa có API key, workflow, integration code, GitHub Actions Secrets hay kiểm thử YandexGPT nào được tạo trong thay đổi tài liệu này. Việc triển khai sẽ được thực hiện ở phiên làm việc tiếp theo sau khi Product Owner xác nhận các quyết định còn mở.
