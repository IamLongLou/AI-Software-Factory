# Thiết kế luồng nghiên cứu hai prompt và Hội đồng AI hai giai đoạn

**Ngày cập nhật:** 2026-12-01  
**Trạng thái:** Định hướng vận hành được PO chấp thuận; manual-first; các hành vi phụ thuộc AI Conversation extension còn phải PoC.  
**Phạm vi:** Từ vấn đề PO đưa ra, SRC Discovery bằng Gemini Notebook (tên cũ NotebookLM), hai giai đoạn thảo luận AI Conversation và kết luận của Hội đồng.

**Nguồn chuẩn về cách viết prompt:** [TWO_PROMPT_GENERATION_SPEC.md](../prompts/TWO_PROMPT_GENERATION_SPEC.md) quy định đầu ra đúng hai prompt, độ cô đọng và ngưỡng ký tự. Tài liệu này mô tả luồng, trạng thái và trách nhiệm; không tạo thêm prompt/command/handoff.

## 1. Kết luận thiết kế

Hệ thống tạo **đúng hai prompt cùng một thời điểm**, từ cùng một Research Contract:

1. **Prompt 1 — SRC Discovery:** dành cho Gemini Notebook (trước đây là NotebookLM; PO thường gọi tắt NBLM), tìm và đề xuất nguồn sơ cấp/thứ cấp liên quan đến vấn đề PO.
2. **Prompt 2 — AI Advisory Council Continuation:** dành cho Hội đồng tư vấn AI. Prompt này được tạo sẵn ngay từ đầu nhưng chỉ gửi **sau khi giai đoạn thảo luận đầu tiên trên AI Conversation đã kết thúc**. Nó điều khiển Hội đồng tiếp tục từ lịch sử thực tế, không khởi động lại.

Trình tự thực tế:

- PO đưa vấn đề → chatbot tạo Prompt 1 và Prompt 2 cùng lúc.
- PO chạy Prompt 1 trong Gemini Notebook và nhận SRC Discovery Results.
- PO đưa vấn đề gốc/Research Contract cùng toàn bộ kết quả SRC vào Conversation Topic hoặc ngữ cảnh khởi tạo của AI Conversation. **Chưa gửi Prompt 2.**
- Hội đồng thực hiện giai đoạn thảo luận đầu tiên.
- Khi thảo luận đầu tiên hoàn tất, PO gửi nguyên văn Prompt 2 đã được tạo từ đầu vào cùng cuộc trò chuyện để Hội đồng tiếp tục nghiên cứu, phản biện sâu và hoàn thiện.
- DeepSeek tổng hợp kết luận cuối; PO quyết định.

Conversation Topic/ngữ cảnh khởi tạo chỉ là nơi đặt vấn đề và dữ liệu SRC để mở phiên đầu, không phải Prompt thứ ba. Không tạo thêm Research Command, Council Handoff, prompt trung gian hoặc prompt thứ ba.

## 2. Vì sao cần thiết kế này

Prompt 2 được tạo trước khi NotebookLM trả lời và trước khi AI Conversation thảo luận. Vì vậy, tại thời điểm tạo, chatbot không thể biết:
- Các nguồn cụ thể NotebookLM sẽ đề xuất.
- Kết quả, lập luận, sai sót hoặc khoảng trống trong SRC Discovery.
- Quan điểm, bất đồng, phản biện và kết luận tạm thời của từng AI ở giai đoạn đầu.

Do đó Prompt 2 không được chứa kết quả giả định, kết luận giả định hoặc placeholder buộc PO phải điền một nội dung chưa tồn tại. Prompt 2 chứa **quy tắc tiếp tục**; chỉ khi được gửi, các AI mới đọc lịch sử hội thoại thực tế và xác định trạng thái đang có.

## 3. Research Contract dùng chung

Chatbot phải tạo một Research Contract thống nhất trước khi viết hai prompt. Cả Prompt 1 và Prompt 2 phải dùng cùng nội dung cốt lõi, không tự đổi đề tài hoặc phạm vi.

Research Contract tối thiểu gồm:
- Research ID duy nhất cho phiên.
- Vấn đề/câu hỏi nguyên văn của PO.
- Bối cảnh dự án, kiến trúc, trạng thái hiện tại và các quyết định liên quan.
- Mục tiêu nghiên cứu và các câu hỏi cần trả lời.
- Phạm vi bao gồm/không bao gồm.
- Ràng buộc, giả định ban đầu và tiêu chí thành công.
- Yêu cầu về độ mới, phiên bản, ngày hiệu lực và loại nguồn.
- Đầu ra mong muốn và quyết định PO cần đưa ra.
- Nhãn dữ liệu: được phép chia sẻ với những provider/participant nào.

