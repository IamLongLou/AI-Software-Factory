# Đặc tả luồng nghiên cứu và tham mưu thủ công (Tầng 1–2)

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Đặc tả quy trình vận hành thủ công do Product Owner mô tả và đang thử nghiệm; chưa phải thiết kế tự động hóa.  
**Phạm vi:** Luồng chuẩn bị nghiên cứu ở Tầng 1, thảo luận tại Tầng 2 và chuyển kết quả giữa NotebookLM với AI Conversation.

## 1. Mục tiêu

Với một yêu cầu nghiên cứu, chatbot chuẩn bị tạo ra ngay trong một lượt trả lời hai đầu ra có liên kết:

1. **NotebookLM Research Prompt:** prompt để tìm kiếm, lựa chọn và nghiên cứu nguồn tài liệu (SRC) trong NotebookLM.
2. **AI Advisory Council Brief:** nội dung, câu hỏi và các vấn đề cần đưa ra thảo luận trong AI Advisory Council.

Product Owner sử dụng hai đầu ra này để khởi động hai công việc, có thể tiến hành song song khi phù hợp. Sau khi Ban tham mưu thảo luận, Product Owner chuyển transcript sang NotebookLM để đối chiếu với SRC. Nếu còn điểm chưa ổn, Product Owner đưa đúng các điểm đó trở lại Ban tham mưu để làm rõ.

Mục tiêu là giảm việc chuẩn bị lặp lại, không phải xây thêm một hệ thống điều phối.

## 2. Mô hình sử dụng: hai khu vực làm việc

### Khu vực / Tab 1 — Chuẩn bị nghiên cứu

Gồm hai công cụ do Product Owner tự sử dụng:

- **Chatbot chuẩn bị:** ChatGPT Web hoặc chatbot khác do Product Owner lựa chọn. Nhận yêu cầu nghiên cứu và tạo hai đầu ra ở mục 3.
- **NotebookLM:** tiếp nhận prompt nghiên cứu, nguồn SRC do Product Owner tìm/chọn/tải, ghi chú nghiên cứu và transcript cần đối chiếu.

Tên “Tab 1” chỉ khu vực làm việc logic; không bắt buộc chatbot và NotebookLM nằm trong cùng một tab trình duyệt.

### Khu vực / Tab 2 — AI Advisory Council

- Sử dụng AI Conversation làm nơi Product Owner chủ trì thảo luận với các chatbot/AI participant đã mở và lựa chọn.
- AI Conversation là không gian thảo luận của Tầng 2; không phải thành phần tích hợp sẵn với NotebookLM.
- Product Owner quyết định participant, cung cấp bối cảnh, điều phối trao đổi, yêu cầu phản biện và kết thúc thảo luận.

### Ranh giới thao tác hiện tại

NotebookLM và AI Conversation đang hoạt động độc lập. Product Owner là người chuyển nội dung giữa chúng bằng thao tác sao chép/dán hoặc tải tài liệu phù hợp.

Không giả định có:
- Đồng bộ nguồn, hội thoại hoặc lịch sử tự động giữa hai công cụ.
- API, extension, connector hoặc bot tự chuyển nội dung.
- Tự động mở tab, gửi prompt, đọc kết quả hoặc chạy vòng lặp.
- Một Master Prompt bắt buộc phải được cài cố định. Prompt mẫu theo từng yêu cầu ở tài liệu hướng dẫn chỉ là cách nhắn thuận tiện cho Product Owner.

## 3. Hai đầu ra bắt buộc từ chatbot chuẩn bị

### 3.1. NotebookLM Research Prompt

Đây là prompt hoàn chỉnh, có thể sao chép trực tiếp vào NotebookLM. Nội dung cần được điều chỉnh theo chủ đề cụ thể, tối thiểu gồm:

1. Mục tiêu nghiên cứu và câu hỏi nghiên cứu chính.
2. Phạm vi, đối tượng, thị trường/địa lý và mốc thời gian.
3. Các nhóm chủ đề cần tìm tài liệu; từ khóa và truy vấn gợi ý.
4. Loại nguồn cần ưu tiên: nguồn sơ cấp, tài liệu chính thức, báo cáo nghiên cứu, tiêu chuẩn, tài liệu kỹ thuật và công trình học thuật phù hợp.
5. Tiêu chí đánh giá nguồn: nguồn gốc, tác giả/tổ chức, ngày công bố/cập nhật, tính liên quan, độ tin cậy và khả năng kiểm chứng.
6. Những điểm cần NotebookLM tổng hợp, so sánh hoặc xác định còn thiếu sau khi có nguồn.
7. Định dạng kết quả mong muốn, ưu tiên trích dẫn có thể truy ngược về tài liệu nguồn.

