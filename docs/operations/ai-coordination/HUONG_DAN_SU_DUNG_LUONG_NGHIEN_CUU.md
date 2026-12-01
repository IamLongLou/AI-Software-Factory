# Hướng dẫn sử dụng luồng nghiên cứu: ChatGPT Web → NotebookLM → AI Conversation

**Ngôn ngữ:** Tiếng Việt  
**Đối tượng:** Product Owner trực tiếp thao tác giữa ChatGPT Web, NotebookLM và AI Conversation.  
**Cách vận hành:** Manual-first; chưa giả định có tích hợp tự động.

Đặc tả quy trình nằm tại [tier-1-2-research-council-workflow.md](../../architecture/tiers/tier-1-2-research-council-workflow.md). Runbook Hội đồng nằm tại [QUY_TRINH_BAN_THAM_MUU.md](QUY_TRINH_BAN_THAM_MUU.md).

## 1. Luồng thao tác

**Câu hỏi ban đầu → ChatGPT Web tạo hai prompt → NotebookLM trả lời → ghép câu trả lời NotebookLM với Council Prompt → AI Conversation (PO chọn số lượng thành viên) → các AI phản biện song song → ChatGPT kết luận/summary → PO phê duyệt.**

## 2. Bước 1 — Đưa yêu cầu lên ChatGPT Web

Anh mở ChatGPT Web và cung cấp câu hỏi, mục tiêu, bối cảnh, phạm vi, mốc thời gian và các ràng buộc cần thiết. Yêu cầu ChatGPT tạo hai đầu ra riêng:

1. NotebookLM Research Prompt — để NotebookLM nghiên cứu và trả lời dựa trên SRC.
2. AI Advisory Council Prompt — để Hội đồng phản biện sau khi có câu trả lời NotebookLM.

Có thể dùng lệnh sau:

~~~text
Tôi cần nghiên cứu vấn đề sau:

[CÂU HỎI / Ý TƯỞNG BAN ĐẦU]

Bối cảnh và mục tiêu:
[BỐI CẢNH, MỤC TIÊU, RÀNG BUỘC]

Hãy phân tích yêu cầu và tạo hai prompt RIÊNG BIỆT:

A. NOTEBOOKLM RESEARCH PROMPT
- Hướng dẫn NotebookLM trả lời câu hỏi dựa trên SRC có trong Notebook.
- Yêu cầu trích dẫn nguồn cho nhận định quan trọng.
- Phân biệt dữ kiện, suy luận, giả định và đề xuất.
- Nêu nguồn mâu thuẫn, lỗi thời, thiếu bằng chứng và điểm chưa chắc chắn.
- Đề xuất các câu hỏi mà AI Advisory Council cần phản biện.
- Yêu cầu NotebookLM đặt phần COUNCIL HANDOFF ngắn ở đầu câu trả lời để dễ sao chép.

B. AI ADVISORY COUNCIL PROMPT
- Chuẩn bị prompt cho phiên AI Conversation.
- Có placeholder rõ ràng để chèn câu trả lời/COUNCIL HANDOFF của NotebookLM sau khi NotebookLM trả lời.
- Yêu cầu các AI participant được Product Owner chọn phản biện độc lập, song song, từ cùng một đầu vào.
- Không cố định số lượng hoặc danh sách provider; Product Owner quyết định theo từng phiên.
- Yêu cầu mọi AI phân biệt dữ kiện, suy luận, giả định, đề xuất và mức độ chắc chắn.
- Giao ChatGPT vai trò tổng hợp: đối chiếu mọi ý kiến, giữ lại bất đồng có căn cứ, đánh giá bằng chứng và viết kết luận cùng summary cuối.
- Không dùng đa số phiếu làm bằng chứng đúng.
- Product Owner giữ quyền phê duyệt cuối cùng.

Trình bày hai prompt hoàn chỉnh, tách riêng, có thể copy/paste. Không tạo kết luận nghiên cứu thay NotebookLM và không tạo kết luận Hội đồng trước khi có câu trả lời NotebookLM.
~~~

## 3. Bước 2 — Đưa Research Prompt vào NotebookLM

1. Mở NotebookLM chứa bộ SRC phù hợp.
2. Thêm/chọn nguồn nếu còn thiếu.
3. Dán NotebookLM Research Prompt do ChatGPT Web tạo.
4. Đọc câu trả lời và kiểm tra nguồn/trích dẫn, phạm vi và ngày công bố.

Yêu cầu NotebookLM trả lời dựa trên SRC hiện có, không bịa nguồn hoặc suy diễn vượt quá nội dung tài liệu.

