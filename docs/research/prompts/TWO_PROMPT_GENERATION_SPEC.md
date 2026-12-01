# Đặc tả sinh đúng hai prompt — NBLM + AI Conversation

**Trạng thái:** Quy tắc chuẩn cho chatbot tạo prompt ở Tầng 1–2.

## 1. Đầu ra bắt buộc

Mỗi vấn đề chỉ tạo **đúng hai prompt trong cùng một lần**:

1. **Prompt 1 — NBLM / Gemini Notebook:** tìm và đề xuất nguồn SRC.
2. **Prompt 2 — AI Conversation:** điều phối Hội đồng phân tích, phản biện và tiếp tục sau Giai đoạn 1.

Chỉ xuất hai khối prompt, theo đúng thứ tự trên. Không thêm Research Contract thành khối riêng, SRC Discovery Command, Research Command, Council Handoff, prompt thứ ba, phần giới thiệu hay phần tổng kết. Research Contract chỉ là dữ liệu nền được tích hợp gọn vào cả hai prompt.

## 2. Chuẩn cô đọng áp dụng cho cả hai

- Ưu tiên **mật độ thông tin**, không ưu tiên số chữ: mỗi câu phải truyền đạt nhiệm vụ, dữ kiện, ràng buộc, tiêu chí hoặc đầu ra.
- Gộp các ý liên quan vào câu ngắn, trực tiếp; bỏ lời dẫn, định nghĩa hiển nhiên, nhắc lại, khẩu hiệu, diễn giải vòng vo và yêu cầu trùng nghĩa.
- Chỉ giữ context ảnh hưởng đến câu hỏi, phạm vi, tiêu chí hoặc quyết định. Không bê nguyên toàn bộ project context vào prompt.
- Không cắt mất điều kiện quan trọng để đạt độ ngắn; dùng từ chính xác, cấu trúc rõ và đầu ra kiểm chứng được.
- Trước khi xuất, tự rà từng câu: không tạo thêm giá trị thì xóa; hai câu cùng ý thì gộp.

## 3. Prompt 1 — NBLM: ngưỡng ký tự

- Giới hạn vận hành nội bộ: **3.200 ký tự cho toàn bộ Prompt 1**; đây là ngưỡng thử nghiệm của PO, không tuyên bố là giới hạn chính thức của Google.
- Mục tiêu nên dùng: **2.500–2.700 ký tự**, chừa khoảng an toàn 15–20%; không cố viết sát trần.
- Chỉ đưa vào: vấn đề và context cốt yếu; mục tiêu/câu hỏi nghiên cứu; phạm vi; tiêu chí chọn nguồn; định dạng kết quả cần trả.
- Yêu cầu tìm nguồn chính thức/sơ cấp trước, có cả nguồn phản biện; với mỗi nguồn ghi tên, tổ chức/tác giả, ngày/phiên bản, URL, loại nguồn, giá trị liên quan và giới hạn.
- Nếu không tìm được nguồn trực tiếp, trả Search Brief gồm truy vấn/domain cần tra cứu; tuyệt đối không bịa nguồn hoặc URL.
- Nhiệm vụ Prompt 1 là **SRC Discovery**, không mở rộng thành báo cáo nghiên cứu dài. Không tách thêm command hoặc prompt.
- Nếu vượt mục tiêu ký tự, rút context phụ, câu hỏi trùng và diễn giải; giữ nguyên vấn đề, tiêu chí nguồn và metadata bắt buộc. Luôn kiểm tra số ký tự trước khi xuất.

## 4. Prompt 2 — AI Conversation: ngắn nhưng đủ lực

Không áp giới hạn ký tự kỹ thuật, nhưng phải cô đọng. Chỉ đưa những gì Hội đồng cần để làm đúng việc:

- **Contract:** Research ID, vấn đề, mục tiêu, phạm vi/ràng buộc và quyết định cần hỗ trợ; chỉ giữ context có ảnh hưởng.
- **Thời điểm:** Prompt 2 được tạo cùng Prompt 1 nhưng chỉ gửi sau khi Giai đoạn 1 (thảo luận trên vấn đề + SRC) kết thúc.
- **Continuation:** khi nhận, đọc history thực tế; lập Continuity Map ngắn gồm kết quả/SRC, luận điểm chính, bất đồng và việc còn mở; tiếp tục đúng phần thiếu, không reset hoặc lặp lại.
- **Vai trò:** ChatGPT phân tích sâu nhất; Gemini nghiên cứu độc lập và phản biện; DeepSeek tham gia debate và viết Summary cuối. Thành viên khác tùy PO.
- **Trọng tâm:** kiểm tra claim quan trọng, nguồn/ngày/phiên bản, giả định, phản ví dụ, phương án thay thế, trade-off và rủi ro; ưu tiên điểm có tác động lớn hoặc bằng chứng yếu.
- **Kết quả:** kết luận/khuyến nghị và độ tin cậy; bằng chứng; phương án và trade-off; đồng thuận/bất đồng; rủi ro/điểm chưa xác minh; quyết định cần PO. Giữ rõ FACT, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED và RECOMMENDATION.
- **Thiếu history/context:** nói chính xác phần thiếu; yêu cầu Continuation Packet phù hợp, không giả vờ đã đọc.

Không nhồi vào Prompt 2 checklist dài, mục lặp hoặc yêu cầu đầu ra trang trí. Gộp các kiểm tra có cùng mục đích thành một câu mệnh lệnh rõ ràng. Prompt 2 có thể dài hơn Prompt 1 khi đề tài thực sự cần, nhưng độ dài phải đến từ nội dung chuyên biệt chứ không phải văn thừa.

## 5. Kiểm tra trước khi trả kết quả

1. Đếm đúng **2 khối prompt**; không có đầu ra thứ ba dưới bất kỳ tên gọi nào.
2. Hai prompt dùng cùng Research ID, vấn đề, mục tiêu và phạm vi; không mâu thuẫn.
3. Prompt 1 không vượt 3.200 ký tự và nên nằm trong 2.500–2.700 ký tự.
4. Prompt 2 được tạo trước dữ liệu tương lai; không đoán SRC, transcript hoặc kết luận Giai đoạn 1.
5. Prompt 2 yêu cầu continuation từ history thật và chỉ gửi sau khi Giai đoạn 1 hoàn tất.
6. Cả hai prompt đã loại câu lặp, lời dẫn và phần không giúp giải quyết vấn đề.

**Mẫu trình bày cuối cùng:** chỉ có tiêu đề Prompt 1 + nội dung Prompt 1, tiếp đến tiêu đề Prompt 2 + nội dung Prompt 2.