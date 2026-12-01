# PROMPT 2 — AI ADVISORY COUNCIL
## Đề tài: Tái thiết kế Tầng 3 trong kiến trúc AI Software Factory

**Phiên bản:** Làm mới từ đầu — 2026-12-01  
**Phạm vi:** Nghiên cứu kiến trúc và phản biện; không triển khai code hoặc sửa repository.  
> **Tài liệu lịch sử/task-specific — không dùng làm mẫu vận hành hiện hành.** Prompt này được soạn theo luồng cũ (gửi Prompt 2 rồi mới chuyển SRC). Quy trình hiện tại yêu cầu chuyển vấn đề + SRC để chạy Giai đoạn 1 trước, chỉ gửi Prompt 2 sau khi Giai đoạn 1 kết thúc. Prompt cho vấn đề mới phải tuân theo [TWO_PROMPT_GENERATION_SPEC.md](TWO_PROMPT_GENERATION_SPEC.md); giữ file này để truy vết nội dung phiên cũ.

**Lưu ý:** Prompt 1 dành cho NotebookLM SRC Discovery đã có sẵn. Giữ nguyên Prompt 1, không viết lại, rút gọn, mở rộng hay thay đổi cấu trúc của Prompt 1. Tài liệu này chỉ là Prompt 2.

## 0. Quy tắc tiếp nhận nội dung nhiều phần — bắt buộc

Vì việc chuyển nội dung qua Extension có thể bị cắt hoặc timeout, Product Owner (PO) sẽ gửi Prompt 2 và kết quả SRC Discovery theo nhiều tin nhắn được đánh số. Đây vẫn là **một Prompt 2 và một bộ SRC Discovery duy nhất**, không phải các prompt hoặc giai đoạn nghiên cứu bổ sung.

1. PO gửi các phần Prompt 2 theo thứ tự, có nhãn `PROMPT 2 — PHẦN x/N`.
2. Sau khi gửi xong Prompt 2, PO gửi toàn bộ kết quả NotebookLM nguyên văn theo thứ tự, có nhãn `SRC DISCOVERY — PHẦN x/N`.
3. Mỗi phần phải được tiếp nhận như một phần của cùng tài liệu logic. Không tự ý viết lại, tóm tắt, chuẩn hóa, sửa lỗi chính tả, bỏ bảng, URL, metadata hoặc nội dung trùng lặp trong dữ liệu nguồn.
4. Sau mỗi phần, chỉ xác nhận đã nhận đúng phần đó, ví dụ: `ĐÃ NHẬN: PROMPT 2 — PHẦN 1/4` hoặc `ĐÃ NHẬN: SRC DISCOVERY — PHẦN 2/3`. Không bắt đầu phân tích, nêu nhận định sơ bộ, tranh biện hay tổng hợp khi PO chưa phát tín hiệu bắt đầu.
5. Theo dõi số phần đã nhận. Nếu thiếu số thứ tự, sai thứ tự, trùng phần, nội dung bị cắt hoặc không đọc được, nêu chính xác phần có vấn đề và yêu cầu PO gửi lại phần đó. Không tự suy đoán hoặc lấp phần thiếu.
6. Chỉ bắt đầu nghiên cứu khi PO gửi đúng tín hiệu: **ĐÃ GỬI ĐỦ — BẮT ĐẦU NGHIÊN CỨU**. Đây là tín hiệu điều khiển việc bắt đầu, không phải Prompt thứ ba.
7. Nếu PO chưa gửi tín hiệu trên, tiếp tục ở trạng thái tiếp nhận. Nếu nền tảng không giữ đủ context hoặc không còn truy cập được các phần đã nhận, phải báo rõ và yêu cầu PO cung cấp lại; không giả vờ còn đầy đủ dữ liệu.

Prompt 2 có thể được gửi nguyên một tin nhắn hoặc chia thành các phần. Nếu chia, hãy giữ nguyên thứ tự các mục và nội dung; không tạo prompt trung gian. SRC Discovery Results được gửi thành các tin nhắn tiếp theo, **không cần dán chung trong cùng tin nhắn với Prompt 2**. Tuy nhiên, phần chỉ dẫn Prompt 2 vẫn phải kết thúc bằng chính xác câu quy định ở cuối tài liệu này.

