# Task Board — AI-Software-Factory

> Cập nhật: 2026-11-30. Đây là bảng điều phối thủ công; trạng thái phải được cập nhật cùng repository.

## Trạng thái
- `BACKLOG`: chưa được giao.
- `READY_FOR_APPROVAL`: đã chuẩn bị, chờ Product Owner duyệt bắt đầu.
- `IN_PROGRESS`: đang thực hiện.
- `REVIEW`: chờ review độc lập.
- `BLOCKED`: bị chặn bởi phụ thuộc/quyết định.
- `DONE`: có bằng chứng nghiệm thu.

## Công việc hiện tại

| ID | Nhiệm vụ | Phụ trách | Branch | Trạng thái | Điều kiện hoàn thành |
|---|---|---|---|---|---|
| DOC-001 | Thiết lập cơ chế phối hợp AI và bàn giao | ChatGPT/GitHub setup | main | DONE | Bộ tài liệu điều phối và handoff đã được tích hợp vào repository |
| SPIKE-001 | Xác minh Java 21 + Maven + JUnit + SQLite + Jackson + JNA | Google AI Studio + kiểm thử Windows | Chưa tạo | READY_FOR_APPROVAL | Maven build/test thực tế trên Windows x64, lưu log và phiên bản môi trường |
| SPIKE-002 | POC TDLight Java Bot Authentication và giới hạn upload | Google AI Studio + người dùng kiểm thử | Chưa tạo | BLOCKED | Có test credential cục bộ; xác minh Bot Auth, upload/download, hash và giới hạn thực tế |
| SPIKE-003 | POC Electron ↔ Java JSON-RPC trên stdin/stdout | Google AI Studio | Chưa tạo | BACKLOG | ready/ping/shutdown, timeout, stdout sạch và graceful shutdown |
| SPIKE-004 | POC Windows Credential Manager/DPAPI | Google AI Studio + kiểm thử Windows | Chưa tạo | BACKLOG | Chạy được dưới Standard User, không cần Administrator |

## Pull Request
- DOC-001: https://github.com/IamLongLou/AI-Software-Factory/pull/1
- Branch: `chore/ai-coordination-system`
- Base: `main`
- Trạng thái: Draft — chưa merge.

## Quy tắc cập nhật
Mỗi task khi chuyển sang IN_PROGRESS phải điền người phụ trách, branch và commit nền. Khi chuyển sang REVIEW phải ghi commit SHA và link PR/diff. Chỉ chuyển DONE khi có tiêu chí nghiệm thu và bằng chứng cụ thể.

## Task template

| Trường | Giá trị |
|---|---|
| ID | TASK-XXX |
| Mục tiêu | ... |
| Người phụ trách | ... |
| Reviewer | ... |
| Branch | ... |
| Base commit | ... |
| Phạm vi file | ... |
| Ngoài phạm vi | ... |
| Acceptance criteria | ... |
| Test plan | ... |
| Trạng thái | BACKLOG |


> Task Board này chỉ quản lý Telegram Auto Backup. Công việc Factory-wide được quản lý tại cấp Factory; không đưa task của project khác vào đây.
