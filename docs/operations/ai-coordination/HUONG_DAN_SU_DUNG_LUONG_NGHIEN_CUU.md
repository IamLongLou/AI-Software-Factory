# Hướng dẫn luồng nghiên cứu: 2 prompt

**Luồng:** Chatbot tạo 2 prompt → NotebookLM tìm SRC → đưa kết quả SRC cùng Prompt 2 vào AI Conversation → các AI nghiên cứu, phản biện → Product Owner quyết định.

## 1. Yêu cầu chatbot tạo đúng 2 prompt

Đưa câu hỏi, chủ đề, mục tiêu, bối cảnh và ràng buộc cho ChatGPT/Gemini/DeepSeek hoặc chatbot đang dùng. Yêu cầu chatbot trả đúng hai prompt hoàn chỉnh:

1. **Prompt 1 — NotebookLM SRC Discovery:** chỉ dùng để tìm và đề xuất nguồn SRC đáng tin cậy cho chủ đề.
2. **Prompt 2 — AI Advisory Council:** dùng cho AI Conversation; phần chỉ dẫn phải kết thúc bằng đúng câu **“Và đây là nghiên cứu của NotebookLM:”**. PO dán nguyên văn kết quả SRC Discovery ngay bên dưới câu này.

Không tạo Research Command, Council Handoff, prompt trung gian hoặc các khối phụ.

## 2. Dùng Prompt 1 trong NotebookLM

Dán Prompt 1 vào NotebookLM và yêu cầu tìm 8–12 nguồn ứng viên. Ưu tiên nguồn chính thức/sơ cấp, tài liệu kỹ thuật, documentation, tiêu chuẩn, nghiên cứu gốc và cả nguồn ủng hộ lẫn phản biện.

Với mỗi nguồn, NotebookLM cần trả:
- Tên tài liệu, tác giả/tổ chức và ngày xuất bản/cập nhật.
- URL trực tiếp.
- Loại nguồn: primary/secondary.
- Nội dung hoặc luận điểm liên quan đến câu hỏi.
- Lý do nên sử dụng, phạm vi bao phủ và giới hạn cần lưu ý.

Nếu NotebookLM có Discover sources/Web research, yêu cầu nó dùng tính năng đó. Nếu không, yêu cầu Search Brief gồm truy vấn và domain/tổ chức ưu tiên để PO tự tìm. Không bịa nguồn hoặc URL; không trình bày nguồn ứng viên như thể đã được kiểm chứng đầy đủ.

PO kiểm tra danh sách và loại nguồn không phù hợp. **Không có bước yêu cầu NotebookLM nghiên cứu lần hai hoặc tạo Council Handoff.**

## 3. Đưa kết quả vào AI Conversation

Sao chép toàn bộ kết quả SRC Discovery của NotebookLM, dán nguyên văn ngay bên dưới câu kết cố định **“Và đây là nghiên cứu của NotebookLM:”** ở cuối phần chỉ dẫn Prompt 2. Không rút gọn, thay thế bằng placeholder hoặc đặt thêm chỉ dẫn prompt sau câu này. Gửi cùng một nội dung hoàn chỉnh cho các AI participant do PO chọn.

Prompt 2 yêu cầu các AI:
- Kiểm tra trực tiếp các URL/tài liệu nguồn khi có khả năng truy cập.
- Đánh giá chất lượng, độ mới, tính sơ cấp và mức liên quan của SRC.
- Phân biệt claim được nguồn hỗ trợ, suy luận và giả định.
- Tự tìm thêm nguồn khi cần và ghi rõ nguồn bổ sung.
- Nêu rõ URL không truy cập được hoặc thông tin chưa xác minh; không bịa nội dung nguồn.
- Phân tích độc lập, phản biện chéo và trả lời phản biện.

Nếu một AI không thể truy cập URL hoặc nguồn, AI đó phải nói rõ giới hạn và yêu cầu cung cấp tài liệu; không được giả vờ đã đọc nguồn.

## 4. Tranh biện và quyết định

1. Các AI đưa ra ý kiến độc lập trên cùng câu hỏi và danh sách SRC.
2. Các AI đọc và phản biện lập luận của nhau.
3. Từng AI trả lời phản biện, bảo vệ hoặc điều chỉnh kết luận.
4. ChatGPT đảm nhiệm Lead Deep Analyst và phân tích sâu hơn.
5. DeepSeek đảm nhiệm Lead Synthesizer, vẫn tham gia tranh biện và tổng hợp Summary cuối.

PO quyết định số lượng participant theo từng phiên. Không dùng đa số phiếu thay cho bằng chứng. PO là người quyết định cuối cùng.

## 5. Giới hạn và lưu trữ

- Nội dung thực sự gửi vào ô chat NotebookLM tối đa **3.200 ký tự mỗi lượt**, tính cả dấu cách, dấu câu, ký tự đặc biệt và xuống dòng. Đây là ngưỡng vận hành nội bộ dựa trên thử nghiệm của PO, không phải giới hạn chính thức do Google công bố.
- Giới hạn 3.200 ký tự chỉ áp dụng cho NotebookLM, không áp dụng cho ChatGPT, Gemini, DeepSeek hoặc AI Conversation.
- Nếu cần chia Prompt 1 thành các lượt để NotebookLM xử lý, vẫn chỉ là các phần của cùng nhiệm vụ SRC Discovery; không tạo thêm prompt Research.
- Lưu nguyên văn 2 prompt, kết quả SRC Discovery và toàn bộ câu trả lời/phản biện vào Note-thao-luan.md riêng bên ngoài repository Public. Không commit transcript thô hoặc nội dung chưa được duyệt lên repository.
