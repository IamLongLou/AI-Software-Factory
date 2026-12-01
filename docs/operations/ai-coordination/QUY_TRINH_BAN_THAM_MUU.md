# Quy trình vận hành Ban tham mưu AI — ChatGPT chuẩn bị, NotebookLM nghiên cứu, AI Conversation phản biện

**Ngày soạn:** 2026-12-01  
**Trạng thái:** ĐỀ XUẤT — chờ Product Owner xem xét qua Pull Request  
**Phạm vi:** Quy trình nghiên cứu Tầng 1 và Ban tham mưu Tầng 2  
**Luồng:** ChatGPT Web chuẩn bị → NotebookLM trả lời → AI Conversation phản biện → ChatGPT tổng hợp → Product Owner phê duyệt  
**Thành viên Hội đồng:** Do Product Owner lựa chọn theo từng phiên; không cố định số lượng.

## 1. Mục tiêu và luồng tổng thể

Quy trình có ba không gian làm việc theo đúng thứ tự:

1. **ChatGPT Web — Preparation:** Product Owner đưa yêu cầu ban đầu cho ChatGPT Web. ChatGPT phân tích yêu cầu và tạo hai prompt riêng: một prompt nghiên cứu dành cho NotebookLM, một prompt dành cho AI Advisory Council.
2. **NotebookLM — SRC Research:** Product Owner đưa prompt nghiên cứu và bộ SRC vào NotebookLM. NotebookLM trả lời trước dựa trên SRC, nêu bằng chứng, giới hạn và câu hỏi cần Hội đồng phản biện.
3. **AI Conversation — Advisory Council:** Product Owner lấy câu trả lời NotebookLM và prompt Hội đồng đã chuẩn bị, ghép thành một đầu vào rồi đưa vào AI Conversation. Product Owner chọn các AI participant cho phiên đó. Các thành viên phản biện song song, sau đó ChatGPT tổng hợp và đưa ra kết luận cùng summary.

**Vai trò cốt lõi:**

- ChatGPT Web ở bước đầu chuẩn bị prompt và cấu trúc nghiên cứu.
- NotebookLM nghiên cứu trên SRC và cung cấp câu trả lời làm đầu vào.
- AI Conversation là nơi tổ chức phiên phản biện với số lượng AI do Product Owner quyết định.
- ChatGPT giữ trách nhiệm tổng hợp/kết luận cuối của Hội đồng.
- Product Owner giữ quyền quyết định và phê duyệt cuối cùng.

Không nhầm ChatGPT Web ở bước chuẩn bị với một participant đã được thêm vào AI Conversation. ChatGPT chỉ tham gia phiên Hội đồng khi Product Owner chọn/bind ChatGPT làm participant trong phiên đó.

## 2. Vai trò và quyền hạn

| Thành phần | Vai trò | Trách nhiệm |
|---|---|---|
| Product Owner | Commander / Chair | Đặt yêu cầu, chọn SRC, chọn số lượng và danh sách AI participant, kiểm soát dữ liệu chia sẻ, điều phối phiên và phê duyệt kết quả. |
| ChatGPT Web — Preparation | Research/Prompt Designer | Phân tích câu hỏi ban đầu; tạo NotebookLM Research Prompt và Council Prompt có chỗ để chèn kết quả NotebookLM. |
| NotebookLM | SRC Research Assistant | Trả lời dựa trên SRC, dẫn chứng nguồn, chỉ ra giới hạn/mâu thuẫn/thiếu bằng chứng và gợi ý câu hỏi cho Hội đồng. Không phê duyệt quyết định. |
| AI Conversation | Hội đồng / Shared Discussion Space | Tiếp nhận prompt Hội đồng cùng câu trả lời NotebookLM; quản lý participant, lượt phản biện, context và kết quả theo khả năng công cụ đã được xác minh. |
| Các AI participant | Independent Advisors | Nhận cùng đầu vào và đưa ra đánh giá độc lập, phản biện, phương án, bằng chứng, rủi ro và mức độ chắc chắn. |
| ChatGPT trong vai trò Lead Synthesizer | Kết luận và Summary | Có đánh giá độc lập vòng đầu; sau khi đủ phản hồi, đối chiếu các ý kiến, chỉ ra đồng thuận/bất đồng và tạo kết luận cuối của Hội đồng. |

