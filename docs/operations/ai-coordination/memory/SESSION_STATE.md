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

## 2. Git handoff đã hoàn tất

- PR: https://github.com/IamLongLou/AI-Software-Factory/pull/48
- Trạng thái: MERGED.
- Merge commit trên main: dba5c0f783a400e0fb37ad76e7dca4a34e307428.
- PR gồm 24 file; thêm kiến trúc Workbench và Tier 3 Builder.
- Thay đổi documentation-only; chưa chạy application tests.

## 3. Next actions

1. Audit Factory fork/commit, license/notices, workflow engine và provider adapters.
2. PoC GitHub read-only + Project Viewer.
3. PoC một IDE Agent connector với synthetic workspace.
4. Chuẩn hóa Task/Context/Artifact/Evidence contracts.
5. Đánh giá built-in workflow, LangGraph và Paperclip theo capability gap.
6. Kiểm chứng Gateway, isolation, audit, recovery và stop/revoke.
7. Trình PO duyệt pilot trước khi cấp quyền thực thi.

## 4. Duy trì

Chỉ ghi milestone, kết quả xác minh, blocker, risk và next action. Không chép lại provider matrix/decision/project state. Không lưu secret, credential, private transcript hoặc dữ liệu người dùng thật.
