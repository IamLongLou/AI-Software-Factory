# Quy trình vận hành Ban tham mưu AI — NotebookLM trước, ba AI phản biện song song

**Ngày soạn:** 2026-12-01  
**Trạng thái:** ĐỀ XUẤT — chờ Product Owner xem xét qua Pull Request  
**Phạm vi:** Luồng nghiên cứu Tầng 1 và tham mưu Tầng 2  
**Mô hình hiện tại:** NotebookLM → ChatGPT + Gemini + DeepSeek → ChatGPT tổng hợp  
**Cách thực hiện:** Web-tab first, Product Owner điều phối thủ công

## 1. Mục tiêu

NotebookLM nghiên cứu và trả lời trước dựa trên bộ SRC. Product Owner lấy phần handoff ngắn từ NotebookLM, ghép với câu hỏi ban đầu và các câu hỏi NotebookLM đề xuất, rồi gửi cùng một Council Brief cho ba AI phản biện độc lập, song song. ChatGPT tiếp nhận hai báo cáo còn lại, đối chiếu cả ba góc nhìn và đưa ra kết luận cùng summary. Product Owner quyết định cuối cùng.

**NotebookLM là bước nghiên cứu và tạo đầu vào có căn cứ; AI Advisory Council là bước thẩm định/phản biện; ChatGPT là đầu mối tổng hợp; Product Owner là người phê duyệt.**

Đây là quy trình thủ công/bán thủ công. Không giả định NotebookLM tự kết nối hoặc chuyển nội dung sang AI Conversation.

## 2. Vai trò và quyền hạn

| Thành viên | Vai trò | Trách nhiệm |
|---|---|---|
| Product Owner | Commander / Chair | Đặt câu hỏi, chọn SRC, kiểm soát dữ liệu chia sẻ, điều phối thao tác và phê duyệt kết quả. |
| NotebookLM | SRC Research Assistant | Trả lời dựa trên SRC, trích dẫn nguồn, chỉ ra giới hạn/bất đồng và đề xuất câu hỏi cho Council. Không phê duyệt quyết định. |
| ChatGPT | Independent Advisor + Lead Synthesizer | Phản biện độc lập vòng đầu; sau đó đối chiếu cả ba báo cáo, xử lý bất đồng, viết kết luận và summary. |
| Gemini | Independent Advisor | Phản biện độc lập theo cùng brief, nêu căn cứ, giả định, rủi ro, trade-off và khuyến nghị. |
| DeepSeek | Independent Advisor | Phản biện độc lập theo cùng brief, nêu căn cứ, giả định, rủi ro, trade-off và khuyến nghị. |

ChatGPT, Gemini và DeepSeek ngang nhau trong vòng đánh giá độc lập. Vai trò tổng hợp của ChatGPT không làm cho ý kiến của ChatGPT mặc nhiên đúng. Ba participant là cấu hình vận hành hiện tại, không phải giới hạn vĩnh viễn của provider pool Tầng 2.

## 3. Quy trình vận hành

### Bước 1 — Product Owner xác định câu hỏi

Ghi rõ câu hỏi/vấn đề cần giải quyết, mục tiêu, bối cảnh, phạm vi, mốc thời gian, ràng buộc, quyết định có thể phát sinh và các giả thuyết ban đầu (nếu có). Xác định dữ liệu nào được phép gửi đến NotebookLM và từng AI provider.

Chatbot chuẩn bị có thể giúp chuyển câu hỏi thành NotebookLM Research Prompt. Ở bước này chưa cần tạo Council Brief hoàn chỉnh, vì brief sẽ được hoàn thiện sau khi NotebookLM trả lời.

### Bước 2 — Chuẩn bị SRC trong NotebookLM

Product Owner chọn hoặc thêm SRC phù hợp. Ưu tiên nguồn sơ cấp/chính thức, tài liệu gốc, tiêu chuẩn, báo cáo nghiên cứu và tài liệu kỹ thuật có tác giả/tổ chức, ngày công bố hoặc cập nhật rõ ràng.

Có thể dùng tính năng khám phá nguồn của NotebookLM nếu khả dụng, nhưng phải kiểm tra nguồn thực sự được thêm và phù hợp. Không giả định NotebookLM tự tìm được đầy đủ mọi nguồn chỉ từ prompt. Nếu SRC thiếu, ghi rõ khoảng trống hoặc bổ sung nguồn.