Chatbot chỉ soạn prompt và đề xuất hướng tìm nguồn. Nó không được tuyên bố đã tìm thấy hoặc xác minh nguồn nếu chưa thực sự có kết quả để kiểm tra. Product Owner vẫn là người lựa chọn nguồn và đưa nguồn phù hợp vào NotebookLM.

### 3.2. AI Advisory Council Brief

Đây là brief hoàn chỉnh, có thể sao chép trực tiếp vào AI Conversation. Nội dung cần có:

1. Vấn đề trung tâm cần Ban tham mưu làm rõ.
2. Mục tiêu và câu hỏi cần đạt được sau thảo luận.
3. Các khía cạnh hoặc chủ đề cần bàn.
4. Giả thuyết, nhận định sơ bộ cần kiểm chứng; phải ghi rõ đó là giả thuyết, không phải sự thật đã xác minh.
5. Các góc nhìn đối lập, trade-off và phản biện cần được xem xét.
6. Rủi ro, giả định và điểm mù có thể bị bỏ qua.
7. Những câu hỏi cụ thể để các AI participant trao đổi và phản biện lẫn nhau.
8. Kết quả Ban tham mưu cần bàn giao: kết luận, lý do, căn cứ/nguồn được viện dẫn, bất đồng còn lại, mức độ chắc chắn và câu hỏi chưa giải quyết.

Brief không được áp đặt kết luận từ trước hoặc ép các AI phải đồng thuận.

### 3.3. Liên kết giữa hai đầu ra

Hai đầu ra phải xuất phát từ cùng một yêu cầu, dùng cùng phạm vi và mốc thời gian. Những câu hỏi Ban tham mưu cần thảo luận phải tương ứng với nội dung cần tìm bằng chứng trong NotebookLM.

Ví dụ: nếu Council cần bàn về mức độ khả thi của Agentic AI trong doanh nghiệp, Research Prompt cũng cần hướng NotebookLM tìm bằng chứng về triển khai thực tế, hiệu quả, chi phí, giới hạn, rủi ro và các trường hợp thất bại — không chỉ tìm bài viết dự báo xu hướng.

Chatbot phải trình bày tách biệt hai phần, đặt tiêu đề rõ để Product Owner chỉ sao chép phần cần dùng.

## 4. Trình tự vận hành

### Bước 1 — Product Owner nêu yêu cầu một lần

Product Owner nhập chủ đề/mục tiêu nghiên cứu vào chatbot ở Khu vực Tab 1 và yêu cầu tạo hai đầu ra theo mục 3.

### Bước 2 — Chatbot tạo hai đầu ra

Chatbot trả về:
- Phần A — NotebookLM Research Prompt.
- Phần B — AI Advisory Council Brief.

Product Owner kiểm tra nhanh xem hai phần có cùng mục tiêu, phạm vi và mốc thời gian hay không trước khi sử dụng.

### Bước 3 — Product Owner khởi động hai luồng

- Sao chép Phần A sang NotebookLM. Product Owner dùng chức năng tìm nguồn hiện có của NotebookLM nếu phù hợp; nếu cần thì tự tìm, chọn, tải và thêm SRC vào Notebook. Không mặc định NotebookLM sẽ tự tìm được mọi nguồn chỉ từ prompt.
- Sao chép Phần B sang AI Conversation để khởi động Ban tham mưu.
- Hai công việc có thể tiến hành song song để tiết kiệm thời gian. Việc song song là do Product Owner thao tác giữa hai công cụ, không phải hai công cụ đang kết nối hoặc tự gọi nhau.
- Khi đã có Research Notes/SRC phù hợp, Product Owner có thể chuyển những thông tin cần thiết sang AI Conversation để Ban tham mưu xem xét trong quá trình thảo luận.

### Bước 4 — Ban tham mưu thảo luận

Product Owner chủ trì AI Conversation, điều phối các chatbot phân tích và phản biện. Product Owner có thể yêu cầu làm rõ từng luận điểm, bổ sung góc nhìn hoặc tiếp tục trao đổi cho đến khi có kết quả đủ dùng để kiểm tra.

Khi kết thúc một vòng thảo luận, Product Owner lưu hoặc sao chép transcript cần thiết, giữ lại nội dung, nguồn/link được viện dẫn và thứ tự trao đổi phù hợp.

### Bước 5 — Đưa transcript sang NotebookLM để đối chiếu

Product Owner đưa transcript của Ban tham mưu vào NotebookLM đang chứa bộ SRC của nghiên cứu. Transcript phải được nhận diện là **nội dung cần kiểm định**, không phải nguồn chứng cứ để tự xác nhận các kết luận trong chính transcript.

