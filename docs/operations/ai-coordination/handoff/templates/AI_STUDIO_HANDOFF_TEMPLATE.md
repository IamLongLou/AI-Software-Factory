# Mẫu báo cáo bàn giao AI Studio

> **BLUF:** nêu COMPLETE/PARTIAL/BLOCKED, phần đã tạo, phần chưa hoàn tất và blocker; sau đó liệt kê diff, build/test và evidence. Không coi preview là runtime test.

## Thông tin chung

- Handoff ID: `<handoff-id>`
- Product ID: `<product-id>`
- Phiên bản brief: `<version>`
- Trạng thái dựng: `COMPLETE | PARTIAL | BLOCKED`
- URL ứng dụng AI Studio: `<url nếu có>`
- GitHub repository: `<owner/repository>`
- GitHub branch: `<branch>`
- Trạng thái/thời điểm đồng bộ gần nhất: `<trạng thái và thời gian đã xác nhận>`
- Commit SHA: `<sha nếu có; nếu không để trống>`

## 1. Tóm tắt

Nêu kết quả thực tế, giới hạn và phần còn là prototype; mỗi claim hoàn thành phải trỏ tới artifact/evidence.

## 2. Cấu trúc project

Liệt kê path/entry point ảnh hưởng tới bàn giao; chỉ đính kèm cây thư mục khi giúp review.

## 3. Thay đổi tệp

| Đường dẫn | Thay đổi | Mục đích |
|---|---|---|
| ... | Thêm / Sửa / Xóa | ... |

## 4. Tuân thủ kiến trúc

| Quyết định đã duyệt | Kết quả triển khai | Trạng thái | Giải thích |
|---|---|---|---|
| ... | ... | MATCH / DEVIATION / NOT_IMPLEMENTED | ... |

Liệt kê mọi sai lệch. Không che giấu phần không tương thích hoặc chưa hoàn chỉnh.

## 5. Build, preview và kiểm thử

| Kiểm tra | Lệnh/thao tác chính xác | Kết quả | Bằng chứng |
|---|---|---|---|
| ... | ... | PASS / FAIL / NOT_RUN / PREVIEW_ONLY / UNVERIFIED | ... |

Ảnh chụp màn hình hoặc preview trực quan không thay thế runtime test. Lệnh chưa chạy phải được đánh dấu `NOT_RUN`.

## 6. Dependency và môi trường

Liệt kê dependency được thêm/thay đổi, phiên bản nếu biết, tên biến môi trường cần thiết (chỉ tên, không có giá trị), yêu cầu runtime và giới hạn nền tảng.

Không bao giờ đưa giá trị secret vào báo cáo.

## 7. Đánh giá bảo mật

- [ ] Không commit API key, mật khẩu, token, API hash, session, private key hoặc dữ liệu cá nhân.
- [ ] Secret cục bộ và dữ liệu sinh ra đã được loại trừ khỏi Git.
- [ ] Chỉ dùng dữ liệu kiểm thử giả lập.
- [ ] Không thực hiện thao tác Telegram thật hoặc deploy production.

Nếu không thể xác nhận mục nào, ghi `UNVERIFIED` và giải thích.

## 8. Vấn đề đã biết và câu hỏi còn mở

| ID | Vấn đề | Mức độ | Bằng chứng | Hành động tiếp theo đề xuất |
|---|---|---|---|---|
| ... | ... | ... | ... | ... |

## 9. Task tiếp theo được đề xuất

Chỉ liệt kê task ứng viên. Orchestrator sẽ ưu tiên và phân công sau khi Product Owner nêu mục tiêu tiếp theo.

## 10. Xác nhận bàn giao

- Đã tạo handoff manifest: `YES | NO`
- Đã xác nhận GitHub sync: `YES | NO`
- Đã xác định commit chính xác: `YES | NO | PENDING_ORCHESTRATOR`
- Sẵn sàng cho Orchestrator intake: `YES | NO`
