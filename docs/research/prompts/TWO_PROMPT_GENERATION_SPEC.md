# Chuẩn sinh đúng hai prompt — NotebookLM + AI Conversation

**Nguồn chuẩn:** chatbot Tầng 1–2 · **Quy tắc:** [AI Rulebook](../../governance/AI_RULEBOOK.md) · [Writing Standard](../../governance/writing-standard.md).

## 1. Đầu ra và trình tự

Mỗi vấn đề tạo **đúng hai prompt cùng lúc**, cùng Research ID và Research Contract:
1. **P1 — NotebookLM SRC Evidence Discovery:** tìm nguồn và trích xuất bằng chứng.
2. **P2 — AI Council Debate & Evidence Review:** mở hội đồng trong AI Conversation.

Chạy P1 trước. Sau khi PO kiểm tra SRC Evidence Pack, dùng P2 ở Conversation Topic và đặt toàn bộ SRC Evidence Pack vào Message to agents. Không tạo Prompt 3, Research Command thứ hai hoặc Council Handoff.

## 2. P1 — NotebookLM: Research Evidence Assistant

NotebookLM chỉ làm nhiệm vụ nghiên cứu dựa trên nguồn, không phải hội đồng cố vấn hoặc người quyết định kiến trúc.

- **Source Discovery:** ưu tiên nguồn sơ cấp/chính thức: documentation, specifications, standards, API/SDK docs, changelog/release notes, repository chính chủ và nghiên cứu gốc; bổ sung nguồn thứ cấp uy tín khi cần.
- **Evidence Extraction:** trích xuất nội dung nguồn thực sự xác nhận, điều kiện, capability, version/status, giới hạn và trade-off; ghi vị trí trích dẫn/trang/heading nếu có.
- **Claim–Source Mapping:** ánh xạ câu hỏi/claim → nguồn → bằng chứng hỗ trợ/phản bác/giới hạn → nội dung nguồn chưa chứng minh.
- **Conflict & Gap Detection:** phát hiện nguồn mâu thuẫn, khác phiên bản/thời điểm/phạm vi, claim chưa đủ bằng chứng và truy vấn/domain cần tìm tiếp.
- Không viết executive conclusion, proposal, ranking, lựa chọn kiến trúc hoặc recommendation cuối; không suy luận của mình thành nội dung nguồn; không ép các nguồn thành một kết luận thống nhất.

**Đầu ra duy nhất: SRC Evidence Pack**
A. Source Register: tên, tổ chức/tác giả, loại nguồn, URL trực tiếp, ngày/version/status, sơ cấp/thứ cấp, lý do liên quan.  
B. Claim–Evidence Map: câu hỏi/claim, nguồn, bằng chứng hỗ trợ/phản bác/giới hạn, vị trí trích dẫn và điều nguồn chưa chứng minh.  
C. Conflicts & Gaps: nguồn mâu thuẫn/khác version hoặc phạm vi, câu hỏi còn thiếu, search query/domain đề xuất.  
D. Handoff Notes: tối đa 5 câu hỏi/bằng chứng đáng để hội đồng kiểm tra; không kết luận thay hội đồng.

Không bịa nguồn, URL, quote, ngày, version hoặc capability. Ghi rõ khi không truy cập/xác minh được. PO kiểm tra nguồn và nội dung trước khi chuyển sang AI Conversation.

### Ngưỡng P1

- Ngưỡng vận hành nội bộ: 3.200 ký tự; mục tiêu 2.500–2.700 để chừa 15–20% an toàn.
- Đây là kinh nghiệm thử nghiệm của PO, không phải giới hạn chính thức của Google.
- Ưu tiên claim quan trọng và nguồn có giá trị; bỏ diễn giải lặp, không bỏ metadata/evidence thiết yếu. Đếm ký tự trước khi xuất prompt.

## 3. P2 — AI Conversation: Council Debate & Evidence Review

P2 được tạo cùng P1 nhưng chỉ dùng sau khi P1 hoàn tất. P2 đặt trong **Conversation Topic**; không đặt SRC Evidence Pack ở trường này.