Research ID được đưa vào cả hai prompt và tiêu đề/nhãn các gói chuyển dữ liệu để tránh nhầm giữa các phiên. Contract không được tự biến giả định thành sự thật hoặc quyết định đã được duyệt.

## 4. Phân công hai prompt

### 4.1. Prompt 1 — Gemini Notebook / NotebookLM SRC Discovery

- Chỉ tìm và đề xuất nguồn SRC phù hợp với Research Contract.
- Ưu tiên tài liệu chính thức/sơ cấp, documentation, specification, tiêu chuẩn, changelog, repository và nghiên cứu gốc.
- Tìm cả bằng chứng ủng hộ và phản biện các giả thuyết/phương án của PO.
- Ghi tiêu đề, tác giả/tổ chức, ngày/phiên bản, URL trực tiếp, primary/secondary, luận điểm liên quan, lý do đề xuất và giới hạn.
- Nếu không có chức năng tìm nguồn trực tiếp, xuất Search Brief gồm truy vấn và domain/tổ chức cần tra cứu; không bịa nguồn.
- Kết quả là **SRC Discovery Results**, tức bộ nguồn ứng viên và metadata; không mặc định là kết luận đã được xác minh.

Không tự ý viết lại hoặc rút gọn Prompt 1 đang được PO duyệt nếu PO không yêu cầu thay đổi.

### 4.2. Prompt 2 — AI Advisory Council Continuation

Prompt 2 được sinh cùng lúc với Prompt 1, nhưng chỉ được gửi sau Giai đoạn 1.

Prompt 2 phải:
- Tự chứa Research Contract và chỉ dẫn vai trò/quy trình cần thiết.
- Nêu rõ đây là lệnh **CONTINUE**, không phải khởi tạo một phiên nghiên cứu mới.
- Không giả định đã biết kết quả NotebookLM hoặc nội dung tranh luận.
- Khi được gửi, đọc toàn bộ lịch sử hiện có mà AI thực sự truy cập được; xác định SRC nào đã xuất hiện và Giai đoạn 1 đã thảo luận đến đâu.
- Lập bản đồ trạng thái từ dữ liệu thật: phát hiện, nguồn được kiểm tra, luận điểm, phản biện, điểm thống nhất, bất đồng, kết luận tạm thời, vấn đề còn mở.
- Kế thừa và đào sâu; không lặp lại phân tích đã hoàn thành trừ khi cần kiểm chứng/sửa sai.
- Nếu lịch sử hoặc nguồn không hiện diện/không đầy đủ, dừng ở việc nêu rõ phần thiếu; không giả vờ nhớ hoặc tự dựng nội dung.
- Điều phối nghiên cứu bổ sung và phản biện tiếp theo, với ChatGPT là Lead Deep Analyst và DeepSeek là Lead Synthesizer.
- Giữ riêng FACT, SRC-SUPPORTED CLAIM, INFERENCE, ASSUMPTION, UNVERIFIED và RECOMMENDATION.

Prompt 2 không kết thúc bằng câu “Và đây là nghiên cứu của NotebookLM:” để chờ dán SRC. Cách gửi đã đổi: SRC được đưa vào AI Conversation **trước** Prompt 2.

## 5. Hai giai đoạn AI Conversation

### Giai đoạn 1 — SRC-informed initial discussion

Đầu vào khởi tạo phải có:
1. Research ID và vấn đề/câu hỏi PO.
2. Bối cảnh và phạm vi cần thiết từ Research Contract.
3. Toàn bộ SRC Discovery Results do PO nhận từ Gemini Notebook.
4. Các phần/metadata/URL được giữ nguyên; nếu phải chia phần thì đánh số liên tục và kiểm tra đầy đủ trước khi bắt đầu rounds.

Không gửi Prompt 2 ở giai đoạn này.

Mục tiêu: tạo baseline thảo luận thực tế về vấn đề và bằng chứng SRC; các AI nêu quan điểm, phát hiện vấn đề, kiểm tra tính liên quan của nguồn và phản biện nhau. Sau khi đủ số vòng đã cấu hình, chờ phiên kết thúc và lưu transcript/summary của giai đoạn 1.

### Giai đoạn 2 — Prompt 2 continuation / deep review