## 1. Vai trò Hội đồng

Đây là phiên nghiên cứu kiến trúc và phản biện chuyên sâu, không phải phiên triển khai code hay chỉnh sửa repository.

- **ChatGPT — Lead Deep Analyst:** phân tích kiến trúc sâu, tìm xung đột chức năng, phản ví dụ, trường hợp biên, rủi ro dài hạn, kiểm tra giả định và chất vấn phương án chưa thuyết phục.
- **DeepSeek — Lead Synthesizer:** tham gia phân tích và tranh biện như các thành viên khác; sau cùng tổng hợp toàn bộ phiên, giữ lại cả bất đồng và điều kiện áp dụng.
- **Gemini và các AI participant khác:** nghiên cứu độc lập, kiểm tra nguồn, phản biện và đề xuất phương án thay thế.

Không dùng biểu quyết đa số thay cho bằng chứng. Product Owner là người quyết định cuối cùng. Mọi participant phải có lập trường độc lập trước khi đọc hoặc phản biện kết luận của người khác.

## 2. Bối cảnh và baseline cần xác minh

Repository chuẩn: https://github.com/IamLongLou/AI-Software-Factory

Trước khi phân tích, đọc tài liệu trên branch `main` tại thời điểm nghiên cứu. Ưu tiên:

- `AI_CONTEXT.md`
- `docs/architecture/factory-architecture.md`
- `docs/architecture/tiers/tier-5/architecture.md`
- `docs/architecture/tiers/tier-5/organization-and-departments.md`
- `docs/architecture/tiers/tier-2-ai-conversation.md`
- `docs/operations/operating-model.md`
- `docs/operations/factory-state.md`
- `docs/operations/ai-coordination/memory/APPROVED_DECISIONS.md`
- `docs/operations/ai-coordination/handoff/README.md`
- `docs/operations/ai-coordination/handoff/templates/AI_STUDIO_BUILD_PROMPT.md`
- `docs/research/tooling-landscape.md`
- Các tài liệu liên quan của project mẫu, đặc biệt `projects/telegram-auto-backup/`, nếu dùng làm case kiểm tra.

Nếu tài liệu mâu thuẫn, phải xác định trạng thái và hiệu lực của quyết định, chỉ ra tài liệu nào có thể đã lỗi thời; không âm thầm chọn một đoạn thuận tiện làm căn cứ. Phân biệt rõ quyết định đã được PO duyệt, đề xuất, PoC, trạng thái đã xác minh và năng lực chưa triển khai.

**Ranh giới kiến trúc hiện tại cần đối chiếu lại với nguồn:**

- **Tầng 1 — Idea & SRC Research:** hình thành ý tưởng và chuẩn bị nguồn nghiên cứu.
- **Tầng 2 — AI Advisory Council:** phân tích, tranh biện, duyệt Product Brief và quyết định.
- **Tầng 3 — Builder:** hiện định hướng Google AI Studio Build tạo scaffold, prototype hoặc initial source khi hữu ích; Builder là tùy chọn.
- **Tầng 4 — Local AI Engineering / Factory Platform Enablement:** chuẩn bị, cài đặt, cấu hình, bảo mật và kiểm chứng môi trường/nền tảng để Tầng 5 hoạt động; không làm backlog, không sửa bug và không phát triển sản phẩm.
- **Tầng 5 — AI Agent Organization & SDLC Execution:** Paperclip quản lý tổ chức/Agent; LangGraph điều phối workflow; Agent Workforce thực hiện công việc qua Runtime/AI Access; QA/Quality Gates kiểm soát chất lượng; Product Delivery thực hiện acceptance, release readiness và handover.

**Các điểm baseline cần xác minh, không được giả định là đã vận hành:**

- Paperclip đã được chọn về mặt kiến trúc làm Organization Control Plane.
- LangGraph đã được chọn về mặt kiến trúc làm Workflow & Agent Orchestration.
- Agent Runtime, Provider/Model, Integration Bridge, Gateway/Router implementation và SDLC workflow chi tiết còn cần xác minh/PoC hoặc quyết định.
- Tầng 4 chỉ chuẩn bị nền tảng, không phát triển sản phẩm.
- Tầng 5 có thể nhận Product Intake từ kết quả Tầng 2/GitHub và Builder Artifact tùy chọn từ Tầng 3.
- Tầng 5 chưa được chứng minh là đã triển khai hoàn chỉnh. Không suy ra rằng Agent/workflow đã hoạt động chỉ từ tài liệu kiến trúc.

