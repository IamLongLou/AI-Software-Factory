# Telegram Auto Backup — Project AI Context

This file contains only project-specific constraints. All Factory-wide governance and safety rules remain in the repository-root AI_CONTEXT.md and ai-coordination/AI_WORKFLOW.md.

## 1. Product identity

- Product: Telegram Auto Backup – Desktop Edition.
- Target: standalone Windows desktop application for non-technical users.
- Purpose: back up folders/files to a Telegram Group using Bot Authentication, maintain immutable SHA-256 versions and restore safely.

## 2. Architecture boundaries — mandatory

1. **Java 21 Backend (backend/java/):** the only business-logic core. Owns scanning, exclusion rules, LastWriteTime, streaming SHA-256, SQLite WAL, versioning, upload queue, retry, FloodWait, Crash Reconciliation, Telegram MTProto, restore verification and credential protection.
2. **Electron (apps/desktop/electron/):** desktop shell only. Owns BrowserWindow, Tray, notifications, native folder dialog and Java process lifecycle. Communicates by JSON-RPC 2.0 NDJSON over stdin/stdout. It must not implement scanning, hashing, Telegram business logic or direct SQLite access.
3. **React Renderer (apps/desktop/renderer/):** the only production UI source. React/TypeScript/Vite/Tailwind/shadcn/ui/Lucide. It must not access Node fs/child_process, store secrets or connect directly to Telegram/SQLite.
4. **Google AI Studio scaffold:** project-root src/, package.json, vite.config.ts and .env.example are retained for the Build sandbox only. They are not a second production UI. Do not package @google/genai, express, dotenv, GEMINI_API_KEY or APP_URL into the desktop product.

## 3. Security and product rules

- Use Telegram Bot Authentication only: Bot Token, API ID, API Hash and Group Chat ID. Never request personal login, phone number or OTP.
- Never store tokens, API Hashes or sessions in Git, logs or plaintext SQLite.
- Never send credentials through chat. Use local test configuration outside Git.
- Never automatically delete old Telegram backups or overwrite a user's restore target without explicit confirmation.
- .gitignore is not a complete secret-protection solution; inspect git status and staged diff before commit/push.
- Do not claim TDLight compatibility, getChatHistory permissions or 2 GB file support before real tests on Windows x64 + Java 21.

## 4. Mandatory reading for this project

1. Repository-root AI_CONTEXT.md.
2. Repository-root ai-coordination/AI_WORKFLOW.md.
3. Repository-root ai-coordination/memory/APPROVED_DECISIONS.md.
4. This project's README.md and PROJECT_STATE.md.
5. The relevant architecture, ADR, development and test files under this project.

Project-specific task board: ai-coordination/TASK_BOARD.md. Paths in project documents are relative to this project directory unless explicitly prefixed with projects/telegram-auto-backup/.

## 5. Workspace rule

Do not create a duplicate UI source. Production UI remains solely in apps/desktop/renderer/. Project scaffold src/ remains a separate AI Studio template and must not become a parallel app implementation.
