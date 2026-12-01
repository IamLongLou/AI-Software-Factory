# Đặc tả luồng nghiên cứu và tham mưu thủ công (Tầng 1–2)

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Quy trình manual-first; không xác nhận tích hợp tự động.  
**Phạm vi:** Từ yêu cầu nghiên cứu Tầng 1 đến kết quả AI Advisory Council Tầng 2.

## 1. Luồng chuẩn

1. Product Owner (PO) đưa chủ đề, câu hỏi, bối cảnh và yêu cầu cho chatbot đang sử dụng.
2. Chatbot tạo đúng **hai prompt**: Prompt 1 cho NotebookLM SRC Discovery và Prompt 2 cho AI Advisory Council.
3. PO gửi Prompt 1 vào NotebookLM. NotebookLM tìm và đề xuất nguồn SRC; nếu không có Discover sources/Web research thì xuất Search Brief để PO tự tìm.
4. PO kiểm tra kết quả SRC Discovery, chọn nguồn phù hợp và giữ lại thông tin nguồn/URL.
5. PO dán nguyên văn toàn bộ kết quả SRC Discovery ngay bên dưới câu kết **“Và đây là nghiên cứu của NotebookLM:”** ở cuối phần chỉ dẫn Prompt 2, rồi đưa nội dung hoàn chỉnh vào AI Conversation.
6. Các AI participant kiểm tra nguồn gốc, phân tích độc lập, phản biện chéo và trả lời phản biện.
7. ChatGPT thực hiện phân tích chuyên sâu; DeepSeek tổng hợp toàn bộ phiên thành Summary cuối.
8. PO đánh giá và quyết định cuối cùng.

**NotebookLM chỉ làm SRC Discovery.** Không có bước NotebookLM research lần hai, Research Command riêng hoặc Council Handoff. Kết quả SRC Discovery từ NotebookLM được chuyển trực tiếp vào AI Conversation cùng Prompt 2.

## 2. Vai trò

- **Chatbot chuẩn bị:** tạo đúng hai prompt theo cùng câu hỏi, bối cảnh, phạm vi và tiêu chí.
- **NotebookLM:** tìm và đề xuất nguồn SRC, cung cấp metadata, URL và Search Brief khi cần; không quyết định nguồn nào được chấp thuận.
- **Product Owner:** kiểm tra/chọn nguồn, quyết định membership, kiểm soát nội dung chia sẻ và phê duyệt cuối.
- **AI Conversation:** nơi các AI participant nhận SRC Discovery Results, kiểm tra nguồn gốc, nghiên cứu, phân tích và tranh biện.
- **ChatGPT — Lead Deep Analyst:** tham gia độc lập và thực hiện thêm phân tích sâu về logic, giả định, phản ví dụ, trường hợp biên, trade-off và rủi ro.
- **DeepSeek — Lead Synthesizer:** cũng tham gia phân tích/phản biện; sau đó tổng hợp toàn bộ phiên và viết Summary cuối.

Nếu ChatGPT không khả dụng, DeepSeek có thể tổng hợp kết quả hiện có nhưng phải ghi rõ phần phân tích sâu của ChatGPT còn thiếu. Nếu DeepSeek không khả dụng, PO chọn người tổng hợp thay thế.

## 3. Hai prompt chuẩn bị

### 3.1. Prompt 1 — NotebookLM SRC Discovery

Prompt 1 chỉ có nhiệm vụ tìm và đề xuất nguồn SRC cho chủ đề cụ thể. Nó giữ cấu trúc năm mục theo yêu cầu của PO:

1. **Bối cảnh hiện tại:** chủ đề, hệ thống, kiến trúc, mục tiêu và những điều đã biết.
2. **Vấn đề cần nghiên cứu:** câu hỏi trung tâm, vấn đề cần kiểm chứng và các giả thuyết/phương án.
3. **Yêu cầu tìm nguồn:** chủ động tìm khoảng 8–12 nguồn ứng viên, ưu tiên nguồn chính thức/sơ cấp, documentation, specification, tiêu chuẩn và nghiên cứu gốc; tìm cả nguồn ủng hộ lẫn phản biện.
4. **Tiêu chí lựa chọn:** uy tín tác giả/tổ chức, tính sơ cấp, độ mới, phiên bản, mức liên quan, khả năng truy cập và tính độc lập.
5. **Kết quả SRC Discovery:** tên tài liệu, tác giả/tổ chức, ngày xuất bản/cập nhật, URL trực tiếp, loại primary/secondary, nội dung liên quan, lý do đề xuất, giới hạn và truy vấn/domain bổ sung nếu còn thiếu nguồn.