### Bước 3 — NotebookLM trả lời trước

Gửi câu hỏi nghiên cứu cho NotebookLM và yêu cầu:

1. Trả lời trực tiếp câu hỏi dựa trên SRC đang có.
2. Tách dữ kiện có trích dẫn khỏi suy luận, nhận định và đề xuất.
3. Nêu nguồn hỗ trợ từng kết luận quan trọng.
4. Chỉ ra nguồn mâu thuẫn, lỗi thời, khác phạm vi hoặc chưa đủ căn cứ.
5. Nêu điểm chưa chắc chắn, thông tin còn thiếu và giả định cần kiểm tra.
6. Đề xuất các câu hỏi cụ thể mà AI Advisory Council nên phản biện.
7. Tạo phần Council Handoff ngắn, dễ sao chép và đặt ngay đầu câu trả lời.

### Bước 4 — Ưu tiên sao chép Council Handoff từ NotebookLM

Do việc sao chép nội dung dài từ NotebookLM bị giới hạn hoặc bất tiện, yêu cầu NotebookLM đặt phần sau ở đầu câu trả lời, trước phần phân tích chi tiết:

**COUNCIL HANDOFF — COPY THIS SECTION FIRST**

Phần này nên gọn, tự đủ ngữ cảnh, có:

1. Câu hỏi nghiên cứu.
2. Câu trả lời/kết luận sơ bộ của NotebookLM.
3. Ba đến bảy phát hiện quan trọng nhất, kèm tên nguồn/trích dẫn ngắn.
4. Điểm chưa chắc chắn, mâu thuẫn hoặc chưa có bằng chứng.
5. Các câu hỏi NotebookLM đề xuất Council phản biện.
6. Những giới hạn không được suy diễn vượt quá SRC.

Mục tiêu khoảng 400–700 từ nếu chủ đề cho phép; câu hỏi đơn giản nên ngắn hơn. Đặt handoff trước phần giải thích dài để Product Owner có thể sao chép ngay. Không cần chuyển toàn bộ phân tích NotebookLM sang cả ba AI.

### Bước 5 — Product Owner hợp nhất Council Brief

Product Owner ghép ba thành phần:

- Câu hỏi và mục tiêu ban đầu của mình.
- Council Handoff vừa sao chép từ NotebookLM.
- Những câu hỏi do NotebookLM đề xuất.
- Bối cảnh/ràng buộc bổ sung mà NotebookLM chưa biết.

Brief phải nêu rõ câu trả lời NotebookLM là kết quả nghiên cứu sơ bộ cần phản biện, không phải kết luận bắt buộc phải bảo vệ. Product Owner có thể thêm yêu cầu so sánh phương án, kiểm tra giả định, rủi ro, chi phí hoặc phương án thay thế. Không thêm dữ liệu nhạy cảm/chưa được phép chia sẻ.

### Bước 6 — ChatGPT, Gemini và DeepSeek phản biện độc lập, song song

Gửi cùng một Council Brief, không sửa khác nội dung cốt lõi, cho ChatGPT, Gemini và DeepSeek trong cùng một đợt.

- Mỗi AI đánh giá độc lập câu hỏi ban đầu, câu trả lời NotebookLM và các câu hỏi NotebookLM đặt ra.
- Mỗi AI nêu điểm đồng ý, điểm cần sửa, điểm phản đối, góc nhìn bị bỏ sót, rủi ro và đề xuất riêng.
- Không chuyển báo cáo Gemini/DeepSeek cho ChatGPT trước khi ChatGPT hoàn tất quan điểm độc lập vòng đầu.
- Không chuyển báo cáo giữa các participant trong vòng độc lập.
- Mỗi AI phân biệt dữ kiện, giả định, suy luận, đề xuất và điều chưa biết.

Nếu một participant không khả dụng, bị rate limit hoặc không trả lời, ghi nhận kết quả là một phần. Không gọi đó là phản biện đầy đủ của ba AI. Không tự retry liên tục hoặc tìm cách vượt quota.

### Bước 7 — ChatGPT tổng hợp và kết luận

Sau khi có đủ ba báo cáo độc lập, Product Owner chuyển báo cáo Gemini và DeepSeek vào cuộc hội thoại ChatGPT đã có quan điểm vòng đầu, kèm lại Council Brief nếu cần.

