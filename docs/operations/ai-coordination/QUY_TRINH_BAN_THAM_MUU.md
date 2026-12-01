# Quy trình Ban tham mưu AI — 2 prompt, SRC Discovery và AI Conversation

**Ngày soạn:** 2026-12-01  
**Trạng thái:** ĐỀ XUẤT — chờ Product Owner xem xét qua Pull Request  
**Phạm vi:** Quy trình nghiên cứu Tầng 1 và Ban tham mưu Tầng 2  
**Luồng:** Chatbot tạo 2 prompt → NotebookLM tìm SRC → AI Conversation nghiên cứu và tranh biện → DeepSeek tổng hợp → Product Owner phê duyệt  
**Membership:** Product Owner quyết định số lượng và danh sách participant theo từng phiên.

## 1. Mục tiêu và luồng tổng thể

Quy trình gồm ba không gian làm việc theo đúng thứ tự:

1. **Chatbot — Preparation:** PO cung cấp chủ đề và yêu cầu; chatbot tạo đúng Prompt 1 cho NotebookLM SRC Discovery và Prompt 2 cho AI Advisory Council.
2. **NotebookLM — SRC Discovery:** chạy Prompt 1 để tìm và đề xuất nguồn ứng viên, hoặc trả Search Brief nếu không có chức năng tìm nguồn.
3. **Product Owner — Source Check:** PO xem kết quả, kiểm tra và chọn các nguồn phù hợp.
4. **AI Conversation — Advisory Council:** PO dán kết quả SRC Discovery vào Prompt 2 và gửi cho các AI participant. Các AI kiểm tra nguồn gốc, phân tích và phản biện; ChatGPT phân tích sâu hơn; DeepSeek tổng hợp Summary cuối.

**Vai trò cốt lõi:**

- ChatGPT Web ở bước đầu chuẩn bị prompt.
- NotebookLM tìm và đề xuất SRC; kết quả SRC Discovery được chuyển vào AI Conversation.
- AI Conversation tổ chức tranh biện giữa các participant do Product Owner chọn.
- ChatGPT là **Lead Deep Analyst**: phân tích sâu hơn, kiểm tra giả định, phản biện các lập luận và đóng góp một góc nhìn chuyên sâu.
- DeepSeek là **Lead Synthesizer**: theo dõi toàn bộ phiên, đối chiếu ý kiến và viết báo cáo tổng hợp/Summary cuối.
- Product Owner giữ quyền quyết định và phê duyệt cuối cùng.

ChatGPT Web ở bước chuẩn bị không tự động trở thành participant trong AI Conversation. Muốn ChatGPT tham gia tranh biện, Product Owner phải chọn/bind ChatGPT vào phiên. Không để vai trò tổng hợp phụ thuộc vào việc ChatGPT còn phiên hay không; DeepSeek mới là đầu mối tổng hợp mặc định.

## 2. Vai trò và quyền hạn

| Thành phần | Vai trò | Trách nhiệm |
|---|---|---|
| Product Owner | Commander / Chair | Đặt yêu cầu, chọn SRC, chọn membership, kiểm soát dữ liệu chia sẻ, điều phối phiên và phê duyệt kết quả. |
| Chatbot — Preparation | Prompt Designer | Phân tích yêu cầu; tạo Prompt 1 cho NotebookLM SRC Discovery và Prompt 2 cho AI Advisory Council. |
| NotebookLM | SRC Discovery Assistant | Tìm và đề xuất nguồn SRC, cung cấp metadata/URL và Search Brief khi không có chức năng tìm nguồn. |
| AI Conversation | Shared Discussion Space | Cung cấp ngữ cảnh chung và điều phối participant/lượt phản biện theo khả năng thực tế đã được xác minh. |
| ChatGPT trong Hội đồng | Lead Deep Analyst | Tham gia độc lập, phân tích sâu hơn các AI khác, kiểm tra giả định, trường hợp biên, trade-off, phản biện và hệ quả bậc hai. |
| DeepSeek trong Hội đồng | Lead Synthesizer | Vẫn tham gia phân tích và phản biện; đồng thời theo dõi toàn bộ tranh luận, đối chiếu các quan điểm và viết Summary cuối. |
| Các AI participant khác | Independent Advisors | Phân tích, phản biện, bảo vệ hoặc điều chỉnh lập luận và nêu phương án riêng. |

Số lượng và danh sách participant là tham số theo từng phiên. Product Owner có thể mời hai, ba hoặc nhiều AI tùy mức độ phức tạp, thời gian và quota. Không hard-code Hội đồng chỉ có ba thành viên.