Sau khi Giai đoạn 1 đã kết thúc, PO gửi nguyên văn Prompt 2 đã được chatbot tạo sẵn từ đầu.

Các AI phải:
1. Đọc lịch sử Giai đoạn 1 trong chính conversation hiện tại, nếu lịch sử còn được cung cấp.
2. Tạo Continuity Map từ nội dung thực tế, không dùng phỏng đoán.
3. Xác định các nội dung đã được làm rõ và không làm lại từ đầu.
4. Tìm khoảng trống bằng chứng, luận điểm yếu, giả định chưa kiểm chứng, mâu thuẫn SRC và phản biện chưa được trả lời.
5. Thực hiện nghiên cứu bổ sung và đối chiếu nguồn gốc khi có công cụ truy cập.
6. ChatGPT thực hiện phần phân tích chuyên sâu nhất, bao gồm phản ví dụ, trường hợp biên, hệ quả bậc hai, trade-off, điều kiện thay đổi khuyến nghị và kiểm tra các lập luận mạnh nhất của Gemini/DeepSeek.
7. Gemini tiếp tục nghiên cứu độc lập và thách thức những kết luận chưa vững.
8. DeepSeek vẫn tham gia tranh biện; sau khi hoàn tất các lượt, DeepSeek viết báo cáo tổng hợp cuối.
9. Giữ nguyên bất đồng có căn cứ; không ép đồng thuận và không dùng biểu quyết đa số thay bằng chứng.

## 6. Hội đồng mặc định và membership linh hoạt

Hệ thống không hard-code mọi người dùng phải có cùng một Hội đồng. PO quyết định thành viên từng phiên.

**Cấu hình cốt lõi PO hiện tại muốn dùng:**
- **ChatGPT — Lead Deep Researcher / Lead Deep Analyst:** tham gia cả hai giai đoạn; ưu tiên độ sâu nghiên cứu, tự kiểm tra nguồn, phân tích kiến trúc, phản ví dụ, trường hợp biên, trade-off và rủi ro; phản biện cả hai AI còn lại.
- **Gemini (Gehihi) — Independent Researcher / Challenger:** nghiên cứu độc lập, đưa góc nhìn khác, tìm phương án thay thế, chất vấn giả định và phản biện ChatGPT/DeepSeek.
- **DeepSeek — Participant & Lead Synthesizer:** tham gia các vòng phân tích và phản biện như thành viên bình đẳng; sau cùng viết kết luận/Summary cho toàn Hội đồng.

AI khác có thể được thêm hoặc thay thế theo lựa chọn của PO. Không suy ra năng lực chỉ từ tên model; mọi vai trò là yêu cầu nhiệm vụ, không phải bảo đảm nội bộ về compute/token.

**Cấu hình extension cần kiểm tra:** nếu dropdown Summarizer hiển thị Cassiopeia (chat.deepseek.com), chọn Cassiopeia cho vòng tổng hợp cuối. Đồng thời phải thêm DeepSeek làm **participant** trong danh sách AI thảo luận. Chỉ chọn DeepSeek làm Summarizer không chứng minh DeepSeek đã tham gia các vòng debate.

## 7. Cấu hình thảo luận và giới hạn extension

Các tên trường dưới đây được ghi nhận từ giao diện mà PO đã mô tả/chụp; chưa có tài liệu nhà phát triển/nguồn công khai xác nhận đầy đủ:

- **Conversation topic:** nội dung khởi tạo phiên. Dùng để đưa vấn đề PO và SRC Discovery Results vào Giai đoạn 1.
- **Rounds:** theo nhãn giao diện, mỗi AI trả lời một lần trong mỗi vòng, sau đó có vòng final summary. Ba vòng là cấu hình khuyến nghị để có Initial Position, Cross-Review và Rebuttal/Revision; cần xác nhận bằng PoC trên phiên thật.
- **Summarizer:** tác nhân viết Summary cuối. Nếu dùng Cassiopeia/DeepSeek thì DeepSeek vẫn phải có mặt trong danh sách participant nếu PO muốn DeepSeek tranh luận.
- **Message to the agents during the conversation / Round in which the message is delivered:** giao diện mô tả đây là thông điệp được gửi trong một vòng đã chọn và chỉ khả dụng khi số vòng từ 3 trở lên. Không mặc định đây là kênh gửi Prompt 2 sau khi phiên đã kết thúc hoặc kênh nạp hàng loạt SRC.
- **Khả năng gửi tiếp sau final summary:** chưa được xác minh. Không ghi trong kiến trúc như một năng lực đã có.

