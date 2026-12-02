# AI Team — Session State

**Cập nhật:** 2026-12-02 · **Repository:** IamLongLou/AI-Software-Factory (Public).  
Snapshot hỗ trợ resume; không thay Factory State, Approved Decisions, PROJECT_STATE hoặc Git state thực tế.

## 1. Hướng hiện hành

- Multi-AI Chat Desktop là Workbench trung tâm xuyên năm tầng; reuse core trước khi build.
- T1: Idea/SRC + NotebookLM. T2: AI Web Council. T3: AI Studio Builder. T4: Project Viewer/GitHub/IDE connectors/workspace/Gateway. T5: Agent Workforce/SDLC/QA/rework/delivery.
- Project Viewer chỉ đọc/quan sát/review; IDE Agent thực thi trong workspace.
- GitHub là System of Record; Context Pack/Task Contract chuyển có chọn lọc, không copy toàn bộ chat history.
- Paperclip/LangGraph cần đánh giá lại theo capability gap; MEM-016/017 giữ làm lịch sử.
- P1/P2 vẫn manual-first đến khi NotebookLM/evidence handoff được PoC.
- MEM-007 vẫn bắt buộc; Execution Gateway chưa xác minh triển khai.

## 2. Công việc tài liệu

- Đã soạn Workbench architecture và Tier 3 Builder; đồng bộ README, Vision, Charter, AI_CONTEXT, Factory Architecture/State, Tier 2/5, Operating Model, AI Workflow, Tooling Landscape và File Map.
- Ghi MEM-019 và changelog; giữ tài liệu lịch sử/nghiên cứu, không xóa tùy tiện.
- AI Rulebook và Writing Standard được giữ nguyên vì đã đáp ứng chuẩn Tinh-gọn-mạnh.

## 3. Git handoff

- Branch: docs/multi-ai-chat-factory-direction-20261202
- PR: https://github.com/IamLongLou/AI-Software-Factory/pull/48
- Head commit: c486964f6b99f12baeaf16a8a45d6aecc0fd0735
- Trạng thái tại snapshot: PR mở, chưa merge; main chưa thay đổi.
- Thay đổi documentation-only; chưa chạy application tests.

## 4. Next actions

1. PO review PR #48 và xác nhận kiến trúc/tài liệu.
2. Nếu cần, chỉnh theo review; không tự merge.
3. Sau khi merge, cập nhật Session State/Factory State và ghi nhận SHA thực tế.
4. PoC lần lượt GitHub read-only + Project Viewer, một IDE Agent connector và SDLC orchestration.
5. Chỉ mở local execution sau khi Gateway/sandbox được kiểm chứng và PO duyệt.

## 5. Duy trì

Chỉ ghi milestone, kết quả xác minh, blocker, risk và next action. Không chép lại provider matrix/decision/project state. Không lưu secret, credential, private transcript hoặc dữ liệu người dùng thật.
