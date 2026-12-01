# PoC — Lên lịch Prompt 2 bằng Message to the agents during the conversation

**Ngày:** 2026-12-01  
**Trạng thái:** Phương án thử nghiệm; chưa được xác minh trên phiên AI Conversation thực tế. Không thay thế luồng chuẩn cho đến khi PoC đạt.

## 1. Mục tiêu

Tránh việc AI Conversation tự động bắt đầu thảo luận ngay khi PO nhập Conversation Topic/SRC, khiến PO khó gửi Prompt 2 thủ công đúng thời điểm sau Giai đoạn 1.

Ý tưởng: nạp sẵn Prompt 2 vào trường **Message to the agents during the conversation** và chọn **Round in which the message is delivered** là vòng bắt đầu Giai đoạn 2. Khi đó PO chỉ khởi chạy một phiên; Prompt 2 được dự kiến gửi theo lịch trong lúc phiên đang diễn ra thay vì phải gửi thủ công sau khi Giai đoạn 1 kết thúc.

Đây chỉ là cách tận dụng trường UI đã được PO quan sát. Chưa có xác nhận độc lập về thời điểm giao message, thứ tự trong vòng, hay cách mỗi participant nhận message.

## 2. Cấu hình thử nghiệm đề xuất

Ví dụ cấu hình để kiểm tra:

- **Rounds:** 6 (mỗi AI được dự kiến có 6 lượt; cần xác nhận semantics thực tế).
- **Conversation topic:** Research ID + PO problem + Project Context + toàn bộ SRC Discovery Results. Nêu rõ Giai đoạn 1 diễn ra trước và chỉ yêu cầu baseline discussion.
- **Message to the agents during the conversation:** dán nguyên văn Prompt 2 đã được tạo cùng Prompt 1.
- **Round in which the message is delivered:** chọn Round 4.
- **Participants:** ChatGPT, Gemini (Gehihi), DeepSeek.
- **Summarizer:** Cassiopeia/DeepSeek, đồng thời DeepSeek phải có mặt trong participant list.

Dự kiến phân pha:
- Rounds 1–3: Giai đoạn 1 — initial positions, cross-review, rebuttal/revision trên cơ sở SRC.
- Tại Round 4: Prompt 2 được gửi theo cấu hình UI; đây là điểm chuyển pha dự kiến.
- Rounds 4–6: Giai đoạn 2 — đọc lịch sử đã có, lập Continuity Map, đào sâu các gap, kiểm chứng và phản biện còn mở.
- Final summary: DeepSeek tổng hợp kết quả cả hai giai đoạn.

Số vòng và mốc Round 4 chỉ là cấu hình PoC, không phải giá trị bắt buộc cho mọi đề tài. Nếu extension giao message ở thời điểm khác (ví dụ cuối Round 4 thay vì đầu Round 4), phải điều chỉnh cách phân pha theo hành vi đã quan sát.

## 3. Yêu cầu đối với Prompt 2 khi dùng theo lịch

Prompt 2 vẫn được tạo từ đầu cùng Prompt 1 và cùng Research Contract. Khi được giao, nó phải:

1. Nhận diện đây là **PHASE TRANSITION: PHASE 1 → PHASE 2**, không phải yêu cầu mở phiên mới.
2. Đọc toàn bộ lịch sử và SRC thực sự hiện diện trong context mà participant nhận được.
3. Tóm tắt ngắn Continuity Map: findings, evidence, claims, challenges, consensus, dissent, tentative conclusions và open questions.
4. Không lặp lại nghiên cứu/luận điểm đã hoàn tất, trừ khi cần kiểm tra hoặc sửa sai.
5. Tập trung vào gap, nguồn yếu, mâu thuẫn, giả định, phản ví dụ, trade-offs và điều kiện thay đổi kết luận.
6. Phân vai: ChatGPT Lead Deep Analyst; Gemini Independent Researcher/Challenger; DeepSeek tiếp tục debate và đảm nhiệm final synthesis.
7. Nếu participant không nhận được lịch sử hoặc SRC đầy đủ, phải nêu rõ phần thiếu; không giả vờ có context.

Prompt 2 không được chứa kết quả SRC hay transcript giả định. Việc đặt lịch gửi không thay đổi nguyên tắc này.

## 4. PoC tối thiểu

Không thử ngay trên một nghiên cứu lớn. Tạo một phiên kiểm thử ít rủi ro với dữ liệu ngắn, có dấu hiệu nhận biết rõ.

| ID | Kiểm thử | Tiêu chí đạt |
|---|---|---|
| SCHED-01 | Đặt Message ở Round 2 trong phiên 3 rounds | Xác định được message có thực sự được giao ở Round 2 hay không |
| SCHED-02 | Nội dung message dùng mã duy nhất, ví dụ PHASE_SWITCH_TEST_204 | Tất cả participant cần thiết đều nhận đúng, không mất hoặc nhân đôi |
| SCHED-03 | Quan sát thứ tự giao message | Biết message được giao đầu vòng, giữa vòng hay cuối vòng |
| SCHED-04 | Kiểm tra context tại thời điểm nhận | Participant có thể nêu đúng ít nhất một luận điểm và một bất đồng từ vòng trước |
| SCHED-05 | Kiểm tra chuyển pha | Participant hiểu message là lệnh tiếp tục, không reset hoặc giới thiệu lại |
| SCHED-06 | Kiểm tra Summarizer | DeepSeek vừa tham gia debate vừa tạo final summary |
| SCHED-07 | Kiểm tra số vòng | Có đủ lượt sau thời điểm chuyển pha cho Phase 2; không bị final summary cắt ngang |
| SCHED-08 | Kiểm tra failure/partial delivery | Phát hiện participant nào không nhận message/context và dừng kết luận khi thiếu |

### Cách chạy PoC

1. Dùng một Conversation Topic ngắn có hai luận điểm và một bất đồng rõ ràng.
2. Cấu hình 3 rounds, đặt message thử nghiệm ở Round 2.
3. Message yêu cầu participant xác nhận họ đã nhận lệnh chuyển pha, trích đúng một luận điểm và một bất đồng từ Round 1, rồi tiếp tục xử lý một câu hỏi mới.
4. Ghi lại transcript và quan sát chính xác thời điểm message xuất hiện.
5. Chỉ khi SCHED-01 đến SCHED-08 đạt mới thử cấu hình 6 rounds với Prompt 2 đầy đủ, giao ở Round 4.

## 5. Tiêu chí quyết định

**Được nâng thành luồng vận hành khuyến nghị** khi chứng minh được:
- Message được giao đúng vòng đã chọn và không bị gửi ngay từ đầu.
- Các participant đều nhận được Prompt 2.
- Message đến sau khi Phase 1 đã có đủ nội dung cần kế thừa.
- Participant nhận được lịch sử cần thiết.
- Vẫn còn đủ rounds để thực hiện Phase 2.
- Final summary chỉ chạy sau khi Phase 2 kết thúc.

**Không đạt / chưa rõ:** tiếp tục dùng quy trình manual-first hiện tại: chạy Phase 1, chờ kết thúc, sau đó gửi Prompt 2 thủ công vào cùng conversation nếu có thể; nếu không, dùng Continuation Packet chứa Research Contract, SRC, transcript đầy đủ, summary và Prompt 2.

## 6. Rủi ro và giới hạn

- Tên trường UI không chứng minh semantics thực tế. Không khẳng định message được giao ở đầu vòng nếu chưa quan sát.
- Không mặc định mọi AI nhận cùng context hoặc toàn bộ transcript.
- Nếu Message được gửi nhưng extension không cho các AI phản hồi sau đó, số vòng có thể không đủ cho Phase 2.
- Cấu hình 6 rounds có thể làm tăng thời gian, token hoặc nguy cơ payload/context bị cắt; không mặc định là tối ưu.
- Không đưa transcript riêng tư, secrets hoặc dữ liệu chưa được phép chia sẻ vào phiên PoC.

## 7. Liên kết

- [Thiết kế tổng thể luồng hai prompt](two-prompt-council-pipeline.md)
- [Đặc tả tạo Prompt 2](../prompts/AI_ADVISORY_COUNCIL_CONTINUATION_PROMPT_SPEC.md)
- [Hướng dẫn vận hành](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md)
