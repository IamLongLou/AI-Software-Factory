# AI Team Memory

**Workspace:** AI Team Memory  
**Canonical repository:** IamLongLou/AI-Software-Factory (Private)  
**Audience:** Product Owner, PowerShell Orchestrator and AI Agents explicitly granted access to the Factory repository.

## Purpose

This folder stores Factory-wide approved decisions, coordination state, bridge records and operational context shared across projects. It does not replace project-specific memory/state.

## Two independent memory spaces

| Memory space | Repository | Stores | Access |
|---|---|---|---|
| ChatGPT Web Memory | IamLongLou/ChatGPT-Web-Memory-SaoLuuTelegram (Private) | Structured summaries of private discussions, reasoning, alternatives and open topics | User and ChatGPT Web only |
| AI Team Memory | IamLongLou/AI-Software-Factory (Private) | Approved Factory rules, shared decisions, sanitized bridge records and coordination state | User, Orchestrator and assigned Agents |

Never give Orchestrator, AI Studio or coding Agents access to ChatGPT Web Memory. Only explicitly approved and sanitized information may cross through BRIDGE_CONTRACT.md.

## Files

- SESSION_STATE.md — current Factory-wide operational state.
- APPROVED_DECISIONS.md — Product Owner-approved Factory decisions.
- BRIDGE_CONTRACT.md — rules for transferring approved information from ChatGPT Web Memory.
- SESSION_LOG_TEMPLATE.md — operational session-log format.
- bridge-records/ — audit trail for approved transfers.

Project-specific status, task boards, ADRs, test evidence and handoffs belong inside projects/<project-id>/.

## Checkpoint policy

1. Save after an important approved decision, meaningful milestone, verified result, blocker resolution or explicit user request.
2. Record exact date, project ID, repository, branch, commit SHA, files changed, commands actually run, results, open issues and next action.
3. Do not claim background chat synchronization or automatic tab-close detection.
4. Store concise structured summaries, not raw chat transcripts by default.
5. Never store credentials, API keys, Telegram tokens/API hashes, sessions, real backup data, personal data or secrets.

## Recovery order

1. Read root AI_CONTEXT.md, PROJECTS.md and FACTORY_STATE.md.
2. Read ai-coordination/AI_WORKFLOW.md and this memory folder.
3. Identify the assigned project in PROJECTS.md.
4. Read that project's README.md, AI_CONTEXT.md, PROJECT_STATE.md and task board.
5. Verify the exact branch, base commit and task scope.

The Orchestrator must not read, clone or request credentials for the ChatGPT Web Memory repository.

## Human control

The user remains Commander and final authority. Agents may update operational state within their permissions but may not silently change project scope, approved architecture, security policy, production behavior or merge code into main.
