# Đặc tả luồng nghiên cứu và tham mưu thủ công (Tầng 1–2)

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Quy trình manual-first; không xác nhận tích hợp tự động.  
**Phạm vi:** Từ yêu cầu nghiên cứu Tầng 1 đến kết quả AI Advisory Council Tầng 2.

## 1. Luồng chuẩn

1. Product Owner (PO) đưa chủ đề, câu hỏi, bối cảnh và yêu cầu cho chatbot đang sử dụng.
2. Chatbot tạo đúng **hai prompt**: Prompt 1 cho NotebookLM SRC Discovery và Prompt 2 cho AI Advisory Council.
3. PO gửi Prompt 1 vào NotebookLM. NotebookLM tìm và đề xuất nguồn SRC; nếu không có Discover sources/Web research thì xuất Search Brief để PO tự tìm.
4. PO kiểm tra kết quả SRC Discovery, chọn nguồn phù hợp và giữ nguyên nội dung, metadata, URL và ghi chú nguồn.
5. PO gửi Prompt 2 vào AI Conversation. Nếu dài, PO chia **cùng một Prompt 2** thành các tin nhắn đánh số, không thay đổi thứ tự hoặc nội dung.
6. Sau Prompt 2, PO gửi toàn bộ kết quả SRC Discovery nguyên văn thành các tin nhắn đánh số riêng. Các AI chỉ xác nhận tiếp nhận từng phần; chưa nghiên cứu hoặc tranh biện.
7. Khi PO gửi tín hiệu chính xác **“ĐÃ GỬI ĐỦ — BẮT ĐẦU NGHIÊN CỨU”**, AI xác nhận đã nhận đủ rồi mới bắt đầu vòng lập trường độc lập.
8. Các AI kiểm tra nguồn gốc, nghiên cứu độc lập, phản biện chéo và trả lời phản biện.
9. ChatGPT thực hiện phân tích chuyên sâu; DeepSeek tổng hợp toàn bộ phiên thành Summary cuối.
10. PO đánh giá và quyết định cuối cùng.

**NotebookLM chỉ làm SRC Discovery.** Không có NotebookLM Research lần hai, Research Command riêng, Council Handoff hoặc prompt thứ ba. Tín hiệu bắt đầu sau khi nhận đủ chỉ là lệnh điều khiển trong cuộc trò chuyện, không phải prompt nghiên cứu mới.

## 2. Vai trò

- **Chatbot chuẩn bị:** tạo đúng hai prompt theo cùng câu hỏi, bối cảnh, phạm vi và tiêu chí.
- **NotebookLM:** tìm và đề xuất nguồn SRC, cung cấp metadata, URL và Search Brief khi cần; không quyết định nguồn nào được chấp thuận.
- **Product Owner:** kiểm tra/chọn nguồn, quyết định membership, chuyển dữ liệu, xác nhận đầy đủ, kiểm soát nội dung chia sẻ và phê duyệt cuối.
- **AI Conversation:** nơi các AI participant nhận Prompt 2 và SRC Discovery Results, kiểm tra nguồn gốc, nghiên cứu, phân tích và tranh biện.
- **ChatGPT — Lead Deep Analyst:** tham gia độc lập và thực hiện thêm phân tích sâu về logic, giả định, phản ví dụ, trường hợp biên, trade-off và rủi ro.
- **DeepSeek — Lead Synthesizer:** tham gia phân tích/phản biện; sau đó tổng hợp toàn bộ phiên và viết Summary cuối.

Nếu ChatGPT không khả dụng, DeepSeek có thể tổng hợp kết quả hiện có nhưng phải ghi rõ phần phân tích sâu của ChatGPT còn thiếu. Nếu DeepSeek không khả dụng, PO chọn người tổng hợp thay thế.

## 3. Hai prompt chuẩn bị

### 3.1. Prompt 1 — NotebookLM SRC Discovery

**Giữ nguyên Prompt 1 hiện có.** Việc thay đổi quy trình tiếp nhận nhiều phần ở AI Conversation không phải lý do để viết lại, rút gọn, mở rộng hoặc đổi cấu trúc Prompt 1.

Prompt 1 chỉ có nhiệm vụ tìm và đề xuất nguồn SRC cho chủ đề cụ thể. Cấu trúc hiện hành của Prompt 1 gồm:

