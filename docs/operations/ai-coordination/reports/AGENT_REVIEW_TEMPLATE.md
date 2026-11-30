# Mẫu báo cáo đánh giá Agent / Ý kiến độc lập

Dùng mẫu này cho đánh giá kỹ thuật độc lập, gỡ lỗi, phản biện nghiên cứu hoặc rà soát bảo mật bằng bất kỳ provider/model phù hợp nào (ví dụ ChatGPT, Gemini, DeepSeek, Codex hoặc reviewer đã cấu hình). Báo cáo phải xác định chính xác project, task và revision nguồn.

## Thông tin chung

- Ngày:
- Project ID:
- Task ID:
- Người đánh giá / Agent:
- Provider / Model:
- Repository:
- Branch:
- Commit SHA hoặc Pull Request:
- Tệp / diff / log được cung cấp:
- Câu hỏi hoặc phạm vi đánh giá:

## Bằng chứng và phân tích

- Tóm tắt:
- Phát hiện:
- Mức độ: Critical / High / Medium / Low / Info
- Trạng thái: Confirmed / Likely / Needs verification
- Bước tái hiện hoặc lập luận kỹ thuật:
- Tác động:
- Cách khắc phục đề xuất:
- Kiểm thử đề xuất hoặc đã thực hiện:
- Kiểm thử chưa chạy:
- Giới hạn và giả định:

## Đánh giá bảo mật

- [ ] Không lộ API key, mật khẩu, token, session hoặc private key.
- [ ] Không có dữ liệu người dùng thật hoặc backup archive thật.
- [ ] Không có lệnh phá hoại hoặc thao tác tệp ngoài phạm vi.
- [ ] Không làm yếu cơ chế bảo mật hoặc đề xuất nâng quyền.
- [ ] Việc dùng mạng, dependency và dịch vụ trả phí nằm trong phạm vi đã duyệt.
- [ ] Không có nội dung chưa được phép công bố hoặc dữ liệu nhạy cảm trong artifact.

## Quyết định đánh giá

- Kết luận: APPROVE / REQUEST_CHANGES / COMMENT / NEEDS_EVIDENCE
- Thay đổi có thể được tích hợp không?
- Phát hiện chưa giải quyết:
- Quyết định cần Product Owner:
- Liên kết bằng chứng:

## Quy tắc

- Đánh giá một commit hoặc PR cụ thể, không đánh giá snapshot dự án không xác định.
- Không tuyên bố đã kiểm tra tệp riêng tư nếu thực tế chưa được cung cấp hoặc chưa xác minh quyền truy cập.
- Phân biệt phân tích tĩnh với lệnh/test thực sự đã chạy.
- Reviewer chỉ đưa ra tư vấn; không được tự phê duyệt việc thực thi của chính mình hoặc Agent khác.
- Không đánh dấu APPROVE khi còn phát hiện Critical/High chưa giải quyết, trừ khi Product Owner chấp nhận rủi ro rõ ràng.