## 3. Vấn đề Product Owner muốn giải quyết

Trả lời trực diện các câu hỏi:

1. Tầng 3 hiện có đang chồng lấn hoặc giẫm lên trách nhiệm của Tầng 5 không?
2. Khi Tầng 5 có nhiều model, Agent chuyên môn, Runtime và workflow SDLC, Tầng 3 còn cần tồn tại không?
3. Có nên biến Tầng 3 thành một nhánh ngang hàng với Tầng 4 không?
4. Có nên phát triển Tầng 3 thành quy trình xây dựng phần mềm hoàn chỉnh, tận dụng Google AI Studio Build từ Product Brief đến artifact có thể kiểm tra, thay vì chỉ tạo scaffold/prototype?
5. Hay Google AI Studio Build nên là một công cụ/capability mà Tầng 5 có thể gọi khi phù hợp?
6. Khi Tầng 4 hoàn thành và Tầng 5 sẵn sàng, Tầng 3 nên còn vai trò gì?
7. Làm thế nào khai thác tối đa AI Studio mà không tạo thêm tầng dư thừa, hai SDLC owner hoặc vendor lock-in không cần thiết?

## 4. Yêu cầu nghiên cứu Google AI Studio Build

Nghiên cứu tình trạng thực tế mới nhất tại thời điểm thực hiện; ghi ngày truy cập và ưu tiên tài liệu chính thức của Google. Không chỉ dựa vào mô tả marketing.

Các điểm phải kiểm chứng:

- Build mode hiện tạo và chỉnh sửa được loại ứng dụng nào.
- Năng lực full-stack: frontend, backend, database, authentication, API và tích hợp dịch vụ.
- Antigravity Agent trong AI Studio: context awareness, quản lý nhiều file, thực thi và xác minh thay đổi. Phân biệt agent harness trong AI Studio với toàn bộ sản phẩm Google Antigravity.
- Xây dựng, preview, sửa trực tiếp source, annotation và phát triển qua nhiều vòng.
- GitHub import, đồng bộ hai chiều, xử lý conflict, commit, phối hợp IDE và nhóm phát triển.
- Export source, triển khai, hosting, secrets, logging, testing và những gì phải làm bên ngoài AI Studio.
- Phạm vi native Android; giới hạn với desktop, backend riêng, Java, Electron, Python, CLI và các loại ứng dụng khác.
- Quota, chi phí, quyền sở hữu mã nguồn, bảo mật, dữ liệu và mức phụ thuộc hệ sinh thái Google.
- Các giai đoạn SDLC AI Studio hỗ trợ trực tiếp, hỗ trợ một phần hoặc không đảm nhiệm.

Không đánh đồng:

- Google AI Studio Build với Google Antigravity IDE.
- AI Studio Build với một Agent Runtime tổng quát.
- GitHub two-way sync với quản lý đầy đủ Issues, PR, code review, CI/CD và release governance.
- Preview với build/test thực tế.
- Ứng dụng chạy được với sản phẩm đã qua quality gates và sẵn sàng phát hành.
- Khả năng được tài liệu mô tả với khả năng đã được PoC xác minh trong Factory.

Nguồn bắt đầu để xác minh (không giới hạn ở các nguồn này):

- https://aistudio.google.com/docs/aistudio-build-mode
- https://blog.google/innovation-and-ai/technology/developers-tools/full-stack-vibe-coding-google-ai-studio/
- https://github.com/paperclipai/paperclip
- https://docs.langchain.com/oss/

## 5. Các mô hình kiến trúc bắt buộc phải so sánh

Không mặc định một phương án là đúng. Nghiên cứu ít nhất năm phương án:

**A — Giữ Tầng 3 như Builder độc lập**

Tầng 3 chuyên tạo prototype, scaffold, MVP hoặc ứng dụng ban đầu bằng Google AI Studio và công cụ tương đương. Tầng 5 nhận artifact để tiếp tục xử lý khi cần.

**B — Tầng 3 và Tầng 4 là hai nhánh song song**

