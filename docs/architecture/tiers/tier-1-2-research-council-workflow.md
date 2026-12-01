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

### 3.3. Hợp đồng định dạng NotebookLM Prompt dùng chung cho mọi AI

Dù người chuẩn bị là ChatGPT, Gemini, DeepSeek hay AI provider khác, **NotebookLM Research Prompt phải giữ cùng cấu trúc theo mẫu nghiên cứu do Product Owner cung cấp**. Không tự ý đổi thành một câu lệnh ngắn chung chung hoặc bỏ các mục cốt lõi.

Prompt phải mở đầu bằng yêu cầu tìm SRC đáng tin cậy, ưu tiên tài liệu chính thức, documentation, kiến trúc mã nguồn mở và nghiên cứu kỹ thuật. Nội dung bắt buộc giữ đúng năm tiêu đề:

1. **Bối cảnh hiện tại** — mô tả hệ thống, kiến trúc, thành phần và trạng thái đã biết; phân biệt sự thật đã xác minh với định hướng/giả thuyết.
2. **Vấn đề cần nghiên cứu** — nêu nghi vấn, câu hỏi trung tâm, các phương án đang cân nhắc và điều cần giải quyết.
3. **Yêu cầu nghiên cứu** — lĩnh vực/mô hình/công nghệ cần khảo sát, câu hỏi phân tích, tình huống kiểm tra và yêu cầu bằng chứng.
4. **Tiêu chí lựa chọn** — nguyên tắc, ưu tiên, ràng buộc, trade-off và tiêu chí đánh giá.
5. **Kết quả cần trả về** — nguồn SRC có URL và trích dẫn; phân tích phương án; bảng so sánh; sơ đồ kiến trúc; phân định trách nhiệm và luồng hoạt động; khuyến nghị; câu hỏi chuyển sang AI Advisory Council.

Prompt được thực hiện theo hai chặng:
- **Chặng 1 — SRC Discovery:** yêu cầu NotebookLM chủ động tìm/đề xuất 8–12 nguồn ứng viên. Nếu giao diện có Discover sources/Web research, yêu cầu dùng chức năng đó. Nếu không, AI phải cung cấp Search Brief gồm truy vấn cụ thể, domain/tổ chức cần tìm và tiêu chí để PO tự tìm. Với mỗi ứng viên cần có tên tài liệu, tác giả/tổ chức, ngày, URL trực tiếp, loại nguồn, chủ đề được hỗ trợ và lý do đề xuất. Không bịa nguồn/URL. Kết quả discovery là danh sách ứng viên, chưa phải SRC đã được NotebookLM đọc.
- **Cổng PO chọn nguồn:** PO kiểm tra, chọn và tự thêm các nguồn được chấp thuận vào NotebookLM. Không tự động thêm nguồn và không coi nguồn chưa được thêm là bằng chứng.
- **Chặng 2 — Research:** sau khi PO đã thêm nguồn, chạy Research Command. NotebookLM phải trả lời theo đúng năm mục của prompt, trích dẫn nguồn cho claim quan trọng, phân tích theo các tiêu chí và tạo đầy đủ đầu ra yêu cầu. Nêu rõ khoảng trống nếu nguồn chưa đủ.

Mọi AI được yêu cầu chuẩn bị một phiên nghiên cứu phải xuất thành bốn khối riêng: **(A) NotebookLM Research Prompt theo đúng năm mục; (B) SRC Discovery Command; (C) Research Command sau khi PO thêm nguồn; (D) AI Advisory Council Prompt** có placeholder Council Handoff. Bốn khối phải dùng chung câu hỏi, bối cảnh, phạm vi và tiêu chí. Nếu PO đã cung cấp prompt mẫu, phải giữ nguyên nội dung cốt lõi và cấu trúc, chỉ cải thiện độ rõ ràng, không tự ý lược bỏ.

Không được chỉ trả lời “Notebook chưa có SRC, bạn có muốn tôi tìm trên web không?” khi nhiệm vụ đã yêu cầu SRC Discovery. Hãy bắt đầu discovery theo năng lực thực sự có sẵn; nếu không có công cụ tìm nguồn trong giao diện hiện tại, nói rõ giới hạn và xuất Search Brief dùng được ngay. Không giả vờ đã tìm web hoặc xác minh URL nếu chưa thực hiện.

### Quy ước kích thước prompt gửi trực tiếp vào NotebookLM

Không được xuất một Research Prompt dài rồi hướng dẫn PO dán nguyên khối vào ô chat. Khối A là **master research brief/checklist**; B và C mới là lệnh thực thi trực tiếp; D chỉ dùng cho AI Advisory Council.

PO đã thử nghiệm một đoạn văn bản dài khoảng 3.919 ký tự và NotebookLM chấp nhận. Factory áp dụng giới hạn nội bộ **3.200 ký tự cho mỗi lượt thực sự gửi vào NotebookLM**, tính cả dấu cách, tab, dấu câu, ký tự đặc biệt và xuống dòng; thấp hơn mẫu thử khoảng 18,35%, tạo khoảng an toàn 15–20%. Đây là ngưỡng thực nghiệm do PO cung cấp, không phải giới hạn chính thức của Google.

Giới hạn này **chỉ áp dụng cho nội dung gửi vào NotebookLM**. Không áp dụng cho prompt do ChatGPT/Gemini/DeepSeek/AI khác tạo hoặc nhận, cho master research brief khối A hoặc Council Prompt. Các AI khác phải giữ nguyên cấu trúc và deliverables. Nội dung dài hơn phải chia thành nhiều lượt NotebookLM, không cắt bỏ yêu cầu để ép vừa một lượt.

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
