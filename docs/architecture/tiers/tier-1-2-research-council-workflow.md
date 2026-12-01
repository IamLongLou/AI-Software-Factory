# Đặc tả luồng nghiên cứu và tham mưu thủ công (Tầng 1–2)

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Quy trình manual-first; không xác nhận tích hợp tự động.  
**Phạm vi:** Từ yêu cầu nghiên cứu Tầng 1 đến kết quả AI Advisory Council Tầng 2.

## 1. Luồng chuẩn

1. Product Owner (PO) đưa câu hỏi, bối cảnh và yêu cầu nghiên cứu cho ChatGPT Web hoặc AI provider được chọn.
2. AI chuẩn bị đúng **hai prompt**: (1) NotebookLM Research Prompt; (2) AI Advisory Council Prompt.
3. PO gửi Prompt 1 vào NotebookLM. Prompt này xử lý SRC Discovery trước; NotebookLM trả danh sách nguồn ứng viên/Search Brief rồi dừng.
4. PO kiểm tra và tự thêm các SRC được chấp thuận vào NotebookLM.
5. PO tiếp tục ngay trong cùng cuộc trò chuyện NotebookLM để thực hiện Research theo Prompt 1 ban đầu. NotebookLM trả báo cáo grounded và Council Handoff.
6. PO chèn Council Handoff vào Prompt 2, sau đó gửi Council Brief cho các AI participant đã chọn.
7. Các AI phân tích độc lập, phản biện chéo và trả lời phản biện qua số vòng có giới hạn.
8. ChatGPT thực hiện phân tích chuyên sâu; DeepSeek tổng hợp toàn bộ phiên thành Summary cuối.
9. PO đánh giá và quyết định cuối cùng.

**Không tạo prompt thứ ba hoặc prompt riêng cho SRC Discovery/Research.** Câu nhắn ngắn để NotebookLM tiếp tục sau khi PO thêm nguồn chỉ là thao tác nối tiếp trong cùng cuộc trò chuyện.

## 2. Vai trò

- **ChatGPT Web / AI provider chuẩn bị:** tạo đúng hai prompt theo cùng câu hỏi, bối cảnh, phạm vi và tiêu chí.
- **NotebookLM:** tìm nguồn ứng viên, sau Source Gate nghiên cứu dựa trên SRC thực tế đã được thêm; cung cấp bằng chứng và Council Handoff.
- **Product Owner:** kiểm tra/chọn/thêm SRC, quyết định membership, kiểm soát nội dung chia sẻ và phê duyệt cuối.
- **AI Conversation:** không gian thảo luận với membership do PO lựa chọn theo từng phiên.
- **ChatGPT — Lead Deep Analyst:** tham gia tranh biện và thực hiện thêm phân tích sâu về logic, giả định, phản ví dụ, trường hợp biên, trade-off và rủi ro.
- **DeepSeek — Lead Synthesizer:** cũng tham gia phân tích/phản biện; sau đó tổng hợp toàn bộ phiên và viết Summary cuối.

Nếu ChatGPT không khả dụng, DeepSeek có thể tổng hợp kết quả hiện có nhưng phải ghi rõ phần phân tích sâu của ChatGPT còn thiếu. Nếu DeepSeek không khả dụng, PO chọn người tổng hợp thay thế.

## 3. Hai prompt chuẩn bị

### 3.1. Prompt 1 — NotebookLM Research Prompt

Đây là **một prompt duy nhất** cho cả SRC Discovery và Research. Prompt phải giữ đúng năm mục theo mẫu PO cung cấp:

1. **Bối cảnh hiện tại:** hệ thống, kiến trúc, thành phần và trạng thái đã biết; phân biệt FACT đã xác minh với định hướng/giả thuyết.
2. **Vấn đề cần nghiên cứu:** câu hỏi trung tâm, vấn đề cần giải quyết và các phương án đang cân nhắc.
3. **Yêu cầu nghiên cứu:** lĩnh vực/mô hình/công nghệ cần khảo sát, câu hỏi phân tích, scenario và yêu cầu bằng chứng.
4. **Tiêu chí lựa chọn:** nguyên tắc, ưu tiên, ràng buộc, trade-off và tiêu chí đánh giá.
5. **Kết quả cần trả về:** SRC và trích dẫn; phân tích phương án; bảng so sánh; sơ đồ kiến trúc; phân định trách nhiệm/luồng hoạt động; khuyến nghị; rủi ro và câu hỏi chuyển sang Hội đồng. Danh sách deliverable cụ thể theo yêu cầu từng phiên.

Prompt vận hành theo thứ tự ngay bên trong nội dung:

- **SRC Discovery:** yêu cầu tìm khoảng 8–12 nguồn ứng viên, ưu tiên nguồn chính thức/sơ cấp, documentation/specification, tiêu chuẩn và nghiên cứu gốc. Mỗi ứng viên có tên, tác giả/tổ chức, ngày, URL, loại nguồn và lý do liên quan. Dùng Discover sources/Web research nếu có; nếu không, tạo Search Brief gồm truy vấn và domain/tổ chức ưu tiên. Không bịa nguồn.
- **PO Source Gate:** dừng sau Discovery để PO kiểm tra và tự thêm nguồn. Nguồn ứng viên chưa được PO thêm không phải SRC đã đọc và không được dùng làm bằng chứng.
- **Research:** chỉ sau khi PO báo đã thêm SRC, tiếp tục trong cùng cuộc trò chuyện. Nghiên cứu dựa trên các SRC thực sự có trong Notebook, trích dẫn claim quan trọng, phân biệt FACT/INFERENCE/ASSUMPTION/RECOMMENDATION, nêu mâu thuẫn và khoảng trống; hoàn thành toàn bộ deliverables của mục 5.
- **Council Handoff:** đặt ở đầu báo cáo cuối, dài 120–200 từ, nêu kết luận sơ bộ, bằng chứng quan trọng, bất đồng/giới hạn và câu hỏi Hội đồng cần phản biện.

AI phải tạo Prompt 1 theo chủ đề thực tế của PO và giữ nguyên nội dung cốt lõi của prompt mẫu nếu PO cung cấp. Không tách Discovery và Research thành hai prompt.

### 3.2. Prompt 2 — AI Advisory Council Prompt

Prompt chuẩn bị cho AI Conversation, gồm:
- Câu hỏi, bối cảnh, phạm vi, mục tiêu, ràng buộc và tiêu chí giống Prompt 1.
- Placeholder **[DÁN COUNCIL HANDOFF CỦA NOTEBOOKLM VÀO ĐÂY]**.
- Vai trò participant và cách phân tích độc lập, phản biện chéo, trả lời phản biện/điều chỉnh kết luận.
- ChatGPT Lead Deep Analyst; DeepSeek Lead Synthesizer nhưng vẫn tham gia tranh biện.
- Định dạng Summary, tiêu chí bằng chứng, giới hạn và quyền phê duyệt của PO.

Prompt 2 chỉ được gửi sau khi PO chèn Council Handoff từ nghiên cứu NotebookLM.

## 4. Giới hạn độ dài NotebookLM

PO đã thử nghiệm một nội dung khoảng 3.919 ký tự và NotebookLM chấp nhận. Factory áp dụng ngưỡng nội bộ **tối đa 3.200 ký tự cho mỗi nội dung thực sự gửi vào ô chat NotebookLM**, tính cả dấu cách, dấu câu, tab, ký tự đặc biệt và xuống dòng. Mức này thấp hơn khoảng 18,35%, tạo khoảng an toàn 15–20%; không phải giới hạn chính thức do Google công bố.

Giới hạn chỉ áp dụng cho nội dung gửi NotebookLM, không áp dụng cho ChatGPT/Gemini/DeepSeek hoặc AI provider khác. Nếu cần nhiều lượt để hoàn tất báo cáo, tiếp tục cùng cuộc trò chuyện và giữ nguyên các deliverable; không sinh thêm bộ prompt riêng hoặc cắt yêu cầu quan trọng.

## 5. Các vòng tranh biện

1. **Independent First Position:** participant đưa ý kiến độc lập trước khi đọc câu trả lời của AI khác.
2. **Cross-Review / Challenge:** participant đọc và phản biện lập luận của nhau.
3. **Rebuttal / Revision:** participant trả lời phản biện và điều chỉnh/rút lại kết luận nếu cần.
4. **ChatGPT Deep Analysis:** phân tích sâu logic, giả định, phản ví dụ, trường hợp biên, trade-off, hệ quả bậc hai và rủi ro.
5. **DeepSeek Synthesis:** tổng hợp bằng chứng, quan điểm, đồng thuận, bất đồng, phản biện và kết luận thành Summary cuối.

Số vòng có giới hạn; PO quyết định mở vòng bổ sung. Không dùng đa số phiếu thay cho bằng chứng.

## 6. Membership linh hoạt và phê duyệt

PO quyết định số lượng/danh sách participant cho từng phiên; không hard-code ba AI. Nếu chưa xác minh được broadcast/parallel orchestration, PO gửi Council Brief cho từng AI thủ công. ChatGPT Web ở bước chuẩn bị không tự động trở thành participant.

Mọi đầu ra AI là đề xuất. PO giữ quyền phê duyệt cuối cùng; không tự động cập nhật kết luận thành quyết định kiến trúc hoặc sửa GitHub.

## 7. Tài liệu liên quan

- [Quy trình vận hành Ban tham mưu AI](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).
- [Hướng dẫn sử dụng luồng nghiên cứu](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).
- [Kiến trúc Tầng 2 — AI Conversation](tier-2-ai-conversation.md).