Nếu NotebookLM có Discover sources/Web research, yêu cầu nó dùng chức năng đó. Nếu không, phải trả Search Brief gồm truy vấn cụ thể và domain/tổ chức ưu tiên. Không bịa nguồn, URL hoặc metadata.

PO kiểm tra kết quả. Đây là danh sách nguồn ứng viên và thông tin discovery; không phải báo cáo nghiên cứu đã xác minh.

### 3.2. Prompt 2 — AI Advisory Council

Prompt 2 dùng trong AI Conversation, gồm:
- Câu hỏi, bối cảnh, mục tiêu, phạm vi, ràng buộc và tiêu chí giống Prompt 1.
- Kết thúc toàn bộ phần chỉ dẫn Prompt 2 bằng đúng câu **“Và đây là nghiên cứu của NotebookLM:”**. Đây là dòng kết cố định, không thay bằng placeholder hoặc diễn đạt lại; PO dán nguyên văn toàn bộ kết quả SRC Discovery ngay bên dưới câu này. Không đặt thêm chỉ dẫn nào sau câu kết.
- Yêu cầu AI kiểm tra URL/tài liệu gốc nếu có thể truy cập; đánh dấu nguồn không truy cập được, không rõ ngày hoặc không đủ căn cứ.
- Yêu cầu phân biệt FACT, INFERENCE, ASSUMPTION và RECOMMENDATION; tìm thêm nguồn khi cần và ghi rõ nguồn bổ sung.
- Yêu cầu participant phân tích độc lập, phản biện chéo, trả lời phản biện và điều chỉnh kết luận.
- ChatGPT Lead Deep Analyst; DeepSeek Lead Synthesizer nhưng vẫn tham gia tranh biện.
- Định dạng Summary, rủi ro, độ tin cậy và câu hỏi còn mở.

Không được xem phần mô tả của NotebookLM thay thế việc đọc/kiểm tra nguồn gốc. Nếu AI không truy cập được nguồn thì phải nói rõ và không giả vờ đã xác minh.

## 4. Giới hạn độ dài NotebookLM

PO đã thử nghiệm một nội dung khoảng 3.919 ký tự và NotebookLM chấp nhận. Factory áp dụng ngưỡng nội bộ **tối đa 3.200 ký tự cho mỗi nội dung thực sự gửi vào ô chat NotebookLM**, tính cả dấu cách, dấu câu, tab, ký tự đặc biệt và xuống dòng. Mức này thấp hơn khoảng 18,35%, tạo khoảng an toàn 15–20%; không phải giới hạn chính thức do Google công bố.

Giới hạn chỉ áp dụng cho nội dung gửi NotebookLM, không áp dụng cho ChatGPT/Gemini/DeepSeek hoặc AI Conversation. Nếu cần chia Prompt 1 thành nhiều lượt, chỉ chia phần tìm nguồn; không tạo prompt Research hoặc Council Handoff riêng.

## 5. Các vòng tranh biện

1. **Independent First Position:** participant đưa ý kiến độc lập dựa trên câu hỏi và SRC Discovery Results.
2. **Cross-Review / Challenge:** participant đọc và phản biện lập luận của nhau.
3. **Rebuttal / Revision:** participant trả lời phản biện và điều chỉnh/rút lại kết luận nếu cần.
4. **ChatGPT Deep Analysis:** phân tích sâu logic, giả định, phản ví dụ, trường hợp biên, trade-off, hệ quả bậc hai và rủi ro.
5. **DeepSeek Synthesis:** tổng hợp bằng chứng, quan điểm, đồng thuận, bất đồng, phản biện và kết luận thành Summary cuối.

Số vòng có giới hạn; PO quyết định mở vòng bổ sung. Không dùng đa số phiếu thay cho bằng chứng.

## 6. Membership linh hoạt và phê duyệt

PO quyết định số lượng/danh sách participant cho từng phiên; không hard-code ba AI. Nếu chưa xác minh được broadcast/parallel orchestration, PO gửi Council Brief cho từng AI thủ công. Chatbot chuẩn bị prompt không tự động trở thành participant.

Mọi đầu ra AI là đề xuất. PO giữ quyền phê duyệt cuối cùng; không tự động cập nhật kết luận thành quyết định kiến trúc hoặc sửa GitHub.

## 7. Tài liệu liên quan

- [Quy trình vận hành Ban tham mưu AI](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).
- [Hướng dẫn sử dụng luồng nghiên cứu](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).
- [Kiến trúc Tầng 2 — AI Conversation](tier-2-ai-conversation.md).
