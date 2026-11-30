# Landscape công cụ/framework cần đánh giá

**Ngày rà soát ban đầu:** 2026-11-30  
**Trạng thái:** Shortlist nghiên cứu; không phải stack đã được phê duyệt.

Trước khi cài đặt hoặc vận hành phải kiểm tra lại phiên bản, license, dependencies, security, phương thức xác thực, quota, Windows/cloud fit và chi phí.

## 1. Control Plane / Agent Management

### Paperclip
- Repo: https://github.com/paperclipai/paperclip
- Khảo sát: quản lý agent, task, mục tiêu, trạng thái, quyền, ngân sách, lịch sử và adapter.
- Tiềm năng: giảm lượng code tự xây cho dashboard và quản lý đội AI.
- Cần xác minh: mô hình tổ chức AI riêng của Paperclip không phải định hướng sản phẩm bắt buộc của Factory. Một số coding adapter có thể chạy full-auto mặc định; phải hạ quyền và thiết lập sandbox/approval trước khi thử. Mức hỗ trợ adapter không đồng đều; kiểm tra từng runtime.
- Vai trò dự kiến: ứng viên Control Plane, chưa chọn.

## 2. Coding Orchestrator / Mission Execution

### Armada
- Repo: https://github.com/jchristn/Armada
- Khảo sát: điều phối coding agent, task/mission song song, Git worktree/branch riêng, pipeline plan/implement/test/review, log, approval và recovery.
- Tiềm năng: phù hợp với nhu cầu tăng tốc coding bằng nhiều runtime mà không tự xây coding agent.
- Cần xác minh: Windows fit, auth Codex/Gemini CLI, tài nguyên, worker kill/recovery, handoff, PR-only, không auto-merge, quyền thực thi và process supervision.
- Vai trò dự kiến: ứng viên Coding Orchestrator ưu tiên PoC, chưa chọn.

## 3. Coding Runtime / Execution SDK

### OpenHands Software Agent SDK
- Repo: https://github.com/OpenHands/software-agent-sdk
- Docs: https://docs.openhands.dev/sdk
- Khảo sát: SDK/API và Agent Server cho agent thao tác code trong workspace local hoặc môi trường tách biệt.
- Cần xác minh: sandbox, hạ tầng, Windows/cloud, provider compatibility và session recovery.
- Vai trò: ứng viên execution runtime; không thay thế toàn bộ Control Plane.

## 4. Multi-Agent Workflow / Agent Graph

- **MetaGPT:** https://github.com/geekan/MetaGPT — tham khảo mô hình vai trò/SOP cho phát triển phần mềm nhiều agent.
- **ChatDev:** https://github.com/OpenBMB/ChatDev — tham khảo quy trình phối hợp nhiều vai trò AI.
- **LangGraph:** https://docs.langchain.com/oss/python/langgraph/overview — ứng viên agent graph/checkpoint. Checkpoint graph không tự khôi phục filesystem, process CLI hoặc side effect bên ngoài.

## 5. Durable Workflow

### Temporal
- Docs: https://docs.temporal.io/
- Khảo sát: workflow bền vững, event history, retry và phục hồi worker.
- Cần xác minh: hạ tầng vận hành, Activity idempotency, side effect và workspace integration. Durable workflow không tự chuyển context nội bộ của một model sang model khác.
- Vai trò: ứng viên Task Continuity; chưa chọn.

## 6. Multi-provider API Gateway

- **LiteLLM:** https://github.com/BerriAI/litellm · https://docs.litellm.ai/docs/routing — ứng viên chuẩn hóa API, routing, load balancing, retry và fallback.
- **OmniRoute:** https://github.com/diegosouzapw/omniroute — ứng viên gateway đa provider để đối chiếu.
- Lưu ý: API gateway không biến ChatGPT/Gemini/DeepSeek Web subscription thành API và không hợp nhất quota web, CLI và API.

## 7. Builder