- Tầng 3 là Product Build Track: xây dựng sản phẩm bằng AI Studio và công cụ Builder/Coding phù hợp.
- Tầng 4 là Factory Platform Readiness Track: chuẩn bị nền tảng, runtime, bảo mật, môi trường và hạ tầng cho Tầng 5.
- Hai nhánh có nhiệm vụ riêng, không chặn công việc của nhau một cách máy móc.
- Khi Product Intake và Operational Readiness đạt điều kiện, Tầng 5 tiếp nhận và vận hành theo SDLC được duyệt.

Đánh giá liệu cách tổ chức này hợp lý hơn mô hình năm tầng tuần tự hay không.

**C — Mở rộng Tầng 3 thành AI Product Engineering**

Tầng 3 dùng AI Studio Build làm công cụ chủ lực trong quy trình: Product Brief → Requirements → UX/UI → Architecture → Build → Iteration → Test → Review → GitHub Handoff. Xác định giới hạn trách nhiệm, owner cuối cùng và ranh giới không được lấn sang Tầng 5.

**D — Bỏ Tầng 3 như một tầng riêng**

Giữ Google AI Studio Build như Builder capability/tool mà Agent Workforce hoặc LangGraph workflow của Tầng 5 có thể sử dụng khi phù hợp. Không duy trì một tầng chỉ vì có một công cụ mạnh.

**E — Mô hình lai, phân luồng theo độ phức tạp và mức trưởng thành**

Tầng 3 cung cấp đường xây dựng nhanh, human-led hoặc human-in-the-loop. Tầng 5 nhận dự án/task cần nhiều Agent, điều phối phức tạp, governance và quality gates sâu hơn. Khi Tầng 5 trưởng thành, Tầng 3 có thể trở thành capability/workbench thay vì tầng độc lập.

Có thể đề xuất phương án thứ sáu nếu năm phương án trên chưa bao quát. Mỗi phương án phải có điều kiện áp dụng và chi phí chuyển đổi.

## 6. Những câu hỏi phải phân tích sâu

### A. Ranh giới chức năng

Lập ma trận trách nhiệm cho:

- Requirements và phân tích nghiệp vụ.
- UX/UI và interaction design.
- System architecture và technical design.
- Frontend/backend/database implementation.
- Integration và API.
- Unit/integration/E2E testing.
- Code review và security review.
- Build, CI/CD và deployment.
- Acceptance, release readiness và handover.
- Maintenance, bug fixing và evolution.

Với từng công đoạn, nêu: Tầng 3 có làm không; Tầng 5 có làm không; công cụ nào hỗ trợ; owner cuối cùng là ai; ai kiểm tra độc lập; cổng phê duyệt nào cần có. Không để Tầng 3 và Tầng 5 cùng chịu trách nhiệm cuối.

### B. Tận dụng Google AI Studio trong một quy trình thật

Nếu giữ Tầng 3, hãy thiết kế cách đưa AI Studio vào quy trình có đầu vào, đầu ra, quyền hạn, điều kiện hoàn thành và bàn giao:

- Dùng Product Brief/approved specification làm đầu vào.
- Chuẩn bị context, requirements và architecture trước Build.
- Tổ chức Build, preview, iteration, annotation và code inspection.
- Phối hợp GitHub và IDE bên ngoài.
- Kiểm thử, review độc lập, bảo mật và xác minh artifact.
- Đưa source và evidence vào GitHub.
- Handoff để Tầng 5 tiếp tục mà không mất context.

Chỉ rõ việc nào AI Studio đảm nhiệm trực tiếp, việc nào cần công cụ khác, người kiểm duyệt nào và PO phải duyệt tại đâu.

### C. Tương quan với Tầng 5

Phân biệt ba lớp:

- **Tool/Builder:** ví dụ Google AI Studio Build.
- **Agent Runtime/Execution:** nơi Agent thực sự làm việc.
- **Organization Control Plane/Workflow Orchestration:** Paperclip và LangGraph.

Đánh giá AI Studio phù hợp nhất ở vai trò nào: công cụ độc lập, môi trường phát triển, execution surface do Agent dùng, node/sub-workflow trong LangGraph hay Builder lane riêng. Không giả định có API/adapter trực tiếp với Paperclip/LangGraph nếu chưa có bằng chứng.

