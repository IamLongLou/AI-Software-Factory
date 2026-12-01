# Đặc tả Prompt 2 — AI Advisory Council Continuation

**Phạm vi:** Hợp đồng nội dung riêng của Prompt 2. Quy tắc sinh cả hai prompt và độ dài nằm tại [TWO_PROMPT_GENERATION_SPEC.md](TWO_PROMPT_GENERATION_SPEC.md).

## 1. Thời điểm và dữ liệu

- Tạo Prompt 2 **cùng lúc Prompt 1**, trước khi có SRC hoặc transcript Giai đoạn 1; chỉ gửi sau khi Giai đoạn 1 kết thúc.
- Dùng cùng Research ID, vấn đề, mục tiêu, context, phạm vi và ràng buộc với Prompt 1.
- Chỉ tích hợp context PO đã cung cấp/cho phép; không đoán nguồn, luận điểm, bất đồng hay kết luận tương lai.

## 2. Nội dung bắt buộc — viết gọn

Prompt 2 phải truyền đạt đủ sáu ý:

1. **Contract:** vấn đề, mục tiêu, phạm vi/ràng buộc và quyết định PO cần hỗ trợ; chỉ giữ context có ảnh hưởng.
2. **Continuation:** đây là lệnh tiếp tục, không khởi động lại. Khi nhận, đọc history thực tế và lập Continuity Map ngắn về SRC, luận điểm, bằng chứng, bất đồng và việc còn mở.
3. **No reset:** kế thừa phần đã làm; tập trung vào claim yếu/mâu thuẫn, khoảng trống bằng chứng, giả định, phản biện chưa trả lời và phương án chưa so sánh.
4. **Roles:** ChatGPT phân tích sâu nhất; Gemini nghiên cứu độc lập/challenger; DeepSeek tham gia debate và tổng hợp cuối. AI khác theo lựa chọn PO.
5. **Evidence:** kiểm tra nguồn, URL, ngày/phiên bản và trạng thái; phân biệt FACT, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED, RECOMMENDATION; giữ dissent, không dùng đa số phiếu thay bằng chứng.
6. **Final output:** kết luận/khuyến nghị + độ tin cậy; evidence; phương án/trade-off; đồng thuận/bất đồng; rủi ro/điểm chưa xác minh; quyết định cần PO.

Gộp các yêu cầu liên quan thành câu mệnh lệnh ngắn. Không biến sáu ý trên thành checklist dài trong prompt nếu có thể diễn đạt cô đọng hơn mà không mất nội dung.

## 3. Xử lý history thiếu

- Nếu history đầy đủ: tiếp tục trực tiếp trên conversation hiện tại.
- Nếu thiếu/không truy cập được: nêu chính xác phần thiếu và yêu cầu Continuation Packet gồm Research Contract, SRC Discovery Results, transcript đầy đủ Giai đoạn 1 và Summary Giai đoạn 1.
- Không giả vờ đã đọc; không chỉ dùng Summary thay transcript khi cần truy vết bất đồng.

## 4. Không được xuất hiện trong Prompt 2

- SRC, URL, kết quả hoặc kết luận chưa tồn tại tại thời điểm tạo.
- Lời yêu cầu chờ SRC hoặc câu kết để PO dán SRC sau Prompt 2.
- Yêu cầu nghiên cứu lại từ đầu, lặp nội dung đã hoàn tất hoặc tự giới thiệu lại.
- Prompt 3, Research Command, Council Handoff hoặc đầu ra phụ.

## 5. Tiêu chí đạt

Prompt 2 phải tự chứa đủ context đã biết, cùng Research Contract với Prompt 1, được tạo trước Giai đoạn 1 nhưng chỉ gửi sau khi Giai đoạn 1 kết thúc; đọc history thật, tiếp tục đúng phần còn mở, bảo toàn bằng chứng/bất đồng và giao DeepSeek tổng hợp cuối.