1. **Bối cảnh hiện tại:** chủ đề, hệ thống, kiến trúc, mục tiêu và những điều đã biết.
2. **Vấn đề cần nghiên cứu:** câu hỏi trung tâm, vấn đề cần kiểm chứng và các giả thuyết/phương án.
3. **Yêu cầu tìm nguồn:** khoảng 8–12 nguồn ứng viên; ưu tiên nguồn chính thức/sơ cấp, documentation, specification, tiêu chuẩn và nghiên cứu gốc; tìm cả nguồn ủng hộ lẫn phản biện.
4. **Tiêu chí lựa chọn:** uy tín tác giả/tổ chức, tính sơ cấp, độ mới, phiên bản, mức liên quan, khả năng truy cập và tính độc lập.
5. **Kết quả SRC Discovery:** tên tài liệu, tác giả/tổ chức, ngày xuất bản/cập nhật, URL trực tiếp, loại primary/secondary, nội dung liên quan, lý do đề xuất, giới hạn và truy vấn/domain bổ sung nếu còn thiếu nguồn.

Nếu NotebookLM có Discover sources/Web research, yêu cầu nó dùng chức năng đó. Nếu không, phải trả Search Brief gồm truy vấn cụ thể và domain/tổ chức ưu tiên. Không bịa nguồn, URL hoặc metadata.

PO kiểm tra kết quả. Đây là danh sách nguồn ứng viên và thông tin discovery; không phải báo cáo nghiên cứu đã xác minh.

### 3.2. Prompt 2 — AI Advisory Council

Prompt 2 dùng trong AI Conversation và chứa toàn bộ yêu cầu nghiên cứu, vai trò, bối cảnh, phạm vi, phương án, tiêu chí, đầu ra và quy trình tranh biện.

- Phần chỉ dẫn Prompt 2 phải kết thúc bằng đúng câu **“Và đây là nghiên cứu của NotebookLM:”**.
- Câu này phải là dòng cuối của nội dung Prompt 2; không thay bằng placeholder, không diễn đạt lại và không đặt thêm chỉ dẫn nào sau câu kết.
- Kết quả SRC Discovery **không bắt buộc nằm trong cùng tin nhắn** với Prompt 2. PO gửi nguyên văn kết quả ở các tin nhắn kế tiếp, có đánh số phần nếu cần.
- Prompt 2 và SRC Discovery có thể được chia thành nhiều tin nhắn để truyền tải; các phần vẫn thuộc cùng một Prompt 2 và một bộ nguồn, không phải prompt trung gian hoặc giai đoạn mới.
- AI phải xác nhận tiếp nhận từng phần và chờ PO xác nhận đã gửi đủ trước khi nghiên cứu.
- AI phải kiểm tra URL/tài liệu gốc nếu có thể truy cập; đánh dấu nguồn không truy cập được, không rõ ngày hoặc không đủ căn cứ.
- Phân biệt FACT, INFERENCE, ASSUMPTION và RECOMMENDATION; tìm thêm nguồn khi cần và ghi rõ nguồn bổ sung.
- Participant phân tích độc lập, phản biện chéo, trả lời phản biện và điều chỉnh kết luận.
- ChatGPT là Lead Deep Analyst; DeepSeek là Lead Synthesizer nhưng vẫn tham gia tranh biện.
- Summary phải giữ rõ đồng thuận, bất đồng, rủi ro, độ tin cậy và câu hỏi còn mở.

Không được xem phần mô tả của NotebookLM thay thế việc đọc/kiểm tra nguồn gốc. Nếu AI không truy cập được nguồn thì phải nói rõ và không giả vờ đã xác minh.

## 4. Hợp đồng tiếp nhận nhiều phần trong AI Conversation

### 4.1. Cấu trúc gửi

Thứ tự bắt buộc:

1. Prompt 2 — một tin nhắn hoặc các phần `PROMPT 2 — PHẦN x/N`.
2. SRC Discovery Results — một tin nhắn hoặc các phần `SRC DISCOVERY — PHẦN x/N`.
3. PO rà soát số phần và nội dung đã nhận.
4. PO gửi đúng tín hiệu **“ĐÃ GỬI ĐỦ — BẮT ĐẦU NGHIÊN CỨU”**.
5. AI mới bắt đầu nghiên cứu.