Với cấu hình hiện tại, ChatGPT đảm nhiệm phân tích sâu và DeepSeek tổng hợp; Gemini hoặc AI khác là participant phản biện độc lập. Nếu một vai trò chính không khả dụng, Product Owner quyết định có tiếp tục, hoãn hoặc chỉ định người thay thế. Không tự động chuyển vai trò tổng hợp về ChatGPT.

DeepSeek không được chỉ tóm tắt ý kiến theo số lượng hoặc ưu tiên quan điểm của chính mình. Summary phải phản ánh trung lập bằng chứng, lập luận mạnh/yếu và các bất đồng chưa giải quyết.

## 3. Giai đoạn A — Chatbot chuẩn bị đúng hai prompt

### Bước A1 — Product Owner nêu yêu cầu

Cung cấp câu hỏi nghiên cứu, chủ đề, mục tiêu, bối cảnh, phạm vi và ràng buộc.

### Bước A2 — Chatbot tạo hai đầu ra

Mọi provider (ChatGPT, Gemini, DeepSeek hoặc AI khác) chỉ tạo đúng hai prompt hoàn chỉnh, có thể copy/paste:

1. **Prompt 1 — NotebookLM SRC Discovery:** yêu cầu NotebookLM tìm và đề xuất SRC cho câu hỏi cụ thể; có phương án dùng Discover sources/Web research hoặc Search Brief nếu tính năng tìm nguồn không khả dụng.
2. **Prompt 2 — AI Advisory Council:** dùng cho AI Conversation, giữ cùng câu hỏi/bối cảnh/phạm vi/tiêu chí và kết thúc phần chỉ dẫn bằng đúng câu **“Và đây là nghiên cứu của NotebookLM:”**. PO có thể chia Prompt 2 thành nhiều tin nhắn; gửi SRC Discovery nguyên văn trong các tin nhắn riêng sau đó.

Không tạo riêng Research Command, Council Handoff, prompt trung gian, checklist hay các khối phụ. Không yêu cầu NotebookLM thực hiện thêm một lượt nghiên cứu sau khi tìm nguồn.

Prompt 1 cần giữ cấu trúc năm mục theo mẫu PO cung cấp: **(1) Bối cảnh hiện tại; (2) Vấn đề cần nghiên cứu; (3) Yêu cầu tìm nguồn SRC; (4) Tiêu chí lựa chọn nguồn; (5) Kết quả SRC Discovery cần trả về.** Nội dung phải bám sát chủ đề và deliverables PO yêu cầu, không tự ý lược bỏ.

Prompt 2 phải yêu cầu AI Conversation kiểm tra nguồn trực tiếp, phân tích độc lập, phản biện chéo và tổng hợp; không coi phần mô tả của NotebookLM thay thế việc xác minh tài liệu gốc. Dòng cuối của phần chỉ dẫn Prompt 2 bắt buộc là **“Và đây là nghiên cứu của NotebookLM:”**; không dùng placeholder hoặc đặt thêm chỉ dẫn sau câu này.

## 4. Giai đoạn B — NotebookLM tìm SRC

### Bước B1 — Chạy Prompt 1

PO dán Prompt 1 vào NotebookLM. Yêu cầu NotebookLM chủ động tìm khoảng 8–12 nguồn ứng viên, ưu tiên:
- Tài liệu chính thức/sơ cấp của tổ chức hoặc dự án sở hữu công nghệ.
- Documentation, specification, tiêu chuẩn và nghiên cứu gốc.
- Nguồn có ngày xuất bản/cập nhật và phiên bản rõ ràng.
- Cả bằng chứng ủng hộ lẫn phản biện các giả thuyết đang nghiên cứu.

Với mỗi nguồn cần có tên tài liệu, tác giả/tổ chức, ngày, URL trực tiếp, loại primary/secondary, nội dung liên quan và lý do đề xuất. Nếu có Discover sources/Web research thì dùng; nếu không, xuất Search Brief gồm truy vấn cụ thể và domain/tổ chức ưu tiên để PO tự tìm. Không bịa nguồn, URL hoặc metadata.

### Bước B2 — PO kiểm tra kết quả SRC

PO xem xét độ tin cậy, tính sơ cấp, độ mới, mức liên quan và khả năng truy cập. Có thể loại nguồn trùng lặp, lỗi thời, không rõ xuất xứ hoặc không liên quan.