P2 phải truyền đủ vấn đề PO, mục tiêu, scope, context cần thiết, tiêu chí thành công, vai trò và quy tắc debate; yêu cầu hội đồng:
- **Round 1–2 — Independent Position & Cross-Review:** hình thành nhận định, phân tích và phản biện độc lập dựa trên vấn đề/context; không giả định hoặc tự bịa nội dung SRC sẽ nhận sau.
- **Round 3 — Evidence Review:** nhận SRC Evidence Pack từ trường Message to agents; kiểm tra xuất xứ, ngày/version/status, phạm vi và vị trí bằng chứng; đối chiếu từng claim, xác định supported/contradicted/limited/unverified.
- **Round 4 — Rebuttal & Revision:** trả lời phản biện mạnh nhất; sửa, bổ sung hoặc giữ nhận định có căn cứ; giữ bất đồng chưa giải quyết, không ép đồng thuận.
- **Final Summary Round:** Gemini Web tổng hợp toàn bộ kết quả; Summarizer không tham gia bốn round debate.

### Vai trò hiện tại

- **ChatGPT — Lead Analyst:** phân tích sâu, logic, giả định, kiến trúc, trade-off và rủi ro.
- **DeepSeek — Critical Reviewer:** tìm lỗ hổng, phản ví dụ, mâu thuẫn và điểm thiếu căn cứ.
- **Grok — Independent Challenger:** lập trường độc lập, thách thức đồng thuận, đề xuất phương án khác.
- **Qwen — Technical Reviewer:** tính khả thi kỹ thuật, chi tiết triển khai, giới hạn và điều kiện vận hành.
- **Gemini Web — Final Summarizer:** chỉ tổng hợp ở Final Summary Round; không là participant debate.
- **NotebookLM:** chỉ thực hiện P1; không đồng nhất với Gemini Web Summarizer.

### Cấu hình UI đã thống nhất

- Rounds = **4**: mỗi AI trả lời một lượt trong mỗi round, **cộng một Final Summary Round riêng**.
- Message to agents = toàn bộ SRC Evidence Pack đã được PO kiểm tra.
- Round in which the message is delivered = **3**: UI mô tả message được gửi cho tất cả agents ở đầu round đã chọn.
- Conversation Topic = P2.
- Participants = ChatGPT, DeepSeek, Grok, Qwen.
- Summarizer = Gemini Web.

Message to agents phải được điền trước khi bắt đầu cuộc họp; không giả định có thể sửa hoặc chèn thêm nội dung tùy ý sau khi phiên đã chạy. UI label không tự chứng minh delivery/history/payload đã hoạt động đúng; cần PoC.

## 4. Bằng chứng, tổng hợp và quyết định

Mọi AI phải phân biệt FACT, SRC-SUPPORTED, INFERENCE, ASSUMPTION, UNVERIFIED và RECOMMENDATION; claim quan trọng gắn evidence cụ thể; không khẳng định quá nguồn. Hội đồng có thể bác bỏ hoặc giữ nhận định ban đầu nếu lập luận và bằng chứng cho phép. Majority vote không thay evidence.

Gemini Summary phải nêu kết luận, căn cứ/SRC, đóng góp từng participant, consensus/dissent, claim đã thay đổi và lý do, trade-off, confidence, risk, open issues, PoC và quyết định cần PO. Summary là đề xuất; PO quyết định cuối cùng.

## 5. Kiểm tra trước khi xuất

- Đúng hai prompt, cùng Research ID/Contract; không có command/handoff/P3.
- P1 chỉ tạo SRC Evidence Pack, không tự kết luận hoặc chọn phương án.
- P1 ≤ 3.200 ký tự; mục tiêu 2.500–2.700.
- P2 là Council Debate & Evidence Review, không phải continuation sau phase 1.
- P2 đặt ở Conversation Topic; P1 result đặt ở Message to agents, delivery Round 3.
- Rounds = 4 cộng Final Summary Round; Gemini chỉ tổng hợp cuối.
- Bảo toàn evidence, dissent, giới hạn và các điểm chưa xác minh.