Mỗi AI participant phải nhận cùng một phiên bản Prompt 2 và cùng một bộ SRC Discovery Results, theo cùng thứ tự. Nếu gửi thủ công cho nhiều AI, PO lặp lại quy trình tiếp nhận cho từng AI; không giả định các tab tự chia sẻ context.

### 4.2. Nguyên tắc chia phần

- Chia tại ranh giới mục/tiểu mục/bảng khi có thể; nếu một mục vẫn quá dài, chia tiếp nhưng giữ nguyên thứ tự.
- Đánh số liên tục, khai báo tổng số phần (x/N), không để phần mơ hồ hoặc không có số thứ tự.
- Giữ nguyên văn bản, bảng, Mermaid, code block, URL, metadata, citation và nội dung nguồn; không tóm tắt để vừa ô nhập.
- Mỗi phần phải độc lập xác định được phiên và loại nội dung, ví dụ `PROMPT 2 — PHẦN 2/4` hoặc `SRC DISCOVERY — PHẦN 3/5`.
- Mục tiêu khởi đầu 5.000–8.000 ký tự/tin nhắn là **heuristic vận hành thận trọng**, không phải giới hạn kỹ thuật chính thức hoặc giới hạn đã được xác minh của Atlas/AI Conversation. Giảm kích thước khi có lỗi; không áp dụng giới hạn NotebookLM cho AI Conversation.
- Sau khi gửi, PO cần kiểm tra nội dung thực tế đã được nhập/gửi đầy đủ. Nếu Extension báo partial input, mismatch hoặc timeout, dừng gửi phần tiếp theo; xác định phần lỗi, kiểm tra lịch sử chat để tránh gửi trùng, rồi gửi lại đúng phần bị lỗi.
- Không retry mù nhiều lần. Không coi việc Extension báo đã gửi là bằng chứng participant đã đọc đủ; cần kiểm tra acknowledgment của participant.

### 4.3. Trạng thái tiếp nhận của AI

Trong khi tiếp nhận:

- Chỉ xác nhận mã phần đã nhận.
- Không phân tích, tóm tắt, nêu lập trường sơ bộ hoặc bắt đầu vòng tranh biện.
- Nếu thiếu, trùng, sai thứ tự hoặc nội dung bị lỗi, nêu rõ phần và yêu cầu gửi lại.
- Chỉ bắt đầu sau tín hiệu chính xác của PO: **“ĐÃ GỬI ĐỦ — BẮT ĐẦU NGHIÊN CỨU”**.
- Nếu không còn đủ context đã nhận, báo rõ thay vì giả vờ nhớ hoặc tự lấp chỗ trống.

Tín hiệu bắt đầu không phải prompt thứ ba; nó chỉ đánh dấu rằng việc chuyển dữ liệu đã hoàn tất.

## 5. Giới hạn độ dài NotebookLM

PO đã thử nghiệm một nội dung khoảng 3.919 ký tự và NotebookLM chấp nhận. Factory áp dụng ngưỡng nội bộ **tối đa 3.200 ký tự cho mỗi nội dung thực sự gửi vào ô chat NotebookLM**, tính cả dấu cách, dấu câu, tab, ký tự đặc biệt và xuống dòng. Mức này thấp hơn khoảng 18,35%, tạo khoảng an toàn 15–20%; không phải giới hạn chính thức do Google công bố.

Giới hạn chỉ áp dụng cho nội dung gửi NotebookLM, không áp dụng cho ChatGPT/Gemini/DeepSeek/Atlas hoặc AI Conversation. Nếu cần chia Prompt 1 thành nhiều lượt, chỉ chia nội dung tìm nguồn; không tạo prompt Research hoặc Council Handoff riêng.

## 6. Các vòng tranh biện

1. **Independent First Position:** participant đưa ý kiến độc lập dựa trên câu hỏi và SRC Discovery Results đã nhận đủ.
2. **Cross-Review / Challenge:** participant đọc và phản biện lập luận của nhau.
3. **Rebuttal / Revision:** participant trả lời phản biện và điều chỉnh/rút lại kết luận nếu cần.
4. **ChatGPT Deep Analysis:** phân tích sâu logic, giả định, phản ví dụ, trường hợp biên, trade-off, hệ quả bậc hai và rủi ro.
5. **DeepSeek Synthesis:** tổng hợp bằng chứng, quan điểm, đồng thuận, bất đồng, phản biện và kết luận thành Summary cuối.

