# Hướng dẫn sử dụng luồng nghiên cứu: NotebookLM + AI Advisory Council

**Ngôn ngữ:** Tiếng Việt  
**Đối tượng:** Product Owner đang trực tiếp thao tác giữa các chatbot, NotebookLM và AI Conversation.  
**Cách vận hành:** Thủ công bằng sao chép/dán; chưa có tích hợp tự động.

Tài liệu này hướng dẫn cách sử dụng luồng hai khu vực làm việc. Đặc tả chi tiết nằm tại [Đặc tả luồng nghiên cứu và tham mưu thủ công](../../architecture/tiers/tier-1-2-research-council-workflow.md).

## 1. Chuẩn bị hai khu vực

### Tab 1 — Chuẩn bị nghiên cứu

Mở:
- Một chatbot tùy chọn, ví dụ ChatGPT Web, để phân tích yêu cầu và tạo hai đầu ra.
- NotebookLM để tiếp nhận prompt nghiên cứu, quản lý SRC và kiểm tra kết luận sau thảo luận.

### Tab 2 — AI Advisory Council

Mở AI Conversation và các chatbot participant mà Product Owner muốn mời tham gia. Product Owner là người chủ trì cuộc thảo luận.

**Lưu ý:** NotebookLM và AI Conversation không tích hợp trực tiếp. Mọi nội dung chuyển giữa chúng đều do Product Owner tự sao chép/dán hoặc tải lên.

## 2. Gửi yêu cầu nghiên cứu cho chatbot ở Tab 1

Thay phần [CHỦ ĐỀ] bằng nội dung cần nghiên cứu rồi gửi:

~~~text
Tôi muốn nghiên cứu: [CHỦ ĐỀ]

Hãy phân tích yêu cầu nghiên cứu và chia kết quả thành hai phần độc lập:

1. Prompt nghiên cứu, tìm kiếm SRC dành cho NotebookLM.
2. Nội dung và các vấn đề cần đưa ra thảo luận cho AI Advisory Council.

Yêu cầu chung:
- Hai phần phải cùng phục vụ một mục tiêu nghiên cứu và có liên kết về nội dung.
- Phần 1 phải là prompt hoàn chỉnh, có thể sao chép trực tiếp vào NotebookLM để tìm kiếm/tiếp nhận SRC và nghiên cứu.
- Phần 2 phải đủ cụ thể để có thể sao chép trực tiếp vào AI Conversation và bắt đầu thảo luận.
- Làm rõ phạm vi, mốc thời gian, câu hỏi trọng tâm và những giả thuyết cần kiểm chứng.
- Phân biệt dữ kiện đã có căn cứ với giả thuyết, suy luận hoặc dự báo.
- Trình bày riêng biệt hai phần, có tiêu đề rõ ràng.
- Không tự ý mở rộng sang nhiệm vụ hoặc quy trình khác ngoài yêu cầu.
~~~

Đây là câu lệnh dùng theo từng đề tài, không phải Master Prompt cần cài đặt cố định. Product Owner có thể bổ sung phạm vi, đối tượng hoặc mốc thời gian ngay trong yêu cầu.

## 3. Sao chép hai phần sang đúng công cụ

Sau khi chatbot trả lời:

1. Tìm phần **NotebookLM Research Prompt**, sao chép riêng phần này và gửi vào NotebookLM.
2. Tìm phần **AI Advisory Council Brief**, sao chép riêng phần này và gửi vào AI Conversation.
3. Kiểm tra NotebookLM đã có đúng SRC cần nghiên cứu. Product Owner tự chọn, tải hoặc thêm nguồn nếu cần.
4. Bắt đầu thảo luận ở AI Conversation.

Có thể triển khai hai việc gần như song song: trong khi NotebookLM xử lý SRC, Product Owner điều phối Ban tham mưu. Nếu Council cần căn cứ cụ thể, hãy chuyển phần ghi chú/kết quả nghiên cứu có nguồn từ NotebookLM sang AI Conversation.

Không cần sao chép toàn bộ câu trả lời của chatbot chuẩn bị vào cả hai nơi. Chỉ chuyển đúng phần dành cho công cụ tương ứng.

## 4. Kết thúc thảo luận và đưa transcript vào NotebookLM

Khi Ban tham mưu đã thảo luận đủ, Product Owner sao chép transcript cần kiểm tra. Nên giữ:
- Các nhận định và kết luận chính.
- Lập luận hoặc phản biện quan trọng.
- Link, tên tài liệu và nguồn mà các AI đã viện dẫn.
- Các điểm bất đồng hoặc còn chưa chắc chắn.

Đưa transcript vào NotebookLM như một nội dung riêng, tách biệt với các SRC gốc. Nếu NotebookLM cho phép đổi tên nguồn, có thể đặt tên dễ nhận biết như “Transcript AI Advisory Council — [chủ đề]”.

