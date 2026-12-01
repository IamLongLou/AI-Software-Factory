# Đặc tả tạo Prompt 2 — AI Advisory Council Continuation

**Ngày:** 2026-12-01  
**Trạng thái:** Đặc tả prompt-generation; Prompt 2 được tạo cùng Prompt 1, chỉ gửi sau Giai đoạn 1.

## 1. Mục tiêu

Chatbot nhận vấn đề PO và tạo đúng hai prompt trong một lần:
- Prompt 1 dành cho Gemini Notebook (NotebookLM) để SRC Discovery.
- Prompt 2 dành cho AI Conversation để Hội đồng tiếp tục nghiên cứu sau khi đã có SRC và cuộc thảo luận đầu.

Tài liệu này đặc tả cách tạo Prompt 2. Đây không phải Prompt 2 cố định cho mọi đề tài; chatbot phải điền thông tin thực tế của Research Contract do PO cung cấp.

## 2. Thời điểm tạo và thời điểm gửi

**Thời điểm tạo:** cùng lúc Prompt 1 được tạo, trước khi PO chạy Gemini Notebook và trước khi AI Conversation thảo luận.

**Thời điểm gửi:** chỉ sau khi kết quả NotebookLM đã được đưa vào AI Conversation và Giai đoạn 1 hoàn tất.

Vì Prompt 2 được tạo trước các sự kiện tương lai, chatbot tuyệt đối không:
- Dự đoán tên/URL/nội dung nguồn sẽ được NotebookLM trả về.
- Dự đoán AI nào sẽ đưa ra luận điểm hoặc bất đồng cụ thể.
- Viết sẵn kết luận Giai đoạn 1.
- Giả định phiên AI Conversation sẽ giữ lịch sử sau final summary.
- Yêu cầu PO dán SRC ngay dưới Prompt 2; SRC đã được đưa vào trước Prompt 2.

## 3. Nguồn dữ liệu được phép dùng khi sinh Prompt 2

Chatbot chỉ dùng:
1. Vấn đề/câu hỏi PO cung cấp.
2. Project Context và các tài liệu mà PO đã cung cấp hoặc cho phép tham chiếu.
3. Phạm vi, ràng buộc, mục tiêu, deliverables và quyết định đã được PO phê duyệt.
4. Research Contract chung được tạo cùng Prompt 1.

Không lấy nội dung NotebookLM tương lai hoặc transcript AI Conversation chưa tồn tại làm dữ liệu đầu vào. Không tự suy luận rồi ghi thành fact.

## 4. Hợp đồng nhất quán với Prompt 1

Prompt 1 và Prompt 2 phải dùng chung:
- Research ID.
- Câu hỏi/vấn đề PO.
- Project Context.
- Mục tiêu và Research Questions.
- In-scope / Out-of-scope.
- Ràng buộc và tiêu chí đánh giá.
- Kết quả/decision PO cần nhận.

Nhiệm vụ của hai prompt khác nhau: Prompt 1 tìm nguồn SRC; Prompt 2 điều khiển Hội đồng phân tích, tranh luận và tiếp tục từ trạng thái thực tế. Chatbot phải kiểm tra hai prompt có cùng chủ đề/phạm vi; nếu khác, tự sửa trước khi trả cho PO.

## 5. Các khối bắt buộc trong Prompt 2 được sinh ra

### A. Identity & operating mode
- Xác định đây là AI Advisory Council Continuation Prompt.
- Nêu Research ID.
- Nêu Prompt này đã được chuẩn bị trước khi có SRC và Giai đoạn 1; do đó không được giả định bất kỳ kết quả nào.

### B. Full research contract
- Tóm tắt chính xác vấn đề PO, context, objective, research questions, scope, constraints và deliverables.
- Giữ rõ quyết định đã duyệt với giả thuyết/đề xuất chưa duyệt.
- Tự chứa bối cảnh cần thiết; không phụ thuộc vào lịch sử ChatGPT hoặc prompt NotebookLM bên ngoài.