Kết quả NotebookLM ở bước này là **SRC Discovery Results** (danh sách nguồn ứng viên và thông tin tìm được), không phải báo cáo nghiên cứu đã xác minh. Không có bước chạy Research Command, grounded research lần hai hoặc tạo Council Handoff trong NotebookLM.

## Quy ước độ dài NotebookLM

- Mỗi nội dung thực sự gửi vào ô chat NotebookLM tối đa **3.200 ký tự**, tính cả dấu cách, dấu câu, tab, ký tự đặc biệt và xuống dòng.
- Cơ sở: PO đã thử nghiệm nội dung khoảng 3.919 ký tự được NotebookLM chấp nhận; 3.200 thấp hơn khoảng 18,35%, tạo khoảng an toàn 15–20%. Đây là ngưỡng vận hành nội bộ, không phải giới hạn chính thức của Google.
- Chỉ áp dụng cho nội dung gửi NotebookLM; không áp dụng cho ChatGPT, Gemini, DeepSeek hoặc AI Conversation.
- Nếu cần chia Prompt 1 thành nhiều lượt, chỉ chia phần yêu cầu tìm nguồn; không biến thành luồng NotebookLM Research hoặc tạo prompt bổ sung.

## 5. Giai đoạn C — Đưa SRC vào AI Conversation

### Bước C1 — Gửi Prompt 2 và tiếp nhận theo nhiều phần

PO gửi Prompt 2 vào AI Conversation. Nếu Prompt 2 dài, chia thành các tin nhắn đánh số `PROMPT 2 — PHẦN x/N`, giữ nguyên thứ tự và nội dung. Prompt 2 vẫn là một tài liệu logic; việc chia tin nhắn không tạo thêm prompt.

Phần chỉ dẫn Prompt 2 phải kết thúc bằng đúng câu **“Và đây là nghiên cứu của NotebookLM:”**. Đây là dòng cuối của Prompt 2. Không đặt thêm chỉ dẫn nào sau câu kết này.

Sau khi gửi đủ Prompt 2, PO gửi toàn bộ kết quả SRC Discovery nguyên văn thành các tin nhắn riêng có nhãn `SRC DISCOVERY — PHẦN x/N`. Không bắt buộc dán kết quả SRC trong cùng tin nhắn với Prompt 2. Không rút gọn, tóm tắt, viết lại hoặc bỏ metadata, URL, bảng và nội dung nguồn.

**Quy tắc nhận:** AI chỉ xác nhận đã nhận đúng từng phần; không phân tích, tranh biện hay đưa kết luận trong lúc đang nhận dữ liệu. Nếu thiếu, trùng, sai thứ tự hoặc nội dung bị cắt, AI phải chỉ rõ phần lỗi và yêu cầu PO gửi lại. PO chỉ phát tín hiệu **“ĐÃ GỬI ĐỦ — BẮT ĐẦU NGHIÊN CỨU”** sau khi tất cả phần đã được gửi và xác nhận. Tín hiệu này là điều khiển phiên, không phải prompt thứ ba.

**Chia phần:** ưu tiên ranh giới mục/tiểu mục; mục tiêu khởi đầu 5.000–8.000 ký tự mỗi tin nhắn là heuristic thận trọng, không phải giới hạn kỹ thuật đã xác minh. Giảm kích thước khi có lỗi. Không áp dụng ngưỡng 3.200 ký tự NotebookLM cho AI Conversation.

Nếu Extension báo partial input, mismatch hoặc timeout, dừng phần tiếp theo; kiểm tra lịch sử chat, gửi lại đúng phần lỗi và tránh gửi trùng. Không retry mù.

### Bước C2 — Chọn membership

PO quyết định số lượng và danh sách participant theo từng phiên:
- ChatGPT: Lead Deep Analyst, nếu được chọn làm participant.
- DeepSeek: Lead Synthesizer và vẫn tham gia phân tích/phản biện.
- Gemini và AI khác: participant độc lập theo quyết định của PO.

Không cố định số lượng. Nếu ChatGPT chỉ dùng để tạo prompt và không được chọn/bind vào AI Conversation, không giả định ChatGPT đang tham gia phân tích sâu.

### Bước C3 — Xác nhận đủ dữ liệu và bắt đầu

PO lặp lại thứ tự tiếp nhận trên cho từng AI participant nếu chưa có broadcast/parallel orchestration được xác minh. Chỉ sau khi đã gửi đủ Prompt 2 và SRC Discovery Results, PO mới gửi tín hiệu chính xác **“ĐÃ GỬI ĐỦ — BẮT ĐẦU NGHIÊN CỨU”**.

