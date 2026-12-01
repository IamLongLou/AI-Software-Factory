# Quy trình vận hành Ban tham mưu AI — ChatGPT chuẩn bị, NotebookLM nghiên cứu, Hội đồng tranh biện

**Ngày soạn:** 2026-12-01  
**Trạng thái:** ĐỀ XUẤT — chờ Product Owner xem xét qua Pull Request  
**Phạm vi:** Quy trình nghiên cứu Tầng 1 và Ban tham mưu Tầng 2  
**Luồng:** ChatGPT Web chuẩn bị → NotebookLM trả lời → AI Conversation tranh biện → DeepSeek tổng hợp → Product Owner phê duyệt  
**Membership:** Product Owner quyết định số lượng và danh sách participant theo từng phiên.

## 1. Mục tiêu và luồng tổng thể

Quy trình gồm ba không gian làm việc theo đúng thứ tự:

1. **ChatGPT Web — Preparation:** Product Owner đưa yêu cầu ban đầu. ChatGPT tạo hai đầu ra: NotebookLM SRC Discovery & Research Prompt (có nhánh xử lý Notebook chưa có nguồn) và AI Advisory Council Prompt.
2. **NotebookLM — SRC Discovery:** nếu Notebook chưa có SRC, PO dùng Discover sources/Web research nếu có; nếu không, dùng Search Brief/truy vấn do ChatGPT chuẩn bị để tìm nguồn. NotebookLM đưa ra ứng viên và thông tin nguồn, không được trình bày ứng viên chưa được thêm như SRC đã đọc.
3. **Product Owner — Source Gate:** PO kiểm tra và chọn nguồn, sau đó chủ động thêm nguồn được chấp thuận vào NotebookLM. Đây là bước bắt buộc trước nghiên cứu grounded.
4. **NotebookLM — SRC Research:** sau khi nguồn đã được thêm, PO chạy Research Command ngắn. NotebookLM phân tích đúng các SRC hiện có, dẫn chứng, nêu giới hạn và câu hỏi cần Hội đồng phản biện.
5. **AI Conversation — Advisory Council:** PO ghép Council Handoff ngắn với prompt Hội đồng, rồi đưa vào AI Conversation. PO chọn số lượng và danh sách AI tham gia. Các AI phản biện qua lại; ChatGPT phân tích sâu hơn; DeepSeek tổng hợp Summary cuối.

**Vai trò cốt lõi:**

- ChatGPT Web ở bước đầu chuẩn bị prompt.
- NotebookLM nghiên cứu trên SRC và cung cấp câu trả lời làm đầu vào.
- AI Conversation tổ chức tranh biện giữa các participant do Product Owner chọn.
- ChatGPT là **Lead Deep Analyst**: phân tích sâu hơn, kiểm tra giả định, phản biện các lập luận và đóng góp một góc nhìn chuyên sâu.
- DeepSeek là **Lead Synthesizer**: theo dõi toàn bộ phiên, đối chiếu ý kiến và viết báo cáo tổng hợp/Summary cuối.
- Product Owner giữ quyền quyết định và phê duyệt cuối cùng.

ChatGPT Web ở bước chuẩn bị không tự động trở thành participant trong AI Conversation. Muốn ChatGPT tham gia tranh biện, Product Owner phải chọn/bind ChatGPT vào phiên. Không để vai trò tổng hợp phụ thuộc vào việc ChatGPT còn phiên hay không; DeepSeek mới là đầu mối tổng hợp mặc định.

## 2. Vai trò và quyền hạn

| Thành phần | Vai trò | Trách nhiệm |
|---|---|---|
| Product Owner | Commander / Chair | Đặt yêu cầu, chọn SRC, chọn membership, kiểm soát dữ liệu chia sẻ, điều phối phiên và phê duyệt kết quả. |
| ChatGPT Web — Preparation | Prompt Designer | Phân tích yêu cầu; tạo NotebookLM Research Prompt và Council Prompt có chỗ chèn kết quả NotebookLM. |
| NotebookLM | SRC Research Assistant | Trả lời dựa trên SRC, dẫn chứng nguồn, chỉ ra giới hạn/mâu thuẫn/thiếu bằng chứng và gợi ý câu hỏi cho Hội đồng. |
| AI Conversation | Shared Discussion Space | Cung cấp ngữ cảnh chung và điều phối participant/lượt phản biện theo khả năng thực tế đã được xác minh. |
| ChatGPT trong Hội đồng | Lead Deep Analyst | Tham gia độc lập, phân tích sâu hơn các AI khác, kiểm tra giả định, trường hợp biên, trade-off, phản biện và hệ quả bậc hai. |
| DeepSeek trong Hội đồng | Lead Synthesizer | Vẫn tham gia phân tích và phản biện; đồng thời theo dõi toàn bộ tranh luận, đối chiếu các quan điểm và viết Summary cuối. |
| Các AI participant khác | Independent Advisors | Phân tích, phản biện, bảo vệ hoặc điều chỉnh lập luận và nêu phương án riêng. |

