# Mẫu báo cáo bàn giao từ AI Studio

> **Kết luận trước:** nêu trạng thái `COMPLETE/PARTIAL/BLOCKED`, phần đã tạo, phần chưa hoàn tất và trở ngại chính; sau đó liệt kê thay đổi, kết quả build/kiểm thử và bằng chứng. Không xem bản xem trước là kiểm thử khi ứng dụng đang chạy thực tế.

## Thông tin chung

- Mã bàn giao: `<handoff-id>`
- Mã sản phẩm: `<product-id>`
- Phiên bản bản mô tả: `<version>`
- Trạng thái dựng: `COMPLETE | PARTIAL | BLOCKED`
- Địa chỉ ứng dụng AI Studio: `<url nếu có>`
- Kho mã GitHub: `<owner/repository>`
- Nhánh GitHub: `<branch>`
- Trạng thái/thời điểm đồng bộ gần nhất: `<trạng thái và thời gian đã xác nhận>`
- Mã SHA của commit: `<sha nếu có; nếu không để trống>`

## 1. Tóm tắt

Nêu kết quả thực tế, giới hạn và phần vẫn chỉ là bản mẫu thử nghiệm; mỗi tuyên bố hoàn thành phải dẫn tới sản phẩm bàn giao hoặc bằng chứng.

## 2. Cấu trúc dự án

Liệt kê đường dẫn/điểm vào có ảnh hưởng đến bàn giao; chỉ đính kèm cây thư mục khi thực sự hữu ích cho việc đánh giá.

## 3. Các tệp đã thay đổi

| Đường dẫn | Thay đổi | Mục đích |
|---|---|---|
| ... | Thêm / Sửa / Xóa | ... |

## 4. Mức độ tuân thủ kiến trúc

| Quyết định đã duyệt | Kết quả triển khai | Trạng thái | Giải thích |
|---|---|---|---|
| ... | ... | MATCH / DEVIATION / NOT_IMPLEMENTED | ... |

Liệt kê mọi điểm khác biệt. Không che giấu phần không tương thích hoặc chưa hoàn chỉnh.

## 5. Build, bản xem trước và kiểm thử

| Nội dung kiểm tra | Lệnh/thao tác chính xác | Kết quả | Bằng chứng |
|---|---|---|---|
| ... | ... | PASS / FAIL / NOT_RUN / PREVIEW_ONLY / UNVERIFIED | ... |

Ảnh chụp màn hình hoặc bản xem trước trực quan không thay thế kiểm thử khi ứng dụng đang chạy. Lệnh chưa chạy phải được đánh dấu `NOT_RUN`.

## 6. Thư viện phụ thuộc và môi trường

Liệt kê thư viện phụ thuộc được thêm/thay đổi, phiên bản nếu biết, tên biến môi trường cần thiết (chỉ tên, không có giá trị), yêu cầu môi trường chạy và giới hạn nền tảng.

Không đưa giá trị bí mật vào báo cáo.

## 7. Đánh giá bảo mật

- [ ] Không commit khóa API, mật khẩu, token, API Hash, phiên đăng nhập, khóa riêng hoặc dữ liệu cá nhân.
- [ ] Thông tin bí mật cục bộ và dữ liệu được tạo ra đã được loại khỏi Git.
- [ ] Chỉ sử dụng dữ liệu kiểm thử giả lập.
- [ ] Không thực hiện thao tác Telegram thật hoặc triển khai lên môi trường chính thức.

Nếu không thể xác nhận mục nào, ghi `UNVERIFIED` và giải thích.

## 8. Vấn đề đã biết và câu hỏi còn mở

| Mã | Vấn đề | Mức độ | Bằng chứng | Hành động tiếp theo đề xuất |
|---|---|---|---|---|
| ... | ... | ... | ... | ... |

## 9. Nhiệm vụ tiếp theo được đề xuất

Chỉ liệt kê các nhiệm vụ ứng viên. Bộ điều phối sẽ sắp xếp ưu tiên và phân công sau khi Chủ sở hữu sản phẩm nêu mục tiêu tiếp theo.

## 10. Xác nhận bàn giao

- Đã tạo bản kê bàn giao: `YES | NO`
- Đã xác nhận đồng bộ GitHub: `YES | NO`
- Đã xác định chính xác commit: `YES | NO | PENDING_ORCHESTRATOR`
- Sẵn sàng để bộ điều phối tiếp nhận: `YES | NO`
