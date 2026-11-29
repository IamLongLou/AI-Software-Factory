# Technical Decisions — ADR Index

This file is the index for project architecture decisions. Each ADR remains a separate historical decision record. Do not merge the detailed ADRs into one large file.

| ADR | Decision | Current status | Detailed record |
|---|---|---|---|
| ADR-001 | Three-tier architecture: React Renderer, Electron Shell, Java 21 Core | Proposed / awaiting Product Owner approval | ADR-001-three-tier-architecture.md |
| ADR-002 | JSON-RPC 2.0 NDJSON over stdin/stdout between Electron and Java | Proposed / awaiting approval | ADR-002-json-rpc-stdin-stdout.md |
| ADR-003 | SQLite WAL with correlation_id and UPLOAD_UNCONFIRMED reconciliation | Proposed, corrected after QA | ADR-003-sqlite-wal-persistence.md |
| ADR-004 | TDLight Java as preferred MTProto candidate; exact native artifact and size limit unverified | Pending verification | ADR-004-tdlight-java-mtproto.md |
| ADR-005 | Windows Credential Manager / DPAPI via JNA without routine Administrator rights | Proposed, requires Spike | ADR-005-windows-credential-protection.md |
| ADR-006 | Immutable SHA-256 versioning with LastWriteTime | Proposed / awaiting approval | ADR-006-sha256-immutable-versioning.md |

## Additional project constraints

- The production UI source of truth is apps/desktop/renderer/src/. The project-root src/ is only the AI Studio Build scaffold.
- AI Studio default dependencies and environment variables (@google/genai, express, dotenv, GEMINI_API_KEY, APP_URL) must not enter the packaged desktop application.
- Technical choices and test-dependent assumptions must remain clearly labeled as proposed, pending approval or unverified.
- The Technical Spike plan is at ../development/technical-spike-plan.md.