ChatGPT phải:

1. Đối chiếu theo từng câu hỏi/tiêu chí, không chỉ tóm tắt lần lượt.
2. Chỉ ra điểm đồng thuận và lý do.
3. Chỉ ra từng điểm bất đồng, quan điểm của mỗi AI và giả định tạo ra khác biệt.
4. Kiểm tra các báo cáo có diễn giải đúng SRC NotebookLM đã trích hay không.
5. Phân biệt claim được nguồn hỗ trợ, nguồn mâu thuẫn và suy luận chưa kiểm chứng.
6. Đánh giá phương án theo mục tiêu, trade-off, rủi ro, chi phí và khả năng thực thi.
7. Nêu góc nhìn hoặc câu hỏi mà NotebookLM và cả ba AI có thể đã bỏ sót.
8. Đưa ra khuyến nghị cuối cùng của ChatGPT, mức độ chắc chắn và điều kiện kèm theo.
9. Nêu rõ những việc Product Owner cần quyết định.

Không dùng đa số phiếu làm bằng chứng đúng. Không mặc định ý kiến ChatGPT thắng hai AI còn lại. Không ép đồng thuận hoặc xóa ý kiến thiểu số có căn cứ.

### Bước 8 — Phản biện bổ sung có mục tiêu (tùy chọn)

Chỉ mở thêm một vòng khi còn bất đồng trọng yếu, lỗ hổng bằng chứng hoặc rủi ro lớn. Product Owner gửi đúng câu hỏi/finding chưa giải quyết tới participant liên quan; nếu cần ý kiến mới từ cả ba, gửi cùng câu hỏi cho cả ba song song.

Mặc định tối đa một vòng bổ sung. Không yêu cầu lặp lại toàn bộ nghiên cứu. Vòng tiếp theo cần lý do cụ thể và do Product Owner quyết định.

### Bước 9 — Đối chiếu SRC bổ sung (tùy chọn)

Nếu Council đưa ra dữ kiện mới, diễn giải khác SRC hoặc còn tranh chấp về nguồn, Product Owner có thể đưa **chỉ các claim cần kiểm tra** trở lại NotebookLM. Không cần đưa toàn bộ transcript ba AI trở lại.

NotebookLM cần chỉ rõ claim được SRC hỗ trợ hay không, trích dẫn tương ứng, nguồn phản bác/giới hạn và điểm chưa có bằng chứng. Nếu kết quả kiểm tra thay đổi đánh giá, Product Owner chuyển finding về ChatGPT để cập nhật summary. Đây là bước bổ sung có điều kiện, không thay đổi thứ tự chuẩn NotebookLM trước rồi Council sau.

### Bước 10 — Product Owner quyết định

Trạng thái kết quả phải được phân biệt:

| Trạng thái | Ý nghĩa |
|---|---|
| **PROPOSED** | ChatGPT đã tổng hợp và khuyến nghị; chưa được Product Owner phê duyệt. |
| **PARTIAL_REVIEW** | Chưa có đủ ba báo cáo độc lập hoặc có participant chưa khả dụng. |
| **SRC_CHECKED** | Các claim được chỉ định đã đối chiếu với bộ SRC; không đồng nghĩa đã được phê duyệt. |
| **APPROVED** | Product Owner đã chấp thuận rõ ràng. |
| **REJECTED** | Product Owner không chấp thuận. |
| **DEFERRED** | Chưa quyết định; cần thêm dữ liệu hoặc nghiên cứu. |

Chỉ nội dung được Product Owner chấp thuận mới trở thành quyết định triển khai chính thức và được công bố lên GitHub Public sau khi làm sạch.

## 4. Hợp đồng đầu ra NotebookLM

Yêu cầu NotebookLM trình bày Council Handoff trước phần chi tiết:

~~~text
COUNCIL HANDOFF — COPY THIS SECTION FIRST

1. Original research question:
2. NotebookLM preliminary answer:
3. Key findings with SRC references:
4. Conflicts / uncertainty / evidence gaps:
5. Questions for the AI Advisory Council:
6. Important limitations — what must not be inferred:

[Detailed evidence analysis follows below]
~~~

Các nhận định quan trọng phải truy ngược được về SRC. Tên nguồn/trích dẫn cần đủ để Product Owner tìm lại đúng tài liệu và đoạn nguồn.

## 5. Hợp đồng đầu ra cho ba AI ở vòng độc lập