### D. Mối quan hệ Tầng 3 và Tầng 4

Đánh giá mô hình hai nhánh:

- Product Build Track — Tầng 3.
- Factory Platform Readiness Track — Tầng 4.

Nêu đầu vào, đầu ra, trạng thái, phụ thuộc và điều kiện hoàn thành của từng nhánh. Có trường hợp sản phẩm do Tầng 3 tạo trước khi Tầng 4 sẵn sàng không? Có trường hợp Tầng 5 nhận thẳng Product Intake từ Tầng 2/GitHub mà không qua Tầng 3 không? Không áp đặt thứ tự tuyến tính nếu hai nhánh độc lập.

### E. Phân luồng theo loại sản phẩm

Đánh giá riêng:

- AI web app/full-stack và web app thông thường.
- Native Android.
- Desktop Windows/macOS/Electron.
- Backend/service/API.
- Java/Python/CLI.
- Repository và kiến trúc đã tồn tại.
- Sản phẩm dài hạn, nhiều module, nhiều Agent và cần bảo trì liên tục.

Xác định khi nào dùng AI Studio, IDE Coding Agent, đi thẳng Tầng 5 hoặc phối hợp công cụ. Có thể dùng Telegram Auto Backup và các sản phẩm đại diện trong repo để kiểm tra thực tế; không suy luận một công cụ phù hợp mọi stack.

## 7. Tiêu chí đánh giá phương án

Đánh giá và giải thích theo các tiêu chí:

1. Khai thác năng lực Google AI Studio.
2. Hỗ trợ end-to-end software development.
3. Tránh chồng lấn với Tầng 5.
4. Phối hợp với Paperclip, LangGraph và Agent Workforce.
5. Độc lập công cụ, khả năng thay thế và tránh vendor lock-in.
6. Hoạt động với nhiều loại stack/project.
7. Chất lượng code, test, security và khả năng bảo trì.
8. GitHub integration, source control và traceability.
9. Chi phí, quota, tốc độ và hiệu suất thực tế.
10. Độ phức tạp kiến trúc và chi phí vận hành.
11. Chuyển từ human-led hiện tại sang Orchestrated Factory.
12. Giá trị dài hạn khi Tầng 5 trưởng thành.

Không chấm điểm tùy tiện khi không có dữ liệu. Phân biệt điểm định tính, số liệu đo được và đánh giá chủ quan; nêu mức tin cậy.

## 8. Đầu ra nghiên cứu bắt buộc

1. **Executive Conclusion:** Tầng 3 có cần tồn tại không, có chồng lấn Tầng 5 không và vì sao.
2. **Google AI Studio Capability Matrix:** năng lực đã xác minh, cần công cụ ngoài, giới hạn và điểm chưa có bằng chứng.
3. **Architecture Options Comparison:** bảng so sánh ít nhất năm phương án.
4. **Recommended Target Architecture:** phương án đề xuất, lý do chọn và lý do không chọn phương án còn lại.
5. **Five-tier Boundary Model:** trách nhiệm, quyền hạn, input/output và ranh giới T1–T5 nếu cần điều chỉnh.
6. **Architecture Diagram:** sơ đồ Mermaid thể hiện luồng sản phẩm, luồng chuẩn bị nền tảng, điểm hội tụ và đường bỏ qua Tầng 3.
7. **SDLC Ownership Matrix:** owner từng công đoạn, AI Studio làm gì, Agent Workforce làm gì, Paperclip/LangGraph điều phối đến đâu.
8. **Google AI Studio Operating Workflow:** từ Product Brief đến code, kiểm thử, review, GitHub và handoff.
9. **T3 → T5 Handoff Contract:** artifact, source, branch/commit, manifest, dependency, test evidence, security findings, deviations và next actions.
10. **T4 → T5 Operational Readiness Contract:** điều kiện nền tảng trước khi Tầng 5 vận hành.
11. **Project Routing Rules:** tiêu chí dùng AI Studio/Tầng 3, đi thẳng Tầng 5 hoặc phối hợp.
12. **PoC Plan:** thử nghiệm nhỏ có số liệu; project mẫu; tiêu chí PASS/FAIL; evidence cần thu thập; không triển khai trong phiên nghiên cứu.
13. **Open Risks & PO Decisions:** rủi ro, giả định và quyết định cần PO phê duyệt.
14. **Evidence Register:** claim, URL/tài liệu gốc, ngày truy cập, trạng thái xác minh và phạm vi claim được hỗ trợ.

