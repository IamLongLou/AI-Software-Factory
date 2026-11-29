# AI Coordination — AI Software Factory

## Purpose

This folder contains the reusable coordination system for the entire Factory: workflow rules, handoff protocol/templates, AI Team Memory and shared review templates. It is not the home of any one product's source code or task board.

## Repository boundaries

- Factory-wide rules, shared templates and AI Team Memory: repository root and ai-coordination/.
- Product/experiment source, build manifests, requirements, architecture, task board, tests and status: projects/<project-id>/.
- ChatGPT Web discussion memory: separate Private repository, not accessible to Orchestrator or project Agents.
- Every task and handoff must identify its Project ID. A project Agent must not modify another project or Factory-wide rules unless the task explicitly grants that scope.

## Standard workflow

1. ChatGPT Web helps the user research, analyze and prepare a Product/Experiment Brief.
2. The user approves the scope and key decisions.
3. Google AI Studio Build may create the initial scaffold/prototype from the approved brief.
4. The handoff enters an isolated intake destination. AI Studio is not assumed to understand or target a nested monorepo project directory.
5. Orchestrator validates the source repository, branch, commit SHA, manifest, architecture, secrets and conflicts.
6. Accepted project artifacts are imported under projects/<project-id>/ on an isolated branch/worktree.
7. Agents implement, review and test within assigned scope.
8. The Product Owner reviews the Pull Request and makes final merge/release decisions.

See [handoff/README.md](handoff/README.md) for the detailed protocol.

## Separate memory systems

- **ChatGPT Web Memory:** IamLongLou/ChatGPT-Web-Memory-SaoLuuTelegram (Private). Stores structured ChatGPT discussion context, ideas, proposals, open questions and checkpoints. User and ChatGPT Web only.
- **AI Team Memory:** this repository's memory/ folder. Stores Factory-wide approved decisions, coordination state and sanitized bridge records for the Orchestrator/Agents.

Only explicitly approved and sanitized information crosses the boundary through [BRIDGE_CONTRACT.md](memory/BRIDGE_CONTRACT.md). Never mirror raw private chat transcripts.

## Roles

- **Product Owner:** human Commander and final decision-maker.
- **ChatGPT Web:** primary research, analysis and design advisor.
- **Google AI Studio Build:** initial project scaffold/prototype builder after approval.
- **PowerShell Orchestrator:** planned coordination and execution control plane; not yet implemented.
- **AI Planner / Coding Agents / Reviewers:** roles to be configured after model/runtime capability, permission and quota evaluation. OpenCode and additional providers remain candidates, not approved active integrations.
- **GitHub:** canonical shared artifact, change and review history.

## Shared documents

- [AI_WORKFLOW.md](AI_WORKFLOW.md) — roles, lifecycle, Git, review, testing, security and resource rules.
- [handoff/README.md](handoff/README.md) — three-stage handoff protocol.
- [handoff/templates/](handoff/templates/) — Product Brief, Build prompt, handoff report, manifest and intake templates.
- [memory/README.md](memory/README.md) — AI Team Memory policy.
- [memory/SESSION_STATE.md](memory/SESSION_STATE.md) — Factory-wide operational state.
- [memory/APPROVED_DECISIONS.md](memory/APPROVED_DECISIONS.md) — decisions explicitly approved by the Product Owner.
- [memory/BRIDGE_CONTRACT.md](memory/BRIDGE_CONTRACT.md) — controlled transfer from ChatGPT Web Memory.
- [reports/AGENT_REVIEW_TEMPLATE.md](reports/AGENT_REVIEW_TEMPLATE.md) — common independent review / second-opinion template.

Project task boards and project state are kept inside each project's directory, not at this shared level.

## Start a new AI session

1. Read repository-root AI_CONTEXT.md, README.md, PROJECTS.md and FACTORY_STATE.md.
2. Read AI_WORKFLOW.md, handoff/README.md and memory/README.md.
3. Read memory/SESSION_STATE.md and memory/APPROVED_DECISIONS.md.
4. Identify the assigned Project ID in PROJECTS.md.
5. For that project, read projects/<project-id>/README.md, AI_CONTEXT.md, PROJECT_STATE.md and ai-coordination/TASK_BOARD.md.
6. Read relevant project architecture/ADR/test documents, then verify branch, base commit and task scope before editing.

## Safety and authority

- The Product Owner retains final authority over scope, architecture changes, paid use, external side effects, merge and release.
- Do not write directly to main, force-push, auto-merge or deploy without approval.
- Never store secrets, personal data, real backups or Telegram sessions in GitHub.
- Do not run real Telegram operations without explicit approval.
- Do not disable antivirus/security controls or weaken Windows security.
- Do not run local models by default; prefer remote inference and bounded local resource use.
- Do not claim tests passed without commands and evidence.