Product Owner yêu cầu NotebookLM:
- Đối chiếu các kết luận/nhận định quan trọng với SRC đã có.
- Chỉ ra kết luận được nguồn hỗ trợ, hỗ trợ một phần, bị nguồn phản bác hoặc chưa tìm thấy bằng chứng.
- Trích dẫn đúng tài liệu SRC hỗ trợ từng nhận định; không viện dẫn transcript như bằng chứng.
- Phát hiện nguồn mâu thuẫn, nguồn quá cũ, phạm vi không khớp hoặc suy luận vượt quá nội dung nguồn.
- Liệt kê các điểm cần Ban tham mưu làm rõ tiếp.

### Bước 6 — Phản hồi có mục tiêu nếu chưa ổn

Nếu NotebookLM phát hiện vấn đề, Product Owner chuyển các finding liên quan trở lại AI Conversation và yêu cầu Ban tham mưu thảo luận bổ sung.

Ưu tiên chuyển đúng các điểm chưa ổn thay vì bắt Ban tham mưu lặp lại toàn bộ cuộc thảo luận. Khi vấn đề xuất phát từ thiếu SRC, Product Owner bổ sung nguồn phù hợp trước hoặc song song với việc yêu cầu Council làm rõ; không yêu cầu AI tự bịa bằng chứng.

Sau vòng trao đổi bổ sung, Product Owner có thể đưa phần cập nhật của transcript trở lại NotebookLM để đối chiếu tiếp. Lặp lại khi cần, do Product Owner quyết định.

### Bước 7 — Product Owner duyệt và chuyển Tầng 3

Khi kết quả đối chiếu không còn vấn đề trọng yếu chưa được xử lý, Product Owner xem xét báo cáo, các nguồn được trích dẫn, bất đồng và giới hạn còn lại.

Nếu Product Owner chấp thuận, kết quả nghiên cứu/brief đã được làm sạch và duyệt có thể chuyển sang Tầng 3 — Builder — khi dự án cần scaffold, prototype hoặc initial source.

NotebookLM cung cấp đánh giá dựa trên SRC; **NotebookLM không phải người phê duyệt cuối cùng**. Quyết định chuyển bước thuộc Product Owner.

## 5. Quy tắc đối chiếu bằng chứng

Khi kiểm tra transcript, cần phân biệt ít nhất các trạng thái sau:

| Trạng thái | Ý nghĩa |
|---|---|
| Được SRC hỗ trợ | Có một hoặc nhiều nguồn phù hợp trực tiếp hỗ trợ nhận định. |
| Được hỗ trợ một phần | Nguồn chỉ hỗ trợ một phần, phạm vi hẹp hơn hoặc có điều kiện. |
| Mâu thuẫn với SRC | Có nguồn đáng tin cậy đưa ra thông tin trái ngược hoặc làm suy yếu nhận định. |
| Chưa tìm thấy bằng chứng | Bộ SRC hiện có chưa đủ căn cứ; không đồng nghĩa nhận định chắc chắn sai. |
| Suy luận/quan điểm | Đây là phân tích, dự báo hoặc khuyến nghị; cần tách khỏi dữ kiện được nguồn xác nhận. |

Khi các SRC mâu thuẫn nhau, phải giữ lại sự khác biệt, nêu nguồn và thời điểm công bố; không tự chọn một nguồn chỉ vì nó ủng hộ kết luận mong muốn.

## 6. Nguyên tắc và giới hạn

- Product Owner là người vận hành và điều phối việc chuyển dữ liệu giữa công cụ.
- Không yêu cầu hai luồng phải hoàn thành theo thứ tự cứng; có thể chạy song song khi thuận tiện.
- AI Conversation và NotebookLM không tự chia sẻ context.
- Không coi số lượng AI đồng ý là bằng chứng đúng.
- Không ép đồng thuận nếu vấn đề còn bất định hoặc nguồn có mâu thuẫn.
- Không đưa transcript riêng tư, dữ liệu cá nhân, source code private hoặc tài liệu không được phép vào NotebookLM hay repository Public.
- Chỉ đưa brief/decision đã được Product Owner duyệt và làm sạch vào GitHub Public.
- Không phát sinh tích hợp, API, extension, script hoặc automation trong phạm vi đặc tả này.

## 7. Tài liệu liên quan

- [Hướng dẫn sử dụng luồng nghiên cứu](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).
- [Kiến trúc tổng thể năm tầng](../factory-architecture.md).
- [Đặc tả Tầng 2 — AI Conversation](tier-2-ai-conversation.md).
- [Mô hình vận hành AI Software Factory](../../operations/operating-model.md).