Sau đó gửi yêu cầu sau vào NotebookLM:

~~~text
Hãy đối chiếu transcript AI Advisory Council vừa được cung cấp với các nguồn SRC gốc đang có trong Notebook này.

QUY TẮC QUAN TRỌNG:
- SRC gốc là căn cứ để kiểm tra.
- Transcript AI Advisory Council là nội dung cần kiểm định, không phải bằng chứng để tự xác nhận kết luận trong transcript.
- Không coi một nhận định là đúng chỉ vì nhiều chatbot cùng đồng ý.
- Không tự bổ sung dữ kiện hoặc nguồn không có trong tài liệu.
- Khi trích dẫn, hãy chỉ rõ tài liệu SRC hỗ trợ nhận định.

Hãy thực hiện:
1. Liệt kê các kết luận/nhận định quan trọng trong transcript.
2. Với từng nhận định, phân loại:
   - Được SRC hỗ trợ.
   - Được hỗ trợ một phần.
   - Mâu thuẫn với SRC.
   - Chưa tìm thấy bằng chứng trong bộ SRC hiện tại.
   - Là suy luận, dự báo hoặc quan điểm.
3. Trích dẫn các đoạn trong SRC liên quan đến từng nhận định.
4. Chỉ ra nguồn mâu thuẫn nhau, nguồn quá cũ hoặc khác phạm vi.
5. Nêu những kết luận đang diễn giải vượt quá bằng chứng.
6. Liệt kê chính xác những điểm cần AI Advisory Council thảo luận hoặc làm rõ tiếp.

Cuối cùng, đưa ra đánh giá tổng thể về mức độ vững chắc của kết luận. Không tự phê duyệt thay Product Owner.
~~~

## 5. Nếu NotebookLM phát hiện vấn đề

Không cần yêu cầu Ban tham mưu thảo luận lại toàn bộ từ đầu.

Sao chép các điểm chưa đạt từ NotebookLM sang AI Conversation bằng yêu cầu:

~~~text
NotebookLM đã đối chiếu transcript của chúng ta với bộ SRC và phát hiện các điểm cần làm rõ dưới đây:

[DÁN CÁC FINDING CỦA NOTEBOOKLM]

Hãy tiếp tục thảo luận tập trung vào những điểm này:
1. Kiểm tra lại lập luận và giả định liên quan.
2. Đối chiếu với SRC được trích dẫn.
3. Giải thích nguyên nhân nếu có mâu thuẫn.
4. Điều chỉnh hoặc rút lại kết luận nếu không đủ căn cứ.
5. Ghi rõ điểm nào vẫn chưa thể kết luận.

Không lặp lại những nội dung đã được giải quyết và không tự tạo nguồn hoặc bằng chứng.
Hãy bàn giao phần kết quả bổ sung để Product Owner đưa trở lại NotebookLM đối chiếu.
~~~

Nếu vấn đề là thiếu nguồn, Product Owner bổ sung SRC trước hoặc song song. Không yêu cầu Council tạo ra bằng chứng thay cho tài liệu nguồn.

Sau vòng trao đổi bổ sung, đưa phần cập nhật cần thiết trở lại NotebookLM để kiểm tra tiếp. Lặp lại khi cần.

## 6. Khi nào chuyển xuống Tầng 3?

Khi NotebookLM không còn chỉ ra vấn đề trọng yếu chưa được xử lý, Product Owner xem xét:
- Các kết luận chính đã có SRC phù hợp hỗ trợ hay chưa.
- Những mâu thuẫn giữa các nguồn đã được ghi nhận hay chưa.
- Những suy luận, dự báo và giả định đã được phân biệt với dữ kiện hay chưa.
- Các điểm chưa thể kết luận và rủi ro còn lại đã được nêu rõ hay chưa.

Nếu Product Owner chấp thuận, tổng hợp thành brief/kết luận đã duyệt và chuyển xuống Tầng 3 — Builder — khi cần tạo scaffold, prototype hoặc initial source.

NotebookLM chỉ hỗ trợ đối chiếu bằng chứng; Product Owner là người quyết định cuối cùng.

## 7. Lưu ý khi sử dụng

- Đây là quy trình bán thủ công; Product Owner tự chuyển nội dung giữa các công cụ.
- Không giả định chatbot Tab 1 có thể trực tiếp điều khiển NotebookLM.
- Không giả định AI Conversation có thể đọc NotebookLM hoặc tự nhận nguồn SRC.
- Giữ transcript và nguồn gốc riêng biệt khi đưa vào NotebookLM.
- Không ép các chatbot đồng thuận; ghi nhận ý kiến trái chiều khi bằng chứng chưa đủ.
- Không tải dữ liệu riêng tư, bí mật hoặc tài liệu chưa được phép lên dịch vụ AI hay repository Public.
- Chỉ công bố lên GitHub những brief/decision đã được Product Owner duyệt và làm sạch.