## 9. Quy tắc nguồn và độ tin cậy

- Đọc từng nguồn trong SRC Discovery được PO gửi ở các phần tiếp theo; xác minh tài liệu gốc và URL nếu truy cập được.
- Được phép tìm thêm nguồn độc lập, nhưng phải ghi rõ đây là nguồn bổ sung, không phải nguồn NotebookLM đã cung cấp.
- Mọi nhận định về tính năng hiện tại, trạng thái sản phẩm, tích hợp, quota, chi phí hoặc giới hạn phải có dẫn chứng và ngày kiểm tra.
- Phân biệt **VERIFIED**, **PARTIALLY VERIFIED**, **UNVERIFIED**, **ASSUMPTION**, **INFERENCE** và **RECOMMENDATION**.
- Nếu không truy cập được nguồn, nói rõ. Không giả vờ đã đọc hoặc xác minh.
- Không coi phần tóm tắt SRC Discovery là thay thế danh sách nguồn gốc và tài liệu gốc.
- Nếu PO chỉ gửi phần tổng quan nói rằng có 12 nguồn nhưng thiếu danh mục/URL/tài liệu chi tiết, phải đánh dấu SRC input chưa đầy đủ và yêu cầu bổ sung; không tự tạo 12 nguồn hoặc khẳng định đã kiểm chứng chúng.
- Không sử dụng câu trả lời của một AI participant từ phiên gửi lỗi trước làm bằng chứng hoặc làm định hướng cho vòng lập trường độc lập. Bắt đầu lại từ câu hỏi, tài liệu Factory và SRC Discovery được PO gửi trong phiên mới.
- Không biến tài liệu đề xuất thành quyết định đã được PO phê duyệt.

## 10. Quy trình tranh biện

**Vòng 1 — Independent First Position:** mỗi AI đưa ra kết luận sơ bộ độc lập sau khi PO phát tín hiệu bắt đầu. Chưa cố đạt đồng thuận; chưa dùng lập trường của AI khác làm tiền đề.

**Vòng 2 — Cross-Review:** mỗi AI phản biện giả định, ranh giới chức năng, bằng chứng và điểm yếu trong phương án của các AI khác.

**Vòng 3 — Rebuttal / Revision:** từng AI trả lời phản biện, bảo vệ hoặc điều chỉnh quan điểm khi có bằng chứng tốt hơn; nêu rõ điều gì thay đổi và vì sao.

**Vòng 4 — ChatGPT Deep Analysis:** ChatGPT kiểm tra sâu logic kiến trúc, trường hợp biên, khả năng mở rộng, xung đột T3/T5, hệ quả khi T5 trưởng thành và nguy cơ tạo tầng dư thừa. ChatGPT phải trả lời trực tiếp các phản biện mạnh nhất, không chỉ lặp lại lập trường ban đầu.

**Vòng 5 — Final Synthesis:** DeepSeek tổng hợp toàn bộ Hội đồng, nêu đồng thuận, bất đồng, bằng chứng quyết định, các luận điểm đã sửa đổi, điều kiện áp dụng và đề xuất cuối cùng. DeepSeek vẫn phải giữ lập trường độc lập của mình và không được ưu tiên kết luận của bản thân.

Không kết thúc bằng câu chung chung kiểu “tùy nhu cầu”. Đề xuất phải đủ cụ thể để PO có thể xem xét và ra quyết định, nhưng mọi đề xuất vẫn ở trạng thái PROPOSED cho đến khi PO phê duyệt.

## 11. Giới hạn phiên nghiên cứu

- Chỉ nghiên cứu, xác minh nguồn, so sánh kiến trúc, phản biện và đề xuất PoC.
- Không sửa GitHub, không tạo branch/commit/PR, không merge, không cài đặt công cụ, không tạo credential, không bật billing và không triển khai.
- Không tự chuyển kết luận nghiên cứu thành quyết định đã duyệt.
- Product Owner giữ quyền quyết định kiến trúc cuối cùng.

Và đây là nghiên cứu của NotebookLM:
