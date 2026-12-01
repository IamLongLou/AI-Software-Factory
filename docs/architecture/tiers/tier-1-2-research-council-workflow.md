# Đặc tả luồng nghiên cứu và tham mưu thủ công (Tầng 1–2)

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Quy trình thủ công theo định hướng Product Owner; thay đổi lần này được đề xuất để xem xét qua Pull Request, chưa phải quyết định đã duyệt về tự động hóa.  
**Phạm vi:** Từ câu hỏi nghiên cứu và SRC ở Tầng 1, qua NotebookLM, đến phản biện ba AI và tổng hợp ở Tầng 2.

## 1. Mục tiêu và thứ tự chuẩn

Với một vấn đề cần nghiên cứu, quy trình chuẩn là:

1. Product Owner nêu câu hỏi, mục tiêu và bối cảnh.
2. Product Owner chọn/thêm SRC phù hợp vào NotebookLM.
3. NotebookLM trả lời trước dựa trên SRC, chỉ ra bằng chứng, giới hạn, điểm chưa chắc chắn và câu hỏi cần làm rõ.
4. Product Owner ưu tiên sao chép phần Council Handoff ngắn do NotebookLM đặt ở đầu câu trả lời; sau đó ghép với câu hỏi ban đầu và mục tiêu của mình thành Council Brief.
5. ChatGPT, Gemini và DeepSeek nhận cùng brief và phản biện độc lập, song song.
6. Sau khi có đủ ba báo cáo, ChatGPT đối chiếu ba quan điểm, xử lý bất đồng và viết kết luận cùng summary.
7. Product Owner xem xét và phê duyệt, yêu cầu làm rõ hoặc hoãn quyết định.

NotebookLM là bước nghiên cứu và tạo đầu vào có căn cứ. AI Advisory Council là bước thẩm định/phản biện. ChatGPT là đầu mối tổng hợp. Product Owner giữ quyền quyết định cuối cùng.

Đây là quy trình thủ công/bán thủ công để giảm thao tác sao chép và tránh yêu cầu các AI tự nghiên cứu lại từ đầu. Không phải thiết kế tự động hóa giữa NotebookLM và AI Conversation.

## 2. Mô hình khu vực làm việc

### Khu vực 1 — Nghiên cứu SRC

- Chatbot chuẩn bị (nếu cần) giúp Product Owner chuyển câu hỏi thành NotebookLM Research Prompt.
- NotebookLM quản lý bộ SRC, trả lời câu hỏi và tạo Council Handoff.
- Product Owner tự chọn/thêm nguồn và kiểm tra mức phù hợp của nguồn.

### Khu vực 2 — AI Advisory Council

- Product Owner mở và đăng nhập các tab AI Web được chọn.
- Cấu hình vận hành hiện tại của quy trình này gồm ChatGPT, Gemini và DeepSeek.
- Ba AI nhận cùng một Council Brief, phản biện độc lập, song song.
- ChatGPT tiếp nhận hai báo cáo Gemini và DeepSeek sau khi đã hoàn tất đánh giá độc lập của chính mình để tổng hợp và đưa ra kết luận.

Provider pool tổng thể và kiến trúc AI Conversation vẫn được mô tả trong [Đặc tả Tầng 2 — AI Conversation](tier-2-ai-conversation.md). Việc chọn ba participant ở trên là cấu hình của quy trình hiện tại, không loại bỏ provider khác khỏi kiến trúc.

### Ranh giới thao tác

NotebookLM và AI Conversation không tự chia sẻ context. Product Owner tự chuyển Council Handoff, Council Brief và các báo cáo bằng thao tác sao chép/dán hoặc tải tài liệu phù hợp.

Không giả định có API, extension, connector, bot, broadcast tự động hoặc browser automation đã hoạt động. Không chuyển toàn bộ transcript riêng tư giữa các công cụ theo mặc định.

## 3. Các đầu ra của quy trình

### 3.1. NotebookLM Research Prompt

Nếu cần chatbot chuẩn bị, chatbot tạo prompt dành cho NotebookLM, gồm:

