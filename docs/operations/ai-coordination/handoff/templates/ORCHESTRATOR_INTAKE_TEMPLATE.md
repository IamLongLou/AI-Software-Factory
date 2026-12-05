# Biên nhận tiếp nhận của bộ điều phối

> **Kết luận trước:** ghi trạng thái `READY/BLOCKED/NEEDS_OWNER_REVIEW` và lý do chính trước; sau đó cung cấp bằng chứng. Áp dụng cách làm tinh-gọn-mạnh nhưng không bỏ mã SHA, đường dẫn, xung đột, quyền hoặc bằng chứng.

## Thông tin chung

- Mã bàn giao: `<handoff-id>`
- Mã sản phẩm: `<product-id>`
- Thời điểm tiếp nhận: `<ISO-8601>`
- Kho mã chuẩn: `<owner/repo>`
- Kho mã tiếp nhận: `<owner/repo>`
- Nhánh nguồn: `<branch>`
- Mã SHA commit nguồn đã quan sát: `<full-sha>`
- Mã SHA commit nền của kho chuẩn: `<full-sha>`
- Trạng thái tiếp nhận: `READY_FOR_ORCHESTRATION | BLOCKED | NEEDS_OWNER_REVIEW`

## 1. Xác minh gói bàn giao

| Nội dung kiểm tra | Kết quả | Bằng chứng |
|---|---|---|
| Bản mô tả sản phẩm tồn tại và đã được duyệt | PASS / FAIL | ... |
| Báo cáo AI Studio tồn tại | PASS / FAIL | ... |
| Bản kê bàn giao hợp lệ | PASS / FAIL | ... |
| Đã xác định kho mã/nhánh/mã SHA nguồn | PASS / FAIL | ... |
| Đã rà soát điểm khác biệt kiến trúc | PASS / FAIL | ... |
| Quét thông tin bí mật | PASS / FAIL / UNVERIFIED | ... |
| Đã rà soát thay đổi tệp và xung đột | PASS / FAIL | ... |
| Các tuyên bố kiểm thử có bằng chứng | PASS / FAIL | ... |
| Nội dung bàn giao đã được rà soát quyền công bố và loại bỏ dữ liệu nhạy cảm | PASS / FAIL | ... |

## 2. Quyết định nhập

- Có cần nhập không: `YES | NO`
- Nhánh nhập: `<branch>`
- Worktree: `<path>`
- Các tệp được chấp nhận:
  - ...
- Các tệp bị loại:
  - ...
- Danh sách ghi đè/xung đột:
  - ...
- Pull Request: `<url hoặc pending>`

Không tự động ghi đè tệp chuẩn đang có xung đột. Dừng và yêu cầu Chủ sở hữu sản phẩm quyết định khi việc ghi đè chưa rõ ràng.

## 3. Kết quả lập kế hoạch của AI

Ghi mục tiêu/hành động tiếp theo, phân rã nhiệm vụ, nhà cung cấp/mô hình, lý do lựa chọn và phương án dự phòng; nêu các phụ thuộc/trở ngại có ảnh hưởng.

| Mã nhiệm vụ | Nhiệm vụ | Nhà cung cấp/mô hình được giao | Worktree/nhánh | Trạng thái |
|---|---|---|---|---|
| ... | ... | ... | ... | READY / IN_PROGRESS / BLOCKED |

## 4. Kiểm soát tài nguyên và chi phí

- Có dùng suy luận bằng mô hình cục bộ: `NO` theo mặc định.
- Số tác nhân lập trình chạy đồng thời: `1` theo mặc định.
- Lượt gọi nhà cung cấp/mô hình: ...
- Thông tin số token/chi phí: ...
- Có chạm giới hạn hạn mức/chi phí: ...
- Có dùng phương án dự phòng: ...

## 5. Trở ngại và quyết định cần Chủ sở hữu sản phẩm

Chỉ nêu quyết định cần Chủ sở hữu sản phẩm, kèm tác động, thời hạn và phương án đề xuất. Không yêu cầu duyệt thao tác thường ngày, có thể đảo ngược và rủi ro thấp.

## 6. Điểm lưu tiếp theo

Nêu sản phẩm bàn giao tiếp theo có thể xác minh và bằng chứng cần có trước khi đánh giá.