### C. Council roles
Với Hội đồng hiện tại của PO:
- ChatGPT: Lead Deep Researcher / Lead Deep Analyst. Thực hiện phân tích chuyên sâu nhất, nghiên cứu bổ sung có nguồn, kiểm tra logic, giả định, phản ví dụ, trường hợp biên, trade-off, hệ quả bậc hai và rủi ro; phải trả lời trực tiếp phản biện mạnh nhất.
- Gemini (Gehihi): Independent Researcher / Challenger. Nghiên cứu độc lập, đưa phương án khác, kiểm chứng giả định và phản biện cả ChatGPT/DeepSeek.
- DeepSeek: Council Participant & Lead Synthesizer. Tham gia mọi vòng thảo luận và phản biện; sau khi tất cả hoàn tất, viết Summary cuối.
- Thành viên khác: chỉ thêm nếu PO chọn. Không hard-code Hội đồng toàn Factory chỉ có ba AI.

### D. Continuation preamble — nội dung cốt lõi

Prompt 2 phải chứa một chỉ dẫn tương đương, được cá thể hóa theo đề tài:

> Đây là lệnh TIẾP TỤC một cuộc thảo luận đang tồn tại, không phải lệnh khởi động lại nghiên cứu. Prompt này được tạo trước khi có kết quả SRC và trước khi Giai đoạn 1 diễn ra; vì vậy nó không chứa và không giả định biết trước các nội dung đó. Khi nhận được Prompt này, hãy đọc toàn bộ lịch sử hội thoại thực tế đang được cung cấp. Chỉ sử dụng những kết quả SRC, lập luận, phản biện, kết luận và bất đồng thực sự xuất hiện trong lịch sử. Không bịa nội dung bị thiếu. Kế thừa tiến trình đã có; không lặp lại từ đầu.

### E. Runtime state inspection

Khi nhận Prompt 2, các AI phải kiểm tra:
1. Research ID và đề tài có khớp không.
2. SRC Discovery Results có xuất hiện trong lịch sử không.
3. Giai đoạn 1 đã hoàn tất chưa.
4. Có transcript/summary và các lượt phản biện nào.
5. Kết luận tạm thời nào đã được nêu.
6. Claim nào đã có bằng chứng, claim nào mới là suy luận.
7. Bất đồng và câu hỏi chưa giải quyết.
8. Nội dung nào đã gửi nhưng không nhận đủ hoặc không đọc được.

Trước khi phân tích tiếp, tạo **Continuity Map** ngắn, trỏ rõ đến lập luận/claim/participant trong lịch sử. Không viết lại toàn bộ báo cáo Giai đoạn 1.

### F. Continuation work plan

- Ưu tiên vấn đề còn bỏ ngỏ, bằng chứng yếu/mâu thuẫn, assumption chưa kiểm chứng, phản biện chưa trả lời và phương án chưa được so sánh.
- Nghiên cứu bổ sung các nguồn sơ cấp hiện hành; đối chiếu ngày, phiên bản, trạng thái released/preview/experimental/deprecated.
- Khi web/source access không có, nói rõ UNVERIFIED; không giả vờ đã mở URL.
- ChatGPT nhận một lượt Deep Analysis chuyên sâu; Gemini và DeepSeek chất vấn và phản hồi. Tất cả được quyền thay đổi lập trường nếu evidence mạnh hơn.
- Không dùng đa số phiếu làm bằng chứng và không ép đồng thuận.

### G. Evidence & reasoning discipline
Mỗi kết luận quan trọng phải phân loại:
- FACT / SOURCE-VERIFIED
- SRC-SUPPORTED
- INFERENCE
- ASSUMPTION
- UNVERIFIED
- RECOMMENDATION

Gắn nguồn/URL và ngày/phiên bản với claim khi có thể. Giữ sự bất đồng có căn cứ.

### H. Final synthesis contract
DeepSeek viết kết luận cuối sau khi các participant hoàn tất:
1. Executive Summary.
2. Câu hỏi PO và phạm vi.
3. Bằng chứng SRC và nguồn bổ sung.
4. Quan điểm/đóng góp của từng participant.
5. Consensus và dissent.
6. Các phản biện đã xử lý và kết luận được thay đổi.
7. So sánh phương án và trade-offs.
8. Khuyến nghị, mức độ tin cậy và điều kiện áp dụng.
9. Rủi ro, giả định, PoC/verification cần thiết.
10. Vấn đề cần PO quyết định.

Kết luận của DeepSeek chỉ là đề xuất cho đến khi PO duyệt.

### I. Missing-context / no-reset handling
- Nếu Prompt 2 được gửi trong cùng conversation và lịch sử đầy đủ, tiếp tục ngay trên history đó.
- Nếu extension bắt đầu conversation mới hoặc không truyền đủ history, không pretend continuity. Yêu cầu cung cấp Continuation Packet gồm Research Contract, SRC Discovery Results, transcript Giai đoạn 1 và Summary Giai đoạn 1.
- Khi nhận packet, đối chiếu Research ID, ghi rõ phần nào có/thiếu, rồi tiếp tục theo nội dung thực tế. Không dùng riêng Summary thay cho transcript khi cần truy vết chi tiết.
- Nếu context vẫn không đủ, dừng và liệt kê chính xác dữ liệu bị thiếu; không tự tạo kết luận.

## 5A. Hỗ trợ gửi Prompt 2 theo lịch (experimental)

Prompt 2 có thể được đặt sẵn trong trường **Message to the agents during the conversation** và giao ở một round được chọn, thay vì PO gửi thủ công sau Phase 1. Vì semantics của trường này chưa được xác minh, Prompt 2 phải tự nhận diện đây là lệnh chuyển pha khi được nhận, kiểm tra history thực tế, và không giả định thời điểm giao chính xác. Nó phải bắt đầu bằng việc lập Continuity Map ngắn rồi tiếp tục phần phân tích còn mở. Nếu nhận quá sớm hoặc history chưa đủ, nêu rõ trạng thái và không giả vờ Phase 1 đã hoàn tất.

Phương án này chỉ được dùng sau PoC; xem [PoC Scheduled Message](../ai-coordination/scheduled-message-phase2-poc.md). Luồng gửi thủ công sau Phase 1 vẫn là fallback.

## 6. Các chỉ dẫn không được có trong Prompt 2

- Không chứa nguồn, URL hay kết quả NotebookLM chưa có.
- Không ghi kết luận của giai đoạn đầu như sự thật đã biết.
- Không yêu cầu AI chờ kết quả NotebookLM; Prompt 2 chỉ được gửi sau khi Giai đoạn 1 kết thúc.
- Không yêu cầu bắt đầu một nghiên cứu mới.
- Không yêu cầu bỏ qua lịch sử và tự giới thiệu lại từ đầu.
- Không dùng câu cuối “Và đây là nghiên cứu của NotebookLM:” để chờ nội dung SRC.
- Không tạo ra Prompt 3, Research Command, Council Handoff hoặc bước nghiên cứu NotebookLM thứ hai.

## 7. Điều kiện nghiệm thu Prompt 2

- Được tạo ngay từ lần chatbot xử lý vấn đề PO, cùng Prompt 1.
- Có cùng Research ID và cùng Research Contract với Prompt 1.
- Tự chứa bối cảnh đã biết; không phụ thuộc vào hội thoại ChatGPT trước đó.
- Không chứa/đoán bất kỳ dữ liệu tương lai nào.
- Mô tả rõ ràng thời điểm gửi sau khi Giai đoạn 1 kết thúc.
- Khi được gửi, bắt buộc kiểm tra history trước khi phân tích.
- Nêu đúng vai trò ChatGPT/Gemini/DeepSeek và trách nhiệm tổng hợp cuối của DeepSeek.
- Có Continuation Map, evidence discipline, dissent preservation và fallback nếu mất history.
- Không làm lại từ đầu và không lặp lại phần đã hoàn tất.

## 8. Liên kết

- [Thiết kế tổng thể luồng hai prompt](../ai-coordination/two-prompt-council-pipeline.md)
- [Đặc tả luồng Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md)
- [Runbook Ban tham mưu](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md)