1. Câu hỏi nghiên cứu và mục tiêu.
2. Phạm vi, đối tượng và mốc thời gian.
3. Các khía cạnh cần kiểm tra.
4. Yêu cầu dựa trên SRC có trong Notebook.
5. Tiêu chí trích dẫn, nhận diện nguồn cũ/mâu thuẫn và thiếu bằng chứng.
6. Yêu cầu nêu câu hỏi tiếp theo cần Council phản biện.

Chatbot chỉ soạn prompt; không được tuyên bố đã xác minh nguồn nếu chưa thực sự kiểm tra.

### 3.2. NotebookLM Research Answer và Council Handoff

NotebookLM cần trả lời câu hỏi dựa trên SRC và đặt phần **COUNCIL HANDOFF — COPY THIS SECTION FIRST** ở đầu câu trả lời.

Council Handoff cần ngắn, tự đủ ngữ cảnh, gồm:

1. Câu hỏi nghiên cứu.
2. Câu trả lời/kết luận sơ bộ của NotebookLM.
3. Các phát hiện quan trọng kèm tên nguồn/trích dẫn ngắn.
4. Điểm chưa chắc chắn, mâu thuẫn hoặc chưa có bằng chứng.
5. Các câu hỏi NotebookLM đề xuất Council phản biện.
6. Giới hạn và điều không được suy diễn vượt quá SRC.

Mục tiêu khoảng 400–700 từ nếu chủ đề cho phép; câu hỏi đơn giản cần ngắn hơn. Handoff phải xuất hiện trước phần phân tích dài để Product Owner ưu tiên sao chép. Phần phân tích chi tiết vẫn có thể nằm phía sau để tra cứu khi cần.

### 3.3. AI Advisory Council Brief

Council Brief được tạo **sau khi NotebookLM trả lời**, bằng cách kết hợp:

- Câu hỏi, mục tiêu và góc nhìn ban đầu của Product Owner.
- Council Handoff vừa sao chép từ NotebookLM.
- Các câu hỏi NotebookLM đề xuất.
- Bối cảnh/ràng buộc bổ sung cần thiết.

Brief phải nói rõ câu trả lời NotebookLM là kết quả nghiên cứu sơ bộ cần phản biện, không phải kết luận bắt buộc phải bảo vệ. Cùng một brief được gửi tới ba AI.

### 3.4. Ba báo cáo độc lập và ChatGPT Summary

Mỗi AI trả lời độc lập theo cùng hợp đồng đầu ra: đánh giá câu hỏi, đánh giá câu trả lời/bằng chứng NotebookLM, trả lời các câu hỏi Council, điểm đồng ý/phản đối, góc nhìn khác, nguồn, giả định, rủi ro, khuyến nghị và mức độ chắc chắn.

ChatGPT Summary sau đó đối chiếu ba báo cáo, nêu điểm đồng thuận/bất đồng, chất lượng bằng chứng, phương án, khuyến nghị cuối và các mục cần Product Owner quyết định.

## 4. Trình tự vận hành

### Bước 1 — Product Owner nêu câu hỏi

Product Owner xác định vấn đề, mục tiêu, bối cảnh, phạm vi, mốc thời gian, ràng buộc và quyết định có thể phát sinh. Chọn dữ liệu nào được phép gửi tới NotebookLM và các provider.

### Bước 2 — Chuẩn bị SRC

Product Owner chọn/thêm SRC phù hợp trong NotebookLM. Nếu dùng chức năng khám phá nguồn, cần kiểm tra nguồn thực sự được thêm và có liên quan. Không giả định NotebookLM tự có mọi nguồn cần thiết.

### Bước 3 — NotebookLM nghiên cứu và trả lời trước

NotebookLM trả lời câu hỏi dựa trên SRC, trích dẫn nguồn, phân biệt dữ kiện với suy luận, nêu mâu thuẫn/thiếu bằng chứng và đề xuất câu hỏi cho Council.

### Bước 4 — Sao chép Handoff trước

Product Owner sao chép Council Handoff ở đầu câu trả lời NotebookLM trước. Không cần sao chép toàn bộ phân tích dài nếu handoff đã đủ căn cứ để mở phiên phản biện.

### Bước 5 — Tạo Council Brief

Product Owner ghép câu hỏi ban đầu, mục tiêu, Council Handoff và câu hỏi NotebookLM thành một brief duy nhất. Kiểm tra nội dung nhất quán và loại bỏ dữ liệu chưa được phép chia sẻ.

