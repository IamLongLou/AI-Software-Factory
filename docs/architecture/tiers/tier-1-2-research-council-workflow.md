# Đặc tả luồng nghiên cứu và tham mưu thủ công (Tầng 1–2)

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Quy trình manual-first được đề xuất để Product Owner xem xét qua Pull Request; không xác nhận tích hợp tự động.  
**Phạm vi:** Từ yêu cầu nghiên cứu Tầng 1 đến kết quả Ban tham mưu Tầng 2.

## 1. Luồng chuẩn

1. Product Owner đưa câu hỏi ban đầu lên ChatGPT Web.
2. ChatGPT Web tạo hai đầu ra: **NotebookLM SRC Discovery & Research Prompt** và **AI Advisory Council Prompt**. Prompt NotebookLM phải xử lý được cả trường hợp Notebook chưa có SRC.
3. Product Owner dùng phần SRC Discovery để yêu cầu NotebookLM tìm/đề xuất nguồn phù hợp. Nếu NotebookLM có chức năng Discover sources/Web research, PO dùng chức năng đó; nếu không, PO dùng Search Brief và truy vấn tìm kiếm được tạo ra để tự tìm nguồn.
4. NotebookLM hoặc công cụ tìm kiếm đề xuất danh sách ứng viên SRC. Product Owner kiểm tra, chọn và chủ động thêm các nguồn được chấp thuận vào NotebookLM. Ứng viên chưa được PO thêm không được xem là SRC của Notebook.
5. Sau khi có SRC, Product Owner chạy Research Command ngắn trong cùng prompt để NotebookLM phân tích dựa trên các nguồn đã thêm, trích dẫn bằng chứng, nêu giới hạn và câu hỏi cần Hội đồng phản biện. Council Handoff ngắn được đặt ở đầu câu trả lời.
6. Product Owner ghép Council Handoff với AI Advisory Council Prompt đã chuẩn bị.
7. Product Owner đưa nội dung ghép vào AI Conversation và chọn số lượng/danh sách participant theo phiên.
8. Các AI participant cùng suy nghĩ, đọc lập luận của nhau và phản biện qua các vòng có giới hạn.
9. ChatGPT được giao một lượt phân tích chuyên sâu hơn; DeepSeek đảm nhiệm tổng hợp và viết Summary cuối.
10. Product Owner xem xét, yêu cầu bổ sung nếu cần và phê duyệt kết quả.

## 2. Vai trò

- **ChatGPT Web — Preparation:** tạo hai prompt ban đầu; không tự động trở thành participant của Hội đồng.
- **NotebookLM:** nghiên cứu SRC và cung cấp câu trả lời/handoff làm đầu vào.
- **AI Conversation:** không gian thảo luận; membership do Product Owner lựa chọn theo từng phiên.
- **ChatGPT — Lead Deep Analyst:** tham gia phản biện độc lập, được yêu cầu phân tích sâu hơn và xem xét thêm phản ví dụ, trường hợp biên, trade-off, rủi ro và phản biện.
- **DeepSeek — Lead Synthesizer:** cũng tham gia phản biện; sau cùng tổng hợp toàn bộ quan điểm/tranh luận và viết Summary cuối.
- **Product Owner:** chủ trì và quyết định cuối cùng.

Nếu ChatGPT hết phiên hoặc không khả dụng, Hội đồng không mặc định phải dừng; DeepSeek có thể tổng hợp những gì đã có và phải ghi rõ thiếu phần phân tích sâu của ChatGPT. Nếu DeepSeek không khả dụng ở bước tổng hợp, Product Owner chọn người thay thế.

## 3. Hai đầu ra do ChatGPT Web chuẩn bị

### 3.1. NotebookLM SRC Discovery & Research Prompt

Đây là một prompt hai giai đoạn, không giả định Notebook đã có nguồn:

- **Giai đoạn SRC Discovery:** tạo yêu cầu tìm/đề xuất nguồn sơ cấp và tài liệu kỹ thuật liên quan. Nếu NotebookLM có Discover sources/Web research, PO dùng chức năng đó; nếu không, NotebookLM phải tạo Search Brief gồm truy vấn, domain/tổ chức ưu tiên và tiêu chí để PO tìm thủ công. Search Brief cần yêu cầu khoảng 8–12 ứng viên, ưu tiên tài liệu chính thức, tài liệu gốc, tiêu chuẩn và paper nghiên cứu; không bịa URL hoặc thông tin thư mục.

Mẫu yêu cầu discovery ngắn:

> Hãy thực hiện SRC Discovery cho chủ đề/câu hỏi: **[RESEARCH QUESTION]**. Tìm 8–12 nguồn đáng tin cậy, ưu tiên tài liệu chính thức/sơ cấp, documentation/specification, tiêu chuẩn và nghiên cứu gốc. Với mỗi nguồn, nêu tiêu đề, tổ chức/tác giả, ngày, URL, loại nguồn, nội dung liên quan và lý do nên thêm vào Notebook. Phân loại nguồn sơ cấp/thứ cấp và đánh dấu nguồn cần kiểm tra. Nếu có Discover sources/Web research, hãy dùng nó; nếu không, trả về các truy vấn và domain để Product Owner tự tìm. Đây chỉ là danh sách ứng viên; không khẳng định các nguồn đã được thêm vào Notebook.
- **PO Source Gate:** PO xem xét tên tài liệu, tác giả/tổ chức, ngày, URL, tính sơ cấp, mức liên quan và khả năng truy cập; chỉ PO mới quyết định nguồn nào được thêm vào Notebook. Không coi kết quả tìm kiếm hoặc danh sách gợi ý là nguồn đã được NotebookLM đọc.
- **Giai đoạn Research:** chỉ sau khi PO đã thêm SRC, dùng một Research Command ngắn để phân tích các nguồn hiện có. Nếu vẫn chưa có nguồn, NotebookLM phải dừng phân tích grounded, nêu rõ chưa có SRC và tiếp tục hỗ trợ tìm nguồn; không bịa phát hiện hoặc trích dẫn.

### 3.2. AI Advisory Council Prompt

Prompt chuẩn bị cho AI Conversation, bao gồm:
- Câu hỏi và bối cảnh.
- Placeholder để chèn câu trả lời/Council Handoff NotebookLM.
- Membership do Product Owner lựa chọn, không cố định số lượng.
- Cách tranh biện độc lập và qua lại.
- Yêu cầu ChatGPT phân tích sâu hơn các participant khác.
- Yêu cầu DeepSeek tổng hợp và viết Summary cuối.
- Hợp đồng đầu ra, bằng chứng, giới hạn và quyền phê duyệt.

Council Prompt chỉ hoàn chỉnh khi Product Owner chèn kết quả NotebookLM.

## 4. NotebookLM Council Handoff

Chỉ tạo Council Handoff sau khi đã có SRC và hoàn tất bước nghiên cứu grounded. Đặt ở đầu câu trả lời để dễ sao chép, gồm câu hỏi nghiên cứu, phát hiện sơ bộ kèm SRC, điểm chưa chắc chắn/mâu thuẫn, câu hỏi đề xuất cho Hội đồng và giới hạn không được suy diễn. Mục tiêu **120–200 từ**; ưu tiên ngắn, không lặp lại báo cáo dài. Nếu Notebook chưa có SRC, không tạo Handoff giả định; thay vào đó trả về SRC Discovery Results và yêu cầu PO chọn/thêm nguồn.

## 5. Các vòng tranh biện

1. **Independent First Position:** các participant đưa quan điểm đầu tiên trước khi xem phản hồi của nhau.
2. **Cross-Review / Challenge:** tất cả participant đọc và phản biện lập luận của nhau.
3. **Rebuttal / Revision:** các participant trả lời phản biện và sửa/rút kết luận nếu cần.
4. **ChatGPT Deep Analysis:** ChatGPT thực hiện lượt xem xét chuyên sâu về logic, giả định, phản ví dụ, trường hợp biên, hệ quả bậc hai và rủi ro.
5. **DeepSeek Synthesis:** DeepSeek đối chiếu toàn bộ kết quả và viết Summary cuối.

Các lượt được giới hạn; vòng bổ sung chỉ mở khi Product Owner thấy cần. Không dùng đa số phiếu thay cho bằng chứng.

## 6. Membership linh hoạt

Product Owner quyết định số lượng và danh sách participant cho từng phiên. Không hard-code ba thành viên. ChatGPT đảm nhiệm Lead Deep Analyst khi được chọn/bind; DeepSeek là Lead Synthesizer mặc định. Participant khác được lựa chọn theo chủ đề, góc nhìn cần thiết, thời gian và quota.

Nếu AI Conversation chưa có broadcast/parallel orchestration được xác minh, Product Owner gửi cùng nội dung cho từng tab thủ công. Không tuyên bố automation đã tồn tại.

## 7. Tài liệu liên quan

- [Quy trình vận hành Ban tham mưu AI](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).
- [Hướng dẫn sử dụng luồng nghiên cứu](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).
- [Kiến trúc Tầng 2 — AI Conversation](tier-2-ai-conversation.md).
