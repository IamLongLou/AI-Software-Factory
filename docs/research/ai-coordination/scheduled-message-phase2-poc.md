# LEGACY PoC — Scheduled Prompt 2 Continuation

**Trạng thái:** Đã superseded bởi [Scheduled SRC Evidence Pack PoC](scheduled-src-evidence-message-poc.md). Chỉ giữ để truy vết thiết kế continuation cũ; không dùng làm workflow hiện hành.

## 1. Giả thuyết

Đặt P2 vào **Message to the agents during the conversation**, chọn **Round in which the message is delivered** để chuyển từ phase 1 sang phase 2 mà không cần gửi thủ công.

Chưa xác minh timing, thứ tự giao, participant nhận và history visibility. Không coi là capability đã có.

## 2. Cấu hình thử

| Trường | Giá trị PoC |
|---|---|
| Rounds | 6 |
| Conversation Topic | Research ID + PO problem + context + SRC |
| Message to agents | P2 nguyên văn, tạo cùng P1 |
| Delivery round | Round 4 |
| Participants | ChatGPT, Gemini/Gehihi, DeepSeek |
| Summarizer | Cassiopeia/DeepSeek; DeepSeek vẫn phải là participant |

Dự kiến Rounds 1–3 là phase 1; message Round 4 kích hoạt phase 2; Rounds 4–6 tiếp tục; final summary sau phase 2. Đây chỉ là giả thuyết, phải điều chỉnh theo hành vi quan sát.

## 3. Yêu cầu với P2

Khi nhận, P2 phải nhận diện phase transition, đọc history/SRC thực tế, lập Continuity Map ngắn, tiếp tục gap/rebuttal/verification và không reset. Nếu thiếu history/SRC, nêu rõ phần thiếu; không giả vờ có context.

## 4. PoC tối thiểu

Dùng topic ngắn, có hai luận điểm và một bất đồng; thử message có mã nhận diện duy nhất.

| ID | Kiểm chứng | Điều kiện đạt |
|---|---|---|
| SCHED-01 | Chọn delivery Round 2 trong phiên 3 rounds | Xác định đúng message có được giao ở Round 2 |
| SCHED-02 | Mã message duy nhất | Participant cần thiết nhận đúng, không mất/nhân đôi |
| SCHED-03 | Timing | Xác định message đến đầu/giữa/cuối vòng |
| SCHED-04 | History visibility | Participant nêu đúng luận điểm và dissent từ vòng trước |
| SCHED-05 | Phase transition | Hiểu P2 là continue, không reset |
| SCHED-06 | Summarizer | DeepSeek vừa debate vừa tổng hợp |
| SCHED-07 | Số lượt | Phase 2 đủ rounds; final summary không chạy sớm |
| SCHED-08 | Partial/failure | Phát hiện participant thiếu message/context và dừng kết luận |

**Cách chạy:** thử 3 rounds, giao message ở Round 2; quan sát transcript/timing; chỉ khi SCHED-01..08 đạt mới thử 6 rounds + P2 đầy đủ ở Round 4.

## 5. Gate quyết định

Chỉ nâng thành phương án khuyến nghị khi:
- Message giao đúng vòng, đúng participant và không gửi ngay từ đầu.
- Phase 1 đã có nội dung để kế thừa; history đầy đủ.
- Phase 2 còn đủ lượt và final summary chạy sau cùng.

Nếu chưa đạt, tiếp tục manual-first: hoàn tất phase 1 rồi gửi P2; nếu không thể resume thì dùng Continuation Packet gồm Contract, SRC, transcript, summary và P2.

## 6. Rủi ro

UI label không chứng minh semantics; participant có thể nhận context khác nhau; cấu hình nhiều rounds tăng thời gian/payload; message có thể giao muộn hoặc cắt phase 2. Không dùng dữ liệu riêng/secret trong PoC.

**Liên quan:** [Pipeline hai prompt](two-prompt-council-pipeline.md) · [P2 Spec](../prompts/AI_ADVISORY_COUNCIL_CONTINUATION_PROMPT_SPEC.md) · [Hướng dẫn PO](../../operations/ai-coordination/HUONG_DAN_SU_DUNG_LUONG_NGHIEN_CUU.md).