### Bước 6 — Ba AI phản biện độc lập song song

Gửi cùng brief tới ChatGPT, Gemini và DeepSeek trong cùng một đợt. ChatGPT phải hoàn tất quan điểm độc lập trước khi nhận báo cáo của Gemini và DeepSeek. Không chia sẻ chéo báo cáo trong vòng độc lập.

Nếu thiếu một participant, ghi nhận kết quả là một phần; không gọi là phiên phản biện đầy đủ của ba AI. Tuân thủ quota và giới hạn provider.

### Bước 7 — ChatGPT đối chiếu, kết luận và summary

Sau khi đủ ba báo cáo, Product Owner đưa báo cáo Gemini và DeepSeek vào cuộc hội thoại ChatGPT đã có quan điểm độc lập. ChatGPT đối chiếu cả ba, không dùng đa số phiếu để xác định đúng/sai, không mặc định ý kiến của mình thắng và không xóa bất đồng có căn cứ.

### Bước 8 — Làm rõ hoặc kiểm chứng bổ sung (tùy chọn)

Nếu còn bất đồng trọng yếu, có thể gửi câu hỏi có mục tiêu tới participant liên quan hoặc gửi cùng câu hỏi tới cả ba song song. Nếu có claim cần kiểm tra lại bằng SRC, Product Owner chỉ đưa claim đó trở lại NotebookLM; không cần đưa toàn bộ transcript ba AI.

Mặc định tối đa một vòng bổ sung. Không lặp lại toàn bộ phiên khi chỉ cần giải quyết một vài điểm.

### Bước 9 — Product Owner phê duyệt

Product Owner xem xét căn cứ, bất đồng, giới hạn, rủi ro và khuyến nghị. Chỉ kết quả được Product Owner chấp thuận rõ ràng mới được chuyển thành quyết định chính thức hoặc bàn giao sang Tầng 3 khi phù hợp.

## 5. Quy tắc bằng chứng

Khi phân tích câu trả lời NotebookLM và báo cáo AI, phân biệt:

| Trạng thái | Ý nghĩa |
|---|---|
| Được SRC hỗ trợ | Có nguồn phù hợp trực tiếp hỗ trợ nhận định. |
| Được hỗ trợ một phần | Nguồn chỉ hỗ trợ một phần hoặc có điều kiện. |
| Mâu thuẫn với SRC | Có nguồn đáng tin cậy đưa ra thông tin trái ngược/làm suy yếu nhận định. |
| Chưa tìm thấy bằng chứng | Bộ SRC chưa đủ căn cứ; không đồng nghĩa nhận định chắc chắn sai. |
| Suy luận/quan điểm | Phân tích, dự báo hoặc khuyến nghị; không phải dữ kiện được nguồn xác nhận. |

Không coi việc nhiều AI cùng đồng ý là bằng chứng. Khi các nguồn mâu thuẫn, giữ lại khác biệt, tên nguồn và thời điểm công bố.

## 6. Giới hạn và an toàn

- Product Owner là người chuyển nội dung giữa NotebookLM và AI Conversation.
- Không giả định các công cụ tự đồng bộ, tự gọi nhau hoặc chia sẻ context.
- Không đưa transcript riêng tư, dữ liệu cá nhân, secret hoặc source code private vào dịch vụ/repository không được phép.
- Transcript AI là nội dung cần kiểm định, không phải nguồn chứng cứ để tự xác nhận kết luận.
- Không ép đồng thuận khi bằng chứng bất định hoặc nguồn mâu thuẫn.
- Không tạo API key, bật billing, cài extension hoặc cấp quyền browser chỉ vì quy trình này được mô tả.
- Chỉ công bố brief/decision đã được Product Owner duyệt và làm sạch lên GitHub Public.

## 7. Tài liệu liên quan

- [Quy trình vận hành Ban tham mưu AI](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md).
- [Hướng dẫn sử dụng luồng nghiên cứu](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).
- [Đặc tả Tầng 2 — AI Conversation](tier-2-ai-conversation.md).
- [Kiến trúc tổng thể năm tầng](../factory-architecture.md).
- [AI Workflow](../../operations/ai-coordination/AI_WORKFLOW.md).