Participant chỉ bắt đầu vòng Independent First Position sau tín hiệu này. Nếu một AI không xác nhận đã nhận đủ, không giả định tab đó đã có toàn bộ context.

Các AI phải kiểm tra URL/tài liệu gốc nếu có khả năng truy cập. Nếu không truy cập được, phải nêu rõ; không được giả vờ đã đọc hay dùng mô tả của NotebookLM như bằng chứng đã xác minh.

## 6. Giai đoạn D — Tranh biện nhiều AI

Phiên tranh biện gồm các lượt có giới hạn. Tất cả participant đều được đọc, trả lời và phản biện lập luận của nhau; không dừng ở ba báo cáo độc lập rồi ghép lại.

### Vòng 1 — Independent First Position

Tất cả participant nhận cùng Council Brief và đưa ra đánh giá ban đầu độc lập. Không xem câu trả lời của nhau trước khi hoàn tất lượt đầu.

Mỗi người nêu: nhận định, căn cứ, giả định, điểm chưa chắc chắn, rủi ro và khuyến nghị.

### Vòng 2 — Cross-Review / Challenge

Sau khi các quan điểm đầu tiên đã xuất hiện trong AI Conversation, tất cả participant đọc các lập luận liên quan và:

- Chỉ ra luận điểm mạnh/yếu của participant khác.
- Đặt câu hỏi, phản ví dụ và kiểm tra giả định.
- Bổ sung góc nhìn hoặc phương án bị bỏ sót.
- Trích dẫn căn cứ hoặc nói rõ khi chỉ đang suy luận.

Không công kích người/AI; tập trung vào lập luận và bằng chứng.

### Vòng 3 — Rebuttal / Revision

Mỗi participant trả lời những phản biện nhắm tới mình, có thể bảo vệ quan điểm hoặc điều chỉnh/rút lại kết luận. Bắt buộc nêu rõ điều gì đã thay đổi và vì sao.

### Phần phân tích chuyên sâu của ChatGPT

ChatGPT được ưu tiên độ sâu phân tích cao hơn hai participant còn lại. Yêu cầu ChatGPT dành một lượt phân tích chuyên sâu, tập trung vào:

- Kiểm tra giả định nền và tính nhất quán logic.
- Tìm phản ví dụ, trường hợp biên và kịch bản thất bại.
- Phân tích trade-off, hệ quả bậc hai, phụ thuộc và rủi ro dài hạn.
- Đối chiếu các phương án thay thế và điều kiện khiến khuyến nghị thay đổi.
- Đọc phản biện từ các AI khác, trả lời trực tiếp các điểm mạnh nhất và điều chỉnh nếu có căn cứ.

Các AI khác vẫn phải tranh biện nghiêm túc; không hạ thấp chất lượng phản biện của họ. “ChatGPT phân tích sâu hơn” là yêu cầu về mức độ chi tiết và một lượt xem xét bổ sung, không phải bảo đảm kỹ thuật rằng hệ thống có thể cấp thêm token/compute hoặc thay đổi nội bộ model.

### Vòng bổ sung (tùy chọn)

Product Owner có thể yêu cầu một vòng bổ sung nếu còn bất đồng trọng yếu hoặc thiếu bằng chứng. Mặc định không tranh luận vô hạn; mỗi vòng phải có câu hỏi/finding cụ thể và giới hạn thời gian/lượt.

## 7. Giai đoạn E — DeepSeek tổng hợp và viết Summary cuối

Sau khi các participant hoàn tất các lượt tranh biện, DeepSeek nhận toàn bộ Council Brief và lịch sử thảo luận được phép chia sẻ. DeepSeek phải tổng hợp, không chỉ tóm tắt tuần tự:

1. Câu hỏi ban đầu và kết quả SRC Discovery từ NotebookLM.
2. Quan điểm ban đầu của từng participant.
3. Điểm đồng thuận và căn cứ hỗ trợ.
4. Điểm bất đồng, ai giữ quan điểm nào và luận cứ mạnh nhất của mỗi bên.
5. Những phản biện đã được trả lời, những kết luận đã điều chỉnh/rút lại.
6. Đánh giá bằng chứng: claim được SRC hỗ trợ, mâu thuẫn hoặc chưa kiểm chứng.
7. So sánh phương án, trade-off, rủi ro và chi phí.
8. Khuyến nghị tổng hợp, điều kiện áp dụng và mức độ chắc chắn.
9. Những câu hỏi/rủi ro chưa giải quyết.
10. Những nội dung Product Owner cần quyết định.