Số lượng và danh sách participant là tham số theo từng phiên. Product Owner có thể mời hai, ba hoặc nhiều AI tùy mức độ phức tạp, thời gian và quota. Không hard-code Hội đồng chỉ có ba thành viên.

Với cấu hình hiện tại, ChatGPT đảm nhiệm phân tích sâu và DeepSeek tổng hợp; Gemini hoặc AI khác là participant phản biện độc lập. Nếu một vai trò chính không khả dụng, Product Owner quyết định có tiếp tục, hoãn hoặc chỉ định người thay thế. Không tự động chuyển vai trò tổng hợp về ChatGPT.

DeepSeek không được chỉ tóm tắt ý kiến theo số lượng hoặc ưu tiên quan điểm của chính mình. Summary phải phản ánh trung lập bằng chứng, lập luận mạnh/yếu và các bất đồng chưa giải quyết.

## 3. Giai đoạn A — Chuẩn bị đúng hai prompt

### Bước A1 — Product Owner nêu yêu cầu

Cung cấp câu hỏi nghiên cứu, bối cảnh, mục tiêu, phạm vi, mốc thời gian, ràng buộc và các giả thuyết cần kiểm tra.

### Bước A2 — AI chuẩn bị hai đầu ra

Mọi provider (ChatGPT, Gemini, DeepSeek hoặc AI khác) chỉ được xuất đúng hai prompt:

1. **NotebookLM Research Prompt:** một prompt duy nhất, giữ cấu trúc 5 mục chuẩn và gộp cả SRC Discovery lẫn Research theo hai giai đoạn.
2. **AI Advisory Council Prompt:** dùng chung câu hỏi/phạm vi/tiêu chí, có placeholder Council Handoff và quy tắc tranh biện.

Không xuất riêng SRC Discovery Command hoặc Research Command. Không tạo thêm khối A/B/C/D hay prompt phụ. Hai prompt phải hoàn chỉnh, có thể sao chép trực tiếp; không giả vờ đã đọc SRC hoặc biết trước kết quả NotebookLM.

NotebookLM Research Prompt phải có đủ năm mục: **(1) Bối cảnh hiện tại; (2) Vấn đề cần nghiên cứu; (3) Yêu cầu nghiên cứu; (4) Tiêu chí lựa chọn; (5) Kết quả cần trả về.** Nội dung bám theo yêu cầu cụ thể của PO, không tự ý lược bỏ deliverables.

## 4. Giai đoạn B — NotebookLM Discovery và Research trong cùng một prompt

### Bước B1 — Gửi NotebookLM Research Prompt

PO dán Prompt 1 vào NotebookLM. Prompt phải yêu cầu NotebookLM làm theo thứ tự:

- **SRC Discovery:** tìm/đề xuất khoảng 8–12 nguồn ứng viên; ưu tiên tài liệu chính thức/sơ cấp, documentation, specification, tiêu chuẩn và nghiên cứu gốc. Với mỗi nguồn ghi tên, tổ chức/tác giả, ngày, URL trực tiếp, loại nguồn, nội dung liên quan và lý do đề xuất. Nếu có Discover sources/Web research thì dùng; nếu không, xuất Search Brief gồm truy vấn và domain/tổ chức ưu tiên. Không bịa nguồn hoặc URL.
- **Dừng tại Source Gate:** chỉ trả danh sách ứng viên/Search Brief và chờ PO. Không xem nguồn ứng viên là SRC đã được NotebookLM đọc; không tạo kết luận grounded ở giai đoạn này.
- **Research:** sau khi PO kiểm tra và thêm nguồn, tiếp tục ngay trong cùng cuộc trò chuyện, dựa trên các SRC thực tế có trong Notebook. Trả lời theo đủ năm mục và hoàn thành các deliverables của Prompt 1; trích dẫn nguồn, phân biệt FACT/INFERENCE/ASSUMPTION/RECOMMENDATION, nêu mâu thuẫn, giới hạn và khoảng trống bằng chứng.

### Bước B2 — Product Owner chọn và thêm SRC

PO tự kiểm tra nguồn về tổ chức/tác giả, ngày, URL, tính sơ cấp, độ liên quan và khả năng truy cập; sau đó chủ động thêm nguồn được chấp thuận vào NotebookLM. Không tự động thêm toàn bộ ứng viên.

### Bước B3 — Tiếp tục trong cùng cuộc trò chuyện

Sau khi thêm nguồn, PO chỉ cần nhắn:

> Tôi đã kiểm tra và thêm SRC. Hãy tiếp tục nghiên cứu theo Prompt 1 ban đầu, sử dụng các nguồn hiện có trong Notebook và hoàn thành toàn bộ kết quả được yêu cầu.

Đây là câu nhắn tiếp tục công việc, không phải prompt nghiên cứu thứ ba. NotebookLM phải dùng đúng nguồn hiện có, trích dẫn nhận định quan trọng và nêu rõ nội dung nào chưa thể xác minh. Nếu báo cáo dài, PO yêu cầu tiếp tục phần còn lại trong cùng cuộc trò chuyện, không bỏ deliverable.

### Bước B4 — Council Handoff

Đặt **NOTEBOOKLM COUNCIL HANDOFF — COPY THIS SECTION** ở đầu báo cáo nghiên cứu cuối. Handoff dài khoảng **120–200 từ**, gồm câu hỏi nghiên cứu, kết luận sơ bộ, phát hiện quan trọng kèm SRC, bất đồng/thiếu bằng chứng và câu hỏi cần Hội đồng phản biện. Không tạo Handoff dựa trên suy đoán khi chưa có SRC.

### Quy ước độ dài NotebookLM

- Mỗi nội dung thực sự gửi vào ô chat NotebookLM tối đa **3.200 ký tự**, tính cả dấu cách, dấu câu, ký tự đặc biệt và xuống dòng.
- Đây là ngưỡng vận hành nội bộ theo thử nghiệm của PO: mẫu khoảng 3.919 ký tự được chấp nhận; mức 3.200 thấp hơn khoảng 18,35%, không phải giới hạn chính thức do Google công bố.
- Chỉ áp dụng cho nội dung gửi NotebookLM; không áp dụng cho ChatGPT, Gemini, DeepSeek hoặc AI khác.
- Nếu cần nhiều lượt để hoàn tất báo cáo, tiếp tục cùng chat và giữ nguyên deliverables. Không tách thành các prompt discovery/research riêng hoặc cắt bỏ yêu cầu để ép vừa giới hạn.

## 5. Giai đoạn C — Ghép prompt và khởi động AI Conversation

### Bước C1 — Product Owner ghép đầu vào

Product Owner lấy Council Prompt do ChatGPT Web tạo và chèn NotebookLM Council Handoff vào đúng placeholder. Có thể thêm câu hỏi hoặc bối cảnh riêng. Đây là Council Brief cuối cùng.

### Bước C2 — Chọn membership

Product Owner quyết định số lượng và danh sách participant, ít nhất gồm các vai trò cần thiết cho phiên:

- ChatGPT: Lead Deep Analyst, nếu được chọn làm participant.
- DeepSeek: Lead Synthesizer và cũng là participant phản biện.
- Các AI khác: participant phản biện độc lập do Product Owner chọn.

Không cố định số lượng. Membership được xác định theo từng phiên và phải ghi rõ ai đang thực sự khả dụng. Nếu ChatGPT chỉ được dùng để chuẩn bị prompt mà không bind vào AI Conversation, không được giả định nó đang tham gia phân tích sâu trong phiên.

### Bước C3 — Đưa Council Brief vào AI Conversation

Product Owner đưa cùng một Council Brief vào AI Conversation. Nếu hệ thống chưa có broadcast/parallel orchestration thực tế được xác minh, Product Owner gửi cùng nội dung tới từng participant bằng thao tác thủ công. Không tuyên bố đã tự động hóa khi chưa có integration.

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

1. Câu hỏi ban đầu và kết quả nghiên cứu NotebookLM.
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
- **NotebookLM Research Baseline**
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
