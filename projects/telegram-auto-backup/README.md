# Telegram Auto Backup – Desktop Edition

## Product objective

A standalone Windows desktop application for non-technical users to safely back up selected folders and files to Telegram, maintain immutable file versions and restore data with integrity verification.

## Target users and experience

- Windows users who should not need CLI or complex server configuration for normal use.
- Compact desktop window, Windows System Tray, Windows notifications and Dark/Light mode.
- Eight planned screens: Dashboard, Backup, Task Manager, History, Restore, Telegram Configuration, Settings and Logs.

## Core capabilities

- Monitor one or more folders on multiple drives, scan recursively and apply exclusion rules.
- Perform a full initial backup, then back up new or content-changed files using SHA-256.
- Preserve original files and immutable versions based on LastWriteTime, including multiple versions per day.
- Restore individual files or folders, verify SHA-256 and never overwrite existing files without explicit user confirmation.
- Use SQLite WAL for history, queue, versions and logs; support Crash Reconciliation using correlation_id and UPLOAD_UNCONFIRMED.
- Apply rate limiting, controlled retry and Telegram FloodWait handling; never automatically delete old Telegram backups.
- Use Telegram Bot Authentication only; protect credentials with Windows Credential Manager / DPAPI. The desktop product must not require a Gemini API key or external AI service.

## Technology target

- **Renderer:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui and Lucide Icons. The product UI source of truth is apps/desktop/renderer/.
- **Desktop shell:** Electron Main/Preload, Electron Builder, Windows System Tray and Notifications.
- **Core backend:** Java 21, Maven, SQLite, JUnit 5, JNA and TDLight Java as the preferred MTProto candidate pending Windows x64 verification.

## Project structure

- apps/desktop/renderer/ — only production UI source.
- apps/desktop/electron/ — desktop shell and IPC.
- backend/java/ — business logic, persistence, Telegram client and security.
- docs/ — product architecture, database, ADRs, development plan and reports.
- src/, package.json, vite.config.ts, index.html and metadata.json — retained Google AI Studio Build scaffold for this project only; do not develop a parallel production UI in root src/.
- ai-coordination/TASK_BOARD.md — project-specific task tracking.

## Current gate

Design and initial preparation are complete according to the project records. The Technical Spike is not yet executed and remains **WAITING_FOR_PRODUCT_OWNER_APPROVAL**. See PROJECT_STATE.md.

## Safety constraints

- No personal Telegram login, phone number or OTP; use Bot Authentication.
- Never commit Bot Token, API ID/API Hash, credentials, sessions, real database or backup data.
- Do not claim TDLight Java file-size limits or Windows compatibility until measured on Windows x64 + Java 21.
- Do not perform real Telegram uploads/downloads without explicit approval.