DeepSeek cần đánh giá nội dung, không đánh giá bằng số lượng AI đồng ý. Phải giữ lại bất đồng có căn cứ và không ưu tiên ý kiến của chính DeepSeek. ChatGPT cần được phản ánh đúng vai trò phân tích sâu, nhưng không mặc định kết luận của ChatGPT là kết luận cuối.

### Hợp đồng Summary

Summary cuối cần có các phần:

- **Executive Summary**
- **NotebookLM SRC Discovery Results**
- **Participant Positions**
- **Consensus**
- **Disagreements and Strongest Arguments**
- **Evidence Assessment**
- **Options and Trade-offs**
- **DeepSeek Synthesis / Recommendation**
- **Confidence and Open Questions**
- **Product Owner Decision Required**

DeepSeek có thể đề xuất khuyến nghị tổng hợp nhưng trạng thái vẫn là PROPOSED cho tới khi Product Owner phê duyệt.

## 8. Khả năng tiếp tục khi participant không khả dụng

ChatGPT không phải điểm nghẽn bắt buộc để phiên có thể kết thúc. Nếu ChatGPT hết phiên, bị giới hạn hoặc không khả dụng:

- Các participant còn lại có thể tiếp tục tranh biện trong phạm vi context hiện có.
- DeepSeek vẫn có thể tổng hợp các báo cáo và tranh luận đã nhận.
- Summary phải đánh dấu rõ ChatGPT không có mặt hoặc chưa hoàn tất lượt phân tích sâu; không giả vờ đã có đóng góp.
- Product Owner quyết định kết thúc với dữ liệu hiện có, mở phiên ChatGPT mới để bổ sung, hoặc hoãn.
- Không tự động lặp request, đổi account hoặc tìm cách né quota.

Nếu DeepSeek không khả dụng ở giai đoạn cuối, Product Owner quyết định người tổng hợp thay thế. Không tự động giao lại vai trò mặc định cho ChatGPT; phải ghi nhận rõ người thay thế và lý do.

## 9. Quy tắc bằng chứng, trạng thái và phê duyệt

Phân biệt dữ kiện được SRC hỗ trợ, hỗ trợ một phần, mâu thuẫn SRC, chưa tìm thấy bằng chứng và suy luận/quan điểm. Không coi sự đồng thuận của nhiều AI là chứng cứ.

| Trạng thái | Ý nghĩa |
|---|---|
| **PROPOSED** | DeepSeek đã tổng hợp/khuyến nghị; Product Owner chưa phê duyệt. |
| **PARTIAL_REVIEW** | Có participant chưa phản hồi hoặc thiếu lượt quan trọng. |
| **SRC_CHECKED** | Claim được chỉ định đã đối chiếu SRC; chưa đồng nghĩa đã được phê duyệt. |
| **APPROVED** | Product Owner đã chấp thuận rõ ràng. |
| **REJECTED** | Product Owner không chấp thuận. |
| **DEFERRED** | Chưa quyết định; cần thêm dữ liệu hoặc nghiên cứu. |

Chỉ nội dung được Product Owner chấp thuận mới trở thành quyết định triển khai chính thức và được công bố lên GitHub Public sau khi làm sạch.

## 10. Giới hạn hiện tại và bảo mật

- Quy trình hiện tại là manual-first; Product Owner tự chuyển prompt và kết quả giữa ChatGPT Web, NotebookLM và AI Conversation.
- Không giả định các tab tự chia sẻ context, broadcast, gọi chéo hoặc tự tổng hợp nếu chưa có tích hợp được kiểm chứng.
- Số lượng participant do Product Owner quyết định theo từng phiên.
- Chỉ gửi dữ liệu được Product Owner cho phép tới từng provider.
- Không gửi password, cookie, session token, secrets, dữ liệu cá nhân hoặc dữ liệu người dùng thật.
- Không commit raw transcript hoặc dữ liệu riêng tư vào repository Public.
- Không tạo API key, bật billing, cài extension hoặc cấp quyền browser chỉ vì quy trình này được mô tả.

Mọi tích hợp tương lai phải được Discover/Evaluate/PoC riêng và tuân thủ điều khoản provider, least privilege, privacy, quota và approval gates.

## 11. Tài liệu liên quan

- [Đặc tả luồng nghiên cứu và tham mưu Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md)
- [Kiến trúc Tầng 2 — AI Conversation](../../architecture/tiers/tier-2-ai-conversation.md)
- [Hướng dẫn sử dụng luồng nghiên cứu](HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md)
- [AI Workflow](AI_WORKFLOW.md)
- [AI Context](../../../AI_CONTEXT.md)