Không suy diễn giới hạn ký tự cứng từ log partial-input của Atlas. Log đã thấy một lần nhận 32.777/36.399 ký tự, nhưng chưa đủ để kết luận 32.777 là hard limit.

## 7A. Phương án thay thế đang thử nghiệm — lên lịch Prompt 2

Để tránh việc AI Conversation bắt đầu debate ngay khi nhận Conversation Topic, có thể thử nạp sẵn Prompt 2 vào **Message to the agents during the conversation** và chọn **Round in which the message is delivered** (ví dụ Round 4 trong cấu hình 6 rounds). Dự kiến Rounds 1–3 là Phase 1, message ở Round 4 kích hoạt Phase 2, Rounds 4–6 tiếp tục debate và DeepSeek tổng hợp cuối.

**Chưa xác minh:** chưa biết message được giao đầu/giữa/cuối vòng, mọi participant có nhận đủ hay không, và history có được giữ đầy đủ hay không. Đây là PoC, không phải luồng chuẩn đã nghiệm thu. Chỉ chuyển sang cách này sau khi hoàn tất [PoC Scheduled Message](scheduled-message-phase2-poc.md). Trong thời gian đó, luồng manual-first tại mục 8 vẫn là fallback an toàn.

## 8. Continuity / Resume Contract

Ưu tiên thứ tự:
1. Nếu extension cho gửi tin nhắn tiếp vào đúng conversation sau khi final summary hoàn tất và các participant vẫn truy cập được lịch sử, gửi Prompt 2 vào cùng conversation.
2. Nếu extension không cho tiếp tục, hoặc participant không được truyền lịch sử, tạo conversation tiếp nối mới. Gói context phải gồm Research ID, Research Contract, toàn bộ SRC Discovery Results cần thiết, transcript đầy đủ Giai đoạn 1, Summary Giai đoạn 1 và Prompt 2 nguyên văn.
3. Không dùng riêng Summary Giai đoạn 1 thay cho transcript khi cần giải quyết bất đồng hoặc truy vết bằng chứng.
4. Đánh dấu rõ đây là CONTINUATION của phiên trước và chỉ ra message/claim đã được thảo luận; không khởi tạo đề tài khác.
5. Nếu không thể giữ đủ transcript hoặc dữ liệu quan trọng, nêu rõ giới hạn và phần còn thiếu trước khi yêu cầu kết luận.

OpenAI lưu ý một bản tóm tắt dùng để bắt đầu chat mới có thể bỏ sót chi tiết; vì vậy gói khôi phục phải giữ transcript và bằng chứng gốc, không chỉ có summary. Xem nguồn OpenAI trong mục 11.

## 9. State machine và trách nhiệm thao tác

| State | Sự kiện vào | Việc cần làm | Điều kiện chuyển |
|---|---|---|---|
| PREPARED | PO đưa vấn đề | Chatbot tạo đồng thời Prompt 1 + Prompt 2 từ cùng Contract | Cả hai prompt sẵn sàng |
| SRC_RUNNING | PO chạy Prompt 1 | Gemini Notebook tìm SRC | Có kết quả hoặc Search Brief |
| SRC_REVIEWED | PO nhận kết quả | PO kiểm tra metadata/URL và dữ liệu được phép chia sẻ | Bộ SRC sẵn sàng |
| COUNCIL_PHASE_1 | PO nạp vấn đề + SRC làm Conversation Topic/context | Hội đồng thảo luận baseline; chưa gửi Prompt 2 | Các vòng và Summary giai đoạn 1 kết thúc |
| CONTINUATION_READY | Giai đoạn 1 kết thúc | PO gửi đúng Prompt 2 đã tạo từ đầu | Prompt 2 được nhận |
| COUNCIL_PHASE_2 | Prompt 2 được nhận | AI đọc lịch sử, dựng Continuity Map và tiếp tục nghiên cứu/debate | Các vòng tiếp nối kết thúc |
| FINAL_SYNTHESIS | Debate giai đoạn 2 hoàn tất | DeepSeek viết Summary cuối | Summary có đủ dissent/evidence |
| PO_DECISION | PO nhận Summary | PO approve/reject/defer và xác định bước tiếp theo | Quyết định của con người |

Không tự chuyển state chỉ vì extension báo gửi thành công; kiểm tra participant/room đã nhận nội dung cần thiết.