## 4. Bước 3 — Sao chép câu trả lời NotebookLM trước

Do nội dung dài khó sao chép, hãy yêu cầu NotebookLM đặt phần ngắn ở đầu câu trả lời:

**COUNCIL HANDOFF — COPY THIS SECTION**

Phần này nên chứa:
- Câu hỏi nghiên cứu.
- Câu trả lời/kết luận sơ bộ.
- Các phát hiện quan trọng và tên nguồn/trích dẫn ngắn.
- Điểm chưa chắc chắn, mâu thuẫn hoặc thiếu bằng chứng.
- Các câu hỏi NotebookLM đề xuất Hội đồng phản biện.
- Giới hạn không được suy diễn.

Mục tiêu khoảng 250–400 từ nếu phù hợp; chủ đề đơn giản nên ngắn hơn. Anh sao chép phần handoff trước, không cần lấy toàn bộ phân tích dài nếu không cần thiết.

## 5. Bước 4 — Ghép Council Prompt

Lấy AI Advisory Council Prompt đã được ChatGPT tạo ở Bước 1. Chèn Council Handoff/câu trả lời NotebookLM vào đúng placeholder.

Council Brief cuối cùng phải có:
- Câu hỏi và mục tiêu ban đầu của anh.
- Câu trả lời và phát hiện từ NotebookLM.
- Các nguồn/căn cứ chính.
- Điểm chưa chắc chắn hoặc thiếu bằng chứng.
- Câu hỏi cần Hội đồng phản biện.
- Yêu cầu đầu ra và quy tắc phản biện độc lập.

Không cần chép toàn bộ phần phân tích chi tiết NotebookLM vào Council Brief nếu handoff đã đủ ngữ cảnh.

## 6. Bước 5 — Chọn thành viên và đưa vào AI Conversation

Mở AI Conversation. Product Owner quyết định:
- Số lượng AI participant cho phiên đó.
- Những provider/model/tab nào tham gia.
- ChatGPT là participant đảm nhiệm vai trò Lead Synthesizer.
- Phạm vi context được phép gửi.

Không có số lượng thành viên cố định. Cấu hình có thể thay đổi theo độ phức tạp, thời gian và quota.

Đưa Council Brief đã ghép vào AI Conversation. Các participant được chọn phải nhận cùng nội dung cốt lõi và phản biện độc lập, song song.

**Lưu ý triển khai:** nếu AI Conversation chưa có broadcast/parallel orchestration thực tế được xác minh, anh gửi cùng brief tới từng tab participant bằng thao tác thủ công. Không giả định các tab tự chia sẻ context hoặc tự gọi nhau.

## 7. Bước 6 — ChatGPT tổng hợp và đưa ra kết luận

Sau khi các participant đã hoàn tất báo cáo độc lập, ChatGPT nhận các phản hồi, đối chiếu:
- Điểm đồng thuận và căn cứ.
- Điểm bất đồng và nguyên nhân.
- Claim được SRC hỗ trợ, mâu thuẫn hoặc chưa kiểm chứng.
- Phương án, trade-off, chi phí và rủi ro.
- Góc nhìn còn thiếu.
- Khuyến nghị cuối, mức độ chắc chắn và câu hỏi dành cho Product Owner.

ChatGPT cần kết thúc bằng Executive Summary. Anh xem xét và quyết định chấp thuận, từ chối hoặc hoãn.

## 8. Bước 7 — Kiểm tra bổ sung nếu cần

Nếu Hội đồng đưa ra claim mới hoặc tranh chấp về nguồn:
- Chỉ đưa claim cần kiểm tra trở lại NotebookLM.
- Yêu cầu NotebookLM đối chiếu với SRC và trích dẫn.
- Chuyển finding có ảnh hưởng tới ChatGPT để cập nhật summary.

Không cần đưa lại toàn bộ transcript dài của các AI nếu chỉ một vài claim cần xác minh.

## 9. Lưu ý

- ChatGPT Web ở bước đầu chỉ chuẩn bị prompt; không tự động trở thành participant trong phiên AI Conversation. Product Owner phải chọn/bind ChatGPT trong phiên nếu muốn ChatGPT vừa phản biện độc lập vừa tổng hợp.
- Số lượng thành viên Hội đồng do Product Owner quyết định theo từng phiên.
- Không dùng đa số phiếu để xác định sự thật.
- Không chia sẻ transcript riêng tư hoặc dữ liệu nhạy cảm mặc định.
- Không gửi secrets, password, cookie, session token hoặc dữ liệu người dùng thật.
- Không giả định NotebookLM và AI Conversation đã được tích hợp hay có thể tự động chuyển nội dung.
