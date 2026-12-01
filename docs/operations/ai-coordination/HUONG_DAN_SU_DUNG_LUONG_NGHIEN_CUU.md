# Hướng dẫn sử dụng luồng nghiên cứu: 2 prompt, tiếp nhận nhiều phần

**Luồng:** Giữ nguyên Prompt 1 NotebookLM → PO kiểm tra SRC → gửi Prompt 2 vào AI Conversation → gửi SRC thành các phần → PO xác nhận đã gửi đủ → AI nghiên cứu và tranh biện → DeepSeek tổng hợp → PO quyết định.

## 1. Yêu cầu chatbot tạo đúng hai prompt

Đưa câu hỏi, chủ đề, mục tiêu, bối cảnh và ràng buộc cho chatbot đang dùng. Yêu cầu chatbot tạo đúng hai prompt:

1. **Prompt 1 — NotebookLM SRC Discovery:** dùng prompt hiện có, giữ nguyên. Không viết lại chỉ vì thay đổi cách gửi dữ liệu sang AI Conversation.
2. **Prompt 2 — AI Advisory Council:** dùng trong AI Conversation; phần chỉ dẫn kết thúc bằng đúng câu **“Và đây là nghiên cứu của NotebookLM:”**.

Không tạo Research Command, Council Handoff, prompt trung gian hoặc prompt thứ ba.

## 2. Chạy Prompt 1 trong NotebookLM

Dùng nguyên văn Prompt 1 đang có. NotebookLM tìm khoảng 8–12 nguồn ứng viên; ưu tiên nguồn chính thức/sơ cấp, tài liệu kỹ thuật, documentation, tiêu chuẩn, nghiên cứu gốc và cả nguồn ủng hộ lẫn phản biện.

PO kiểm tra kết quả, metadata, URL và chất lượng nguồn. Không trình bày nguồn ứng viên như thể đã được kiểm chứng đầy đủ. Nếu NotebookLM chỉ trả tóm tắt nhưng không có danh mục/URL chi tiết, ghi nhận rõ kết quả nguồn chưa đầy đủ; không tự tạo danh sách nguồn.

## 3. Chuẩn bị AI Conversation

Mỗi AI participant cần dùng một cuộc trò chuyện riêng hoặc cùng một room đã xác minh là chia sẻ đủ context. Nếu gửi thủ công, gửi đủ cùng một bộ nội dung cho từng participant.

- Prompt 2 có thể gửi một tin nhắn hoặc chia thành các phần `PROMPT 2 — PHẦN x/N`.
- Sau khi gửi hết Prompt 2, gửi kết quả NotebookLM nguyên văn thành các tin nhắn `SRC DISCOVERY — PHẦN x/N`.
- Chia tại ranh giới mục/tiểu mục khi có thể; nếu cần, chia tiếp nhưng giữ nguyên thứ tự và toàn bộ nội dung.
- Mục tiêu khởi đầu 5.000–8.000 ký tự mỗi tin nhắn là heuristic thận trọng để thử, không phải giới hạn kỹ thuật đã xác minh. Giảm nhỏ hơn nếu Extension gặp lỗi.
- Không áp dụng giới hạn 3.200 ký tự của NotebookLM cho AI Conversation.

## 4. Quy tắc AI tiếp nhận

Sau mỗi phần, AI chỉ xác nhận phần đã nhận. AI không được phân tích, tóm tắt, phản biện hoặc đưa ra kết luận khi còn đang nhận dữ liệu.

PO kiểm tra đủ số phần đã gửi/đã nhận. Khi tất cả phần Prompt 2 và SRC đã được xác nhận, gửi chính xác:

**ĐÃ GỬI ĐỦ — BẮT ĐẦU NGHIÊN CỨU**

Đây là tín hiệu điều khiển, không phải prompt thứ ba. Chỉ sau tín hiệu này AI mới bắt đầu nghiên cứu.

Nếu thiếu phần, trùng phần, sai thứ tự, bị cắt hoặc không đọc được, dừng và gửi lại chính phần bị lỗi. Không retry mù; kiểm tra lịch sử chat để tránh gửi trùng.

## 5. Tranh biện và quyết định

1. Các AI đưa ra ý kiến độc lập trên cùng câu hỏi và SRC đã nhận đủ.
2. Các AI đọc và phản biện lập luận của nhau.
3. Từng AI trả lời phản biện, bảo vệ hoặc điều chỉnh kết luận.
4. ChatGPT đảm nhiệm Lead Deep Analyst và phân tích sâu hơn.
5. DeepSeek đảm nhiệm Lead Synthesizer, vẫn tham gia tranh biện và tổng hợp Summary cuối.

PO quyết định số lượng participant theo từng phiên. Không dùng đa số phiếu thay cho bằng chứng. PO là người quyết định cuối cùng.

## 6. Giới hạn và lưu trữ

- Nội dung thực sự gửi vào ô chat NotebookLM tối đa **3.200 ký tự mỗi lượt**, tính cả dấu cách, dấu câu, ký tự đặc biệt và xuống dòng. Đây là ngưỡng vận hành nội bộ, không phải giới hạn chính thức của Google.
- Giới hạn 3.200 ký tự chỉ áp dụng cho NotebookLM; không áp dụng cho AI Conversation.
- Với AI Conversation, chia nội dung theo phần đánh số và theo dõi acknowledgment; không có giới hạn Atlas/Extension chính thức được xác nhận từ lần lỗi vừa qua.
- Khi Extension báo partial input, mismatch hoặc timeout, dừng, kiểm tra phần thực tế đã gửi, rồi gửi lại đúng phần bị lỗi.
- Lưu nguyên văn Prompt 1, Prompt 2, từng phần đã gửi, kết quả SRC và toàn bộ câu trả lời/phản biện trong Note-thao-luan.md riêng ở vị trí PO quản lý bên ngoài project sản phẩm. Không commit transcript thô hoặc nội dung riêng tư vào repository công khai.