## 10. Kiểm thử PoC và tiêu chí nghiệm thu

| ID | Kiểm thử | Kết quả mong đợi |
|---|---|---|
| POC-01 | Tạo hai prompt từ một PO brief | Cùng Research ID, cùng vấn đề/phạm vi; đúng 2 prompt |
| POC-02 | Tạo Prompt 2 trước khi có SRC | Không chứa kết quả, nguồn hoặc kết luận giả định |
| POC-03 | Mở Giai đoạn 1 bằng Conversation Topic + SRC | AI nhận đúng vấn đề và SRC; Prompt 2 chưa được gửi |
| POC-04 | Cấu hình Hội đồng 3 thành viên | ChatGPT, Gemini, DeepSeek đều có lượt thảo luận |
| POC-05 | Cấu hình Summarizer | Cassiopeia/DeepSeek viết final summary; xác nhận nó cũng là participant |
| POC-06 | Gửi Prompt 2 sau khi Giai đoạn 1 kết thúc | AI đọc được transcript và nêu đúng các phát hiện/bất đồng đã có |
| POC-07 | Đánh giá tính tiếp nối | Không lặp lại toàn bộ giai đoạn 1; tập trung gap, evidence và phản biện còn mở |
| POC-08 | Hết khả năng tiếp tục cùng conversation | Continuation Session nhận đủ transcript + SRC + Prompt 2, không dựa riêng vào summary |
| POC-09 | Payload dài/partial input/timeout | Phát hiện thiếu/trùng; dừng gửi tiếp và retry có kiểm soát |
| POC-10 | DeepSeek final report | Có nguồn, độ tin cậy, đồng thuận, bất đồng, trade-off và PO decisions |

**Chưa nghiệm thu tự động** cho đến khi POC-03, POC-06 và POC-08 được chạy thực tế trên extension đang dùng.

## 11. Nguồn và mức độ chắc chắn

1. Google Workspace Updates, **“NotebookLM is now Gemini Notebook”**, 2026-07-16. Google xác nhận đổi tên sản phẩm; vẫn là sản phẩm độc lập tập trung vào nghiên cứu: https://workspaceupdates.googleblog.com/2026/07/notebooklm-now-gemini-notebook.html
2. Google Help, **“Add or discover new sources for your notebook”**, truy cập 2026-12-01. Tài liệu mô tả cách tìm/nhập nguồn và các giới hạn của nội dung được nhập; search-result metadata/summary không thay cho việc mở tài liệu gốc: https://support.google.com/gemininotebook/answer/16215270
3. OpenAI Help Center, **“Why does ChatGPT say ‘Context window full’ or ‘Chat memory full’?”**, cập nhật 2026-12-01. Hướng dẫn cho biết bản tóm tắt dùng để tiếp tục chat mới có thể bỏ sót chi tiết: https://help.openai.com/en/articles/20001639-why-does-chatgpt-say-context-window-full-or-chat-memory-full

**Chưa xác minh qua nguồn công khai:** hành vi chính xác của AI Conversation extension khi tiếp tục sau final summary, việc toàn bộ transcript có được cấp cho mọi participant, giới hạn payload, cách Summarizer tách khỏi participant, và semantics của Message-to-agents. Những điểm này là điều kiện PoC, không phải tính năng đã triển khai.

## 12. Ngoài phạm vi

- Không tạo code, extension, browser automation hoặc agent runtime trong thay đổi tài liệu này.
- Không tạo API key, bật billing, dùng credential, lấy cookie/session hoặc tự động hóa đăng nhập.
- Không đưa transcript riêng tư, dữ liệu nhạy cảm hoặc nội dung chưa được phép công bố lên repository.
- Không tự quyết định kiến trúc triển khai hoặc thay mặt PO phê duyệt kết luận.

## 13. Tài liệu liên quan

- [Đặc tả luồng nghiên cứu Tầng 1–2](../../architecture/tiers/tier-1-2-research-council-workflow.md)
- [Đặc tả Tầng 2 — AI Conversation](../../architecture/tiers/tier-2-ai-conversation.md)
- [Prompt 2 Continuation — đặc tả cho chatbot tạo prompt](../prompts/AI_ADVISORY_COUNCIL_CONTINUATION_PROMPT_SPEC.md)
- [Runbook Ban tham mưu](../../operations/ai-coordination/QUY_TRINH_BAN_THAM_MUU.md)
- [Hướng dẫn sử dụng](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md)