### Google AI Studio Build
- https://aistudio.google.com/
- Dùng để tạo prototype/scaffold khi tiết kiệm thời gian; không phải Orchestrator/Task Continuity Engine và không bắt buộc với mọi dự án.

## 8. Nguyên tắc lựa chọn: Adopt → Adapt → Build → Own

**Ưu tiên tuyệt đối là tận dụng thứ đã có trước khi tự xây.** Công cụ có sẵn giúp rút ngắn thời gian tạo Factory, tăng tốc công việc sản phẩm và giải phóng thời gian cho nghiên cứu/học hỏi.

- **Adopt:** dùng framework, phần mềm, coding agent hoặc dịch vụ đã trưởng thành và phù hợp.
- **Adapt:** cấu hình, kết nối bằng adapter/plugin/API và tùy biến quy trình; ưu tiên lớp tích hợp mỏng, có thể thay thế.
- **Build:** chỉ tự viết phần còn thiếu hoặc cần kiểm soát riêng sau khi chứng minh giải pháp hiện có không đáp ứng, hoặc chi phí tích hợp/vận hành cao hơn.
- **Own:** từng bước làm chủ dữ liệu, task state, chính sách, định dạng artifact và khả năng thay thế/tự vận hành các thành phần cốt lõi.

Mục tiêu tự chủ dài hạn không có nghĩa phải tự viết lại framework, tự huấn luyện model nền hoặc self-host toàn bộ. Tự chủ là hiểu, kiểm soát và có khả năng thay thế/tự vận hành phần cốt lõi. Không nên xây quá sớm chỉ để có cảm giác độc lập.

## 9. Tiêu chí đánh giá

1. Task Continuity và phục hồi sau process crash.
2. Human approval, pause/stop, không auto-merge/deploy.
3. Tương thích coding CLI và API theo cách xác thực hợp lệ.
4. Workspace/worktree isolation, single-writer, process supervision.
5. Dễ cài/bảo trì trên Windows; có thể chạy cloud.
6. Quota/usage/cost visibility và tuân thủ terms.
7. Learning artifacts: plan, ADR, test evidence, lessons.
8. License, dependencies, security policy, release và hoạt động dự án.
9. Thời gian cài, tài nguyên vận hành, độ đơn giản và khả năng thay thế.

## 10. PoC đề xuất

Dùng repository/workspace mẫu, không tự động sửa dự án chính:
- Kết nối hai coding runtime bằng login/API chính thức.
- Chạy ba task độc lập trong ba worktree.
- Chạy reviewer/tester và giữ PR-only, không auto-merge.
- Kill một worker giữa task, kiểm tra recovery/handoff.
- Ngắt mạng sau khi request có thể đã hoàn tất để kiểm tra side effect trùng.
- Chứng minh worker cũ không thể ghi sau khi worker mới tiếp quản.
- Đo thời gian cài, CPU/RAM, bước vận hành, lỗi và quota thực tế.

Không cài đồng loạt công cụ chồng lấn. Chỉ chốt sau PoC.

## 11. Nguồn chính

- Paperclip: https://github.com/paperclipai/paperclip
- Paperclip adapters: https://github.com/paperclipai/paperclip/blob/master/docs/adapters/overview.md
- Armada: https://github.com/jchristn/Armada
- OpenHands SDK: https://github.com/OpenHands/software-agent-sdk
- MetaGPT: https://github.com/geekan/MetaGPT
- ChatDev: https://github.com/OpenBMB/ChatDev
- LangGraph: https://docs.langchain.com/oss/python/langgraph/overview
- Temporal: https://docs.temporal.io/
- LiteLLM: https://docs.litellm.ai/docs/
- OmniRoute: https://github.com/diegosouzapw/omniroute
- Google AI Studio: https://aistudio.google.com/

**Ghi chú:** đây là shortlist ban đầu, không phải benchmark, security review hoặc phê duyệt license đầy đủ. Xác minh nguồn chính thức lại trước khi dùng.