Số lượng và danh sách participant là tham số theo từng phiên. Product Owner có thể chọn số lượng phù hợp với độ phức tạp, thời gian và quota. Không được hard-code Hội đồng chỉ có ba AI hoặc bắt buộc một provider cố định ngoài yêu cầu ChatGPT đảm nhiệm tổng hợp cuối.

ChatGPT không mặc nhiên đúng vì giữ vai trò tổng hợp. Kết luận phải dựa trên chất lượng lập luận và bằng chứng của tất cả participant, còn quyết định có hiệu lực vẫn thuộc Product Owner.

## 3. Giai đoạn A — ChatGPT Web chuẩn bị hai prompt

### Bước A1 — Product Owner nêu yêu cầu ban đầu

Cung cấp cho ChatGPT Web:

- Vấn đề/câu hỏi cần nghiên cứu.
- Mục tiêu và quyết định cần hỗ trợ.
- Bối cảnh, phạm vi, mốc thời gian và ràng buộc.
- Các giả thuyết hoặc quan điểm ban đầu (nếu có).
- Những nội dung cần NotebookLM tìm căn cứ và Hội đồng cần phản biện.

### Bước A2 — ChatGPT Web tạo hai đầu ra

ChatGPT phải trả về hai phần tách biệt, có thể sao chép riêng:

**Đầu ra 1 — NotebookLM Research Prompt**

Prompt dành cho NotebookLM, gồm câu hỏi, mục tiêu, phạm vi, nhóm bằng chứng cần tìm, tiêu chí nguồn, yêu cầu trích dẫn, điểm cần so sánh và định dạng trả lời.

**Đầu ra 2 — AI Advisory Council Prompt**

Prompt dành cho phiên Hội đồng, gồm bối cảnh, mục tiêu, tiêu chí đánh giá, cách phản biện độc lập, hợp đồng đầu ra và yêu cầu ChatGPT tổng hợp. Prompt phải có một mục chờ chèn câu trả lời NotebookLM sau khi NotebookLM hoàn thành.

Council Prompt ở bước này là mẫu đã chuẩn bị, chưa phải đầu vào hoàn chỉnh để bắt đầu phiên. Product Owner sẽ ghép kết quả NotebookLM vào prompt trước khi gửi AI Conversation.

ChatGPT Web không được giả vờ đã đọc SRC hoặc biết trước câu trả lời NotebookLM. Các kết luận chưa có dữ liệu phải được đánh dấu là câu hỏi/giả thuyết cần nghiên cứu.

## 4. Giai đoạn B — NotebookLM nghiên cứu và trả lời trước

### Bước B1 — Product Owner đưa Research Prompt vào NotebookLM

Product Owner chọn/thêm SRC phù hợp, sau đó gửi NotebookLM Research Prompt đã tạo ở Giai đoạn A. Nếu dùng chức năng khám phá nguồn, phải kiểm tra nguồn thực sự được thêm và có liên quan. Không giả định NotebookLM tự tìm đầy đủ mọi nguồn chỉ từ prompt.

Ưu tiên nguồn sơ cấp/chính thức, tài liệu gốc, tiêu chuẩn, báo cáo nghiên cứu và tài liệu kỹ thuật có nguồn gốc/ngày công bố rõ ràng.

### Bước B2 — NotebookLM trả lời dựa trên SRC

Yêu cầu NotebookLM:

1. Trả lời trực tiếp câu hỏi nghiên cứu.
2. Trích dẫn SRC hỗ trợ từng kết luận quan trọng.
3. Phân biệt dữ kiện, suy luận, giả định và đề xuất.
4. Chỉ ra nguồn mâu thuẫn, lỗi thời, khác phạm vi hoặc thiếu bằng chứng.
5. Nêu điểm chưa chắc chắn và thông tin còn thiếu.
6. Đề xuất các câu hỏi cụ thể cần Hội đồng phản biện.

### Bước B3 — Ưu tiên đầu ra ngắn để sao chép

Vì thao tác sao chép nội dung dài từ NotebookLM bất tiện/bị giới hạn, yêu cầu NotebookLM đặt phần sau ở đầu câu trả lời:

**NOTEBOOKLM COUNCIL HANDOFF — COPY THIS SECTION**

Phần này nên ngắn, tự đủ ngữ cảnh, gồm:

1. Câu hỏi nghiên cứu.
2. Câu trả lời/kết luận sơ bộ của NotebookLM.
3. Các phát hiện quan trọng kèm tên nguồn/trích dẫn ngắn.
4. Điểm chưa chắc chắn, mâu thuẫn hoặc chưa có bằng chứng.
5. Câu hỏi NotebookLM đề xuất Hội đồng phản biện.
6. Giới hạn: những điều không được suy diễn vượt quá SRC.

Mục tiêu khoảng 250–400 từ khi chủ đề cho phép; câu hỏi đơn giản nên ngắn hơn. Đặt handoff trước phần giải thích dài để Product Owner sao chép trước. Phần phân tích chi tiết vẫn có thể được giữ phía sau để tra cứu khi cần.

## 5. Giai đoạn C — Ghép đầu vào và khởi động AI Conversation

### Bước C1 — Product Owner ghép hai thành phần

Product Owner lấy:

- Council Prompt do ChatGPT Web tạo ở Giai đoạn A.
- Câu trả lời/NOTEBOOKLM COUNCIL HANDOFF vừa lấy từ NotebookLM ở Giai đoạn B.

Ghép chúng thành một nội dung duy nhất. Không cần sao chép toàn bộ phần giải thích dài của NotebookLM nếu handoff đã đủ căn cứ cho Hội đồng.

### Bước C2 — Product Owner chọn thành viên Hội đồng

Product Owner quyết định theo từng phiên:

- Số lượng AI participant.
- Danh sách provider/model hoặc tab AI cụ thể.
- ChatGPT participant đảm nhiệm Lead Synthesizer.
- Các participant độc lập còn lại.
- Phạm vi dữ liệu được phép chia sẻ và mức độ sâu cần thiết.

Không quy định số thành viên cố định. Nếu chỉ cần hỏi nhanh, Product Owner có thể không mở phiên Hội đồng đầy đủ. Với phiên Hội đồng, nên có ChatGPT làm Lead Synthesizer và ít nhất một participant khác để tạo góc nhìn độc lập thứ hai.

### Bước C3 — Đưa nội dung vào AI Conversation

Product Owner đưa Council Prompt đã được chèn kết quả NotebookLM vào AI Conversation. AI Conversation dùng cùng đầu vào để các participant được chọn phản biện độc lập.

Trong vòng đầu:

- Tất cả participant nhận cùng nội dung cốt lõi.
- Mỗi AI tự đánh giá trước khi xem phản hồi của các AI khác.
- ChatGPT phải hoàn tất quan điểm độc lập vòng đầu trước khi thực hiện tổng hợp.
- Không gửi báo cáo participant này cho participant khác trước khi hoàn tất lượt độc lập của họ.

Nếu AI Conversation chưa có chức năng broadcast/parallel orchestration được xác minh, Product Owner thực hiện gửi cùng prompt tới từng tab participant. Không tuyên bố có tự động hóa nếu thao tác vẫn là thủ công.

Nếu participant không khả dụng, bị rate limit hoặc không trả lời, ghi nhận participant đó chưa hoàn tất; không tự xoay tài khoản hoặc vượt quota.

## 6. Giai đoạn D — Phản biện song song và ChatGPT tổng hợp

### Bước D1 — Hợp đồng đầu ra của mỗi participant

Tất cả AI participant dùng cùng cấu trúc:

1. Đánh giá độc lập câu hỏi ban đầu.
2. Đánh giá câu trả lời và bằng chứng NotebookLM.
3. Trả lời các câu hỏi NotebookLM đề xuất cho Hội đồng.
4. Điểm đồng ý, điểm phản đối và lý do.
5. Góc nhìn/phương án NotebookLM hoặc người đặt câu hỏi có thể bỏ sót.
6. Nguồn SRC/URL/ngày công bố nếu có.
7. Giả định, rủi ro, trade-off và điểm mù.
8. Khuyến nghị và điều kiện áp dụng.
9. Mức độ chắc chắn: Cao / Trung bình / Thấp.
10. Nội dung chưa biết hoặc cần xác minh.

Nếu không có nguồn hỗ trợ, phải ghi rõ đó là suy luận/ý kiến, không trình bày như dữ kiện đã xác minh.

### Bước D2 — ChatGPT tổng hợp và kết luận

Sau khi các participant đã có báo cáo độc lập, ChatGPT nhận được các phản hồi và phải:

1. Đối chiếu theo từng câu hỏi/tiêu chí, không chỉ tóm tắt lần lượt.
2. Nêu điểm đồng thuận và căn cứ.
3. Nêu từng điểm bất đồng, quan điểm của các AI và giả định tạo khác biệt.
4. Kiểm tra các AI có diễn giải đúng SRC NotebookLM đã trích không.
5. Phân biệt claim được SRC hỗ trợ, claim mâu thuẫn và suy luận chưa kiểm chứng.
6. So sánh phương án theo mục tiêu, trade-off, rủi ro, chi phí và khả năng thực thi.
7. Nêu góc nhìn quan trọng mà cả NotebookLM và các AI participant có thể bỏ sót.
8. Đưa ra khuyến nghị cuối cùng của ChatGPT, lý do, mức độ chắc chắn và điều kiện.
9. Ghi rõ những điểm Product Owner cần quyết định.

Không dùng đa số phiếu làm bằng chứng đúng. Không mặc định ý kiến ChatGPT thắng. Không ép đồng thuận hoặc xóa ý kiến thiểu số có căn cứ.

### Bước D3 — Summary cuối

Summary của ChatGPT cần có:

- Executive Summary.
- Câu trả lời và bằng chứng nền từ NotebookLM.
- Tóm tắt các quan điểm độc lập.
- Điểm đồng thuận và bất đồng.
- Đánh giá chất lượng bằng chứng.
- So sánh phương án/trade-off.
- Kết luận và khuyến nghị cuối của ChatGPT.
- Mức độ chắc chắn và giới hạn.
- Câu hỏi còn mở/rủi ro.
- Các mục cụ thể chờ Product Owner quyết định.

## 7. Vòng bổ sung có mục tiêu (tùy chọn)

Chỉ mở thêm vòng khi còn bất đồng trọng yếu, lỗ hổng bằng chứng hoặc rủi ro lớn.

- Product Owner có thể yêu cầu một participant cụ thể làm rõ.
- Nếu cần nhiều góc nhìn, gửi cùng câu hỏi cho tất cả participant liên quan song song.
- Nếu claim cần kiểm chứng lại bằng SRC, chỉ đưa claim đó trở lại NotebookLM, không cần gửi toàn bộ transcript.
- ChatGPT cập nhật summary sau khi có kết quả bổ sung.

Mặc định tối đa một vòng bổ sung; không tranh luận vô hạn. Vòng tiếp theo cần lý do cụ thể và do Product Owner quyết định.

## 8. Trạng thái kết quả và quyền phê duyệt

| Trạng thái | Ý nghĩa |
|---|---|
| **PROPOSED** | ChatGPT đã tổng hợp/khuyến nghị; Product Owner chưa phê duyệt. |
| **PARTIAL_REVIEW** | Có participant chưa phản hồi hoặc kết quả chưa đầy đủ. |
| **SRC_CHECKED** | Claim được chỉ định đã đối chiếu SRC; không đồng nghĩa đã được phê duyệt. |
| **APPROVED** | Product Owner đã chấp thuận rõ ràng. |
| **REJECTED** | Product Owner không chấp thuận. |
| **DEFERRED** | Chưa quyết định; cần thêm dữ liệu hoặc nghiên cứu. |

Chỉ kết quả được Product Owner chấp thuận mới trở thành quyết định triển khai chính thức và được công bố lên GitHub Public sau khi làm sạch.

## 9. Giới hạn hiện tại và bảo mật

- Quy trình hiện tại là manual-first; Product Owner tự chuyển prompt và kết quả giữa ChatGPT Web, NotebookLM và AI Conversation.
- Không giả định các tab tự chia sẻ context, tự broadcast, tự gọi nhau hoặc tự tổng hợp nếu chưa có tích hợp được kiểm chứng.
- Số lượng participant do Product Owner quyết định theo từng phiên; không hard-code ba AI.
- Chỉ gửi dữ liệu được Product Owner cho phép tới từng provider.
- Không gửi password, cookie, session token, secrets, dữ liệu cá nhân hoặc dữ liệu người dùng thật.
- Không commit raw transcript, nội dung tài khoản hoặc dữ liệu riêng tư vào repository Public.
- Không tạo API key, bật billing, cài extension hoặc cấp quyền browser chỉ vì quy trình này được mô tả.

Mọi tích hợp tương lai phải được Discover/Evaluate/PoC riêng, tuân thủ điều khoản provider, least privilege, privacy, quota và approval gates.

## 10. Tài liệu liên quan

- [Đặc tả luồng nghiên cứu và tham mưu Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md)
- [Kiến trúc Tầng 2 — AI Conversation](../../architecture/tiers/tier-2-ai-conversation.md)
- [Hướng dẫn sử dụng luồng nghiên cứu](HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md)
- [AI Workflow](AI_WORKFLOW.md)
- [AI Context](../../../AI_CONTEXT.md)