Cả ba participant dùng cùng mẫu, điều chỉnh độ dài theo độ phức tạp:

~~~text
1. Independent assessment of the original question.
2. Assessment of NotebookLM's answer and evidence.
3. Answers to NotebookLM's proposed Council questions.
4. Points of agreement and disagreement with NotebookLM.
5. Alternative viewpoints or options NotebookLM may have missed.
6. Evidence / SRC / URL / publication date, where available.
7. Assumptions, risks, trade-offs and blind spots.
8. Recommendation and conditions.
9. Confidence: High / Medium / Low.
10. What remains unknown or needs verification.
~~~

Nếu không có nguồn hỗ trợ, phải nêu rõ đó là suy luận hoặc ý kiến, không trình bày như sự thật đã xác minh.

## 6. Hợp đồng summary cuối của ChatGPT

Summary cuối phải có:

1. **Executive Summary:** câu hỏi, câu trả lời ngắn và khuyến nghị.
2. **NotebookLM Baseline:** NotebookLM trả lời gì và SRC nào hỗ trợ.
3. **Ba quan điểm độc lập:** tóm lược riêng ChatGPT, Gemini và DeepSeek trước khi tổng hợp.
4. **Điểm đồng thuận:** nội dung có nhiều đánh giá tương đồng và căn cứ.
5. **Điểm bất đồng:** từng vấn đề, quan điểm mỗi AI và nguyên nhân.
6. **Evidence Assessment:** claim nào được SRC hỗ trợ, mâu thuẫn hoặc chưa kiểm chứng.
7. **Option Comparison:** lợi ích, hạn chế, chi phí, rủi ro và điều kiện.
8. **ChatGPT's Final Recommendation:** khuyến nghị cuối của ChatGPT và lý do.
9. **Confidence & Open Questions:** mức độ chắc chắn, giới hạn và nội dung chưa giải quyết.
10. **Product Owner Decision Required:** việc cụ thể cần chấp thuận, từ chối hoặc hoãn.

Summary phải giữ lại bất đồng có ý nghĩa; không biến tỷ lệ đồng thuận thành thang điểm đúng/sai.

## 7. Cách giảm thời gian và thao tác sao chép

- NotebookLM đặt Council Handoff ngắn ở đầu câu trả lời; Product Owner sao chép phần này trước.
- Không chuyển toàn bộ phân tích dài của NotebookLM nếu handoff đã đủ căn cứ.
- Chỉ tạo một Council Brief và gửi cùng nội dung cho ba AI.
- Gửi ba participant song song, không chờ lần lượt.
- Chỉ mở vòng bổ sung khi có bất đồng hoặc rủi ro trọng yếu.
- Chỉ quay lại NotebookLM với claim cụ thể cần xác minh; không đưa toàn bộ transcript dài trở lại.
- Không tự động retry hoặc tranh luận vô hạn khi provider bị giới hạn.

## 8. Ranh giới và bảo mật

- Product Owner tự mở/đăng nhập các tab ChatGPT, Gemini và DeepSeek.
- Product Owner tự chuyển Council Handoff và Council Brief giữa NotebookLM và các tab AI.
- Không giả định các tab tự chia sẻ context, tự broadcast, tự gọi nhau hoặc tự tổng hợp.
- Không giả định API, extension, connector hoặc browser automation đã hoạt động.
- Chỉ gửi context mà Product Owner cho phép từng provider nhận.
- Không gửi password, cookie, session token, secrets, dữ liệu cá nhân hoặc dữ liệu người dùng thật.
- Không commit raw transcript, nội dung tài khoản hoặc dữ liệu riêng tư lên repository Public.
- Không tạo API key, bật billing hoặc cài công cụ chỉ vì quy trình này được mô tả.

Mọi tích hợp tương lai phải được Discover/Evaluate/PoC riêng, tuân thủ điều khoản provider, least privilege, privacy, quota và approval gates.

## 9. Tài liệu liên quan

- [Đặc tả luồng nghiên cứu và tham mưu Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md)
- [Kiến trúc Tầng 2 — AI Conversation](../../architecture/tiers/tier-2-ai-conversation.md)
- [Hướng dẫn sử dụng luồng nghiên cứu](HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md)
- [AI Workflow](AI_WORKFLOW.md)
- [AI Context](../../../AI_CONTEXT.md)
