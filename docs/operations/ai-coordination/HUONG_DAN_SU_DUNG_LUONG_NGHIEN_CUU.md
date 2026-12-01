# Hướng dẫn sử dụng luồng nghiên cứu: 2 prompt

**Luồng:** ChatGPT/Gemini/DeepSeek chuẩn bị → NotebookLM nghiên cứu SRC → AI Advisory Council phản biện → Product Owner phê duyệt.  
**Cách vận hành:** Manual-first; không giả định NotebookLM và AI Conversation đã tích hợp tự động.

## 1. Chỉ chuẩn bị 2 prompt

Khi đã có câu hỏi nghiên cứu và bối cảnh, yêu cầu AI tạo đúng **2 prompt hoàn chỉnh, có thể sao chép trực tiếp**: (1) NotebookLM Research Prompt; (2) AI Advisory Council Prompt. Không yêu cầu tách SRC Discovery Command hoặc Research Command thành prompt riêng.

Dùng chỉ dẫn sau, thay phần trong ngoặc vuông bằng nội dung của phiên:

~~~text
Dựa trên yêu cầu nghiên cứu dưới đây, hãy tạo đúng 2 prompt hoàn chỉnh, có thể copy/paste:

1. NOTEBOOKLM RESEARCH PROMPT
- Giữ đúng 5 mục: Bối cảnh hiện tại; Vấn đề cần nghiên cứu; Yêu cầu nghiên cứu; Tiêu chí lựa chọn; Kết quả cần trả về.
- Gộp SRC Discovery và Research vào cùng một prompt theo quy trình hai giai đoạn: trước tiên tìm 8–12 nguồn ứng viên đáng tin cậy (ưu tiên nguồn chính thức/sơ cấp, documentation, tiêu chuẩn và nghiên cứu gốc); nếu không có Discover sources/Web research thì đưa Search Brief để tôi tự tìm.
- Sau Discovery, dừng để tôi kiểm tra và tự thêm SRC. Chỉ khi tôi báo đã thêm nguồn, mới nghiên cứu grounded trên các SRC thực sự có trong Notebook, trích dẫn nguồn và hoàn thành các deliverables.
- Đặt Council Handoff 120–200 từ ở đầu báo cáo cuối.
- Toàn bộ nội dung thực sự gửi vào NotebookLM phải không quá 3.200 ký tự mỗi lượt. Không bỏ yêu cầu quan trọng để ép ngắn.

2. AI ADVISORY COUNCIL PROMPT
- Dùng chung câu hỏi, bối cảnh, phạm vi và tiêu chí với Prompt 1.
- Có vị trí [DÁN COUNCIL HANDOFF CỦA NOTEBOOKLM VÀO ĐÂY].
- Yêu cầu các AI phân tích độc lập, phản biện chéo, trả lời phản biện và điều chỉnh kết luận khi cần.
- ChatGPT đảm nhiệm Lead Deep Analyst; DeepSeek đảm nhiệm Lead Synthesizer nhưng vẫn tham gia tranh biện.
- Không dùng đa số phiếu thay cho bằng chứng. Product Owner quyết định cuối cùng.

Chỉ xuất đúng 2 prompt nêu trên. Không tạo thêm prompt, command, checklist hoặc các khối phụ. Không giả vờ đã đọc nguồn hay xác minh nội dung khi chưa thực hiện.

YÊU CẦU NGHIÊN CỨU:
[CHỦ ĐỀ, CÂU HỎI, BỐI CẢNH, MỤC TIÊU, PHẠM VI VÀ RÀNG BUỘC]
~~~

## 2. Dùng Prompt 1 trong NotebookLM

Dán Prompt 1 vào NotebookLM.

- Nếu Notebook chưa có nguồn: NotebookLM chỉ thực hiện SRC Discovery, trả danh sách ứng viên hoặc Search Brief rồi dừng.
- Product Owner tự kiểm tra nguồn và thêm các nguồn được chấp thuận vào NotebookLM. Nguồn chưa được thêm không được xem là bằng chứng.
- Sau khi thêm nguồn, trả lời ngay trong cùng cuộc trò chuyện: **“Tôi đã kiểm tra và thêm SRC. Hãy tiếp tục nghiên cứu theo Prompt 1 ban đầu, sử dụng các nguồn hiện có trong Notebook và hoàn thành toàn bộ kết quả được yêu cầu.”**
- NotebookLM nghiên cứu grounded, trích dẫn nguồn cho nhận định quan trọng, nêu giới hạn/mâu thuẫn và đặt Council Handoff 120–200 từ ở đầu báo cáo.

Câu nhắn tiếp tục trên chỉ là thao tác nối tiếp trong cùng cuộc trò chuyện, không phải prompt thứ ba cần chuẩn bị.

## 3. Dùng Prompt 2 trong AI Conversation

Sao chép Council Handoff từ kết quả NotebookLM, dán vào vị trí được đánh dấu trong Prompt 2, rồi gửi Council Brief cho các AI participant do Product Owner chọn.

Quy trình tranh biện:
1. Các AI đưa ra ý kiến độc lập.
2. Đọc và phản biện lập luận của nhau.
3. Trả lời phản biện, bảo vệ hoặc điều chỉnh kết luận.
4. ChatGPT thực hiện phân tích chuyên sâu.
5. DeepSeek tổng hợp toàn bộ phiên thành Summary cuối.

Số lượng participant do Product Owner quyết định theo từng phiên. Nếu chưa có broadcast/parallel orchestration được xác minh, Product Owner gửi cùng Council Brief cho từng AI thủ công.

## 4. Giới hạn và phê duyệt

- **NotebookLM:** tối đa 3.200 ký tự cho mỗi nội dung thực sự gửi vào ô chat, tính cả dấu cách, dấu câu, ký tự đặc biệt và xuống dòng. Đây là ngưỡng vận hành nội bộ dựa trên thử nghiệm của Product Owner, không phải giới hạn chính thức do Google công bố.
- **Các AI khác:** không áp dụng giới hạn 3.200 ký tự.
- Nếu NotebookLM cần nhiều lượt để hoàn thành báo cáo, tiếp tục trong cùng cuộc trò chuyện và giữ nguyên yêu cầu/deliverables của Prompt 1; không tạo thêm bộ prompt riêng.
- Council Handoff, ý kiến từng AI và Summary đều là đề xuất. Product Owner phê duyệt kết quả cuối cùng.

## 5. Lưu nội dung phiên

Lưu nguyên văn Prompt 1, Prompt 2, kết quả NotebookLM và toàn bộ phản hồi/phản biện của AI vào Note-thao-luan.md riêng bên ngoài repository Public. Không commit transcript thô hoặc nội dung chưa được duyệt lên repository.