Số vòng có giới hạn; PO quyết định mở vòng bổ sung. Không dùng đa số phiếu thay cho bằng chứng.

## 7. Membership linh hoạt và phê duyệt

PO quyết định số lượng/danh sách participant cho từng phiên; không hard-code ba AI. Nếu chưa xác minh được broadcast/parallel orchestration, PO gửi Council Brief theo các phần cho từng AI thủ công. Chatbot chuẩn bị prompt không tự động trở thành participant.

Mọi đầu ra AI là đề xuất. PO giữ quyền phê duyệt cuối cùng; không tự động cập nhật kết luận thành quyết định kiến trúc hoặc sửa GitHub.

## 8. Hợp đồng Summary cuối

DeepSeek tổng hợp toàn bộ phiên, không chỉ tóm tắt tuần tự:

1. Câu hỏi ban đầu và SRC Discovery Results.
2. Quan điểm độc lập của từng participant.
3. Điểm đồng thuận và căn cứ hỗ trợ.
4. Điểm bất đồng, luận cứ mạnh nhất của từng bên.
5. Phản biện đã được trả lời, kết luận đã điều chỉnh/rút lại.
6. Claim được SRC hỗ trợ, mâu thuẫn hoặc chưa kiểm chứng.
7. So sánh phương án, trade-off, rủi ro và chi phí.
8. Khuyến nghị, điều kiện áp dụng và mức độ chắc chắn.
9. Câu hỏi/rủi ro chưa giải quyết.
10. Nội dung PO cần quyết định.

Summary gồm: Executive Summary; SRC Discovery Results; Participant Positions; Consensus; Disagreements; Evidence Assessment; Options and Trade-offs; Recommendation; Confidence and Open Questions; Product Owner Decision Required.

DeepSeek có thể đề xuất khuyến nghị nhưng trạng thái vẫn là PROPOSED tới khi PO phê duyệt.

## 9. Khả năng tiếp tục khi participant không khả dụng

Nếu ChatGPT không khả dụng, participant còn lại có thể tiếp tục trong phạm vi context thực sự đã nhận; DeepSeek có thể tổng hợp và phải ghi rõ phần phân tích sâu của ChatGPT còn thiếu. Nếu DeepSeek không khả dụng, PO chọn người tổng hợp thay thế. Không tự động retry để né quota, đổi account hoặc giả vờ participant đã hoàn thành.

## 10. Quy tắc bằng chứng, trạng thái và bảo mật

Phân biệt dữ kiện được SRC hỗ trợ, hỗ trợ một phần, mâu thuẫn SRC, chưa tìm thấy bằng chứng và suy luận/quan điểm. Không coi sự đồng thuận của nhiều AI là chứng cứ.

| Trạng thái | Ý nghĩa |
|---|---|
| **RECEIVING** | Đang nhận các phần Prompt 2/SRC; chưa nghiên cứu. |
| **RECEIVED_PARTIAL** | Đã nhận một phần nhưng chưa đủ tổng số phần. |
| **READY_TO_START** | PO đã xác nhận đủ phần và participant có thể bắt đầu. |
| **PROPOSED** | Đã có phân tích/khuyến nghị; PO chưa phê duyệt. |
| **PARTIAL_REVIEW** | Thiếu participant hoặc lượt phản biện quan trọng. |
| **SRC_CHECKED** | Claim đã được đối chiếu SRC được chỉ định; không đồng nghĩa phê duyệt. |
| **APPROVED** | PO đã chấp thuận rõ ràng. |
| **REJECTED / DEFERRED** | PO không chấp thuận hoặc hoãn quyết định. |

Không gửi password, cookie, session token, secret, dữ liệu cá nhân hoặc dữ liệu người dùng thật. Không commit transcript thô hoặc nội dung riêng tư vào repository công khai. Mọi tích hợp tương lai phải được PoC riêng; runbook này không hàm ý automation đã được triển khai.

## 11. Tài liệu liên quan

- [Đặc tả luồng nghiên cứu và tham mưu Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md).
- [Hướng dẫn sử dụng luồng nghiên cứu](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).
- [Kiến trúc Tầng 2 — AI Conversation](tier-2-ai-conversation.md).
