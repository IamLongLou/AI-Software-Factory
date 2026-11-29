# Approved Decisions — AI Memory and Orchestrator

Only decisions explicitly accepted by the Product Owner belong here. Proposed ideas must remain outside this file until accepted.

## MEM-001 — Two separate memory spaces

**Status:** APPROVED  
**Decision:** Maintain two independent Private GitHub repositories/workspaces.

1. `ChatGPT-Web-Memory-SaoLuuTelegram`: dedicated to long-form ChatGPT Web discussion continuity, ideas, alternatives, reasoning summaries, open topics, and checkpoints.
2. `AI-Software-Factory`: AI Team Memory and canonical product repository for approved requirements, implementation context, tasks, code, test evidence, handoffs, and operational reports.

**Boundary:** General team agents and Orchestrator must not receive access to ChatGPT Web Memory. Only approved and sanitized decisions/requirements are transferred through the bridge.

## MEM-002 — Checkpoint approach for ChatGPT Web Memory

**Status:** APPROVED  
**Decision:** Prefer structured milestone checkpoints and session summaries over storing every chat message verbatim.

Checkpoint triggers:
- Important approved decision.
- Meaningful design or research milestone.
- Change in what is currently being worked on.
- Important blocker or verified resolution.
- User indicates the session is ending.

**Constraint:** ChatGPT Web cannot reliably detect tab closure or run background synchronization after the conversation ends. Save through the GitHub integration while the session is active when available; otherwise clearly tell the user what manual step is required.

## MEM-003 — AI Team Memory is the operational source of truth

**Status:** APPROVED  
**Decision:** The canonical product repository is the source of truth for implementation and team operations. Keep current state, approved decisions, handoffs, tasks, test reports, and commit/PR references there.

## MEM-004 — Three-stage product workflow

**Status:** APPROVED  
**Decision:**
1. User + ChatGPT Web define the product and approved requirements.
2. Google AI Studio creates the initial foundation and hands it off through an isolated GitHub intake.
3. User opens PowerShell Orchestrator and gives the next objective; Orchestrator validates, decomposes, routes, coordinates, and reports.

## MEM-005 — Human control and resource protection

**Status:** APPROVED  
**Decision:**
- User remains Product Owner and final approver.
- No direct writes to canonical `main`, automatic merge/deploy, or unapproved real Telegram operations.
- Prefer remote model inference; local model inference is disabled by default.
- Default to one active coding agent at a time.
- Preserve Codex quota for difficult or high-impact work.
- Do not expose API keys or private data in GitHub logs.

## MEM-006 — No automatic raw-chat mirroring

**Status:** APPROVED  
**Decision:** Do not attempt to synchronize every private chat message to GitHub. Keep a useful and structured discussion record, with clear separation between approved decisions, proposals, open questions, and historical context.


## MEM-007 — Execution Gateway control boundaries

**Status:** APPROVED — limited to the three boundaries below  
**Date:** 2026-11-30  
**Product Owner approval:** The user explicitly selected Workspace isolation, Gateway-only execution and Restricted GUI in the design discussion.

**Decision:**
1. **Workspace isolation:** AI Agents may work only inside an explicitly authorized project/run Workspace; they must not receive unrestricted access to the user's entire disk.
2. **Gateway-only execution:** all computer actions (CLI, filesystem, Git, package management and GUI) must be mediated by Execution Gateway. Agents must not have an independent execution path that bypasses it.
3. **Restricted GUI:** GUI automation is limited to explicitly allowlisted applications/windows; unrestricted whole-Desktop control is not the default.

**Scope limitation:** This approval does not approve the complete Execution Gateway v0.2 proposal, code implementation, Windows security mechanism, implementation language/framework, package installation or any Windows system change. Technical mechanisms and detailed policies remain proposals until separately reviewed and approved.

**Bridge record:** ai-coordination/memory/bridge-records/BRG-2026-11-30-execution-gateway-boundaries.md


## MEM-008 — Factory monorepo and project isolation

**Status:** APPROVED  
**Date:** 2026-11-30  
**Product Owner approval:** The user accepted the repository consolidation plan and specified that shared Factory material must remain at the repository root while Telegram and all future projects live inside a dedicated projects/ directory.

**Decision:**
- IamLongLou/AI-Software-Factory is the umbrella Factory monorepo.
- Root files and ai-coordination/ contain shared Factory governance, rules, state, workflows, templates and AI Team Memory.
- Each product/experiment must live under projects/<project-id>/.
- Telegram Auto Backup is the first project at projects/telegram-auto-backup/.
- Project-specific source, dependencies, build/scaffold, docs, tests, task board and project state belong inside that project folder.
- Future projects must be registered in PROJECTS.md and must not add product-specific files directly at repository root.

**Scope limitation:** This approves the monorepo organizational boundary. It does not approve changing the product architecture, starting the Telegram Technical Spike, implementing the Orchestrator/Gateway, or merging any documentation migration. Those require their own gates.

**Migration implementation:** Branch refactor/factory-monorepo-layout, Pull Request #4, pending Product Owner review.
