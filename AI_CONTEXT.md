# AI_CONTEXT.md — Global Factory Rules

This file applies to every AI assistant, Orchestrator and Agent working in this repository.

## 1. Identity and authority

- This repository is the shared monorepo for **AI Software Factory**, not the source folder of one single product.
- The user is Commander / Founder / Product Owner and final decision-maker.
- AI may research, propose, implement and verify only within the assigned scope. It may not silently redefine goals, requirements, architecture or priorities.
- Distinguish APPROVED decisions, PROPOSED options, OPEN questions and verified implementation facts.

## 2. Repository boundaries

- Root files and ai-coordination/ contain Factory-wide policy, shared workflows, templates and AI Team Memory.
- Every product or experiment belongs under projects/<project-id>/.
- Project-specific source code, dependencies, environment examples, architecture, ADRs, task boards, status and reports must remain inside that project's folder.
- Never create a new product's source tree at repository root.
- Do not let a project Agent modify another project or Factory-wide policy unless the task explicitly grants that scope.
- Each project must have its own README.md, AI_CONTEXT.md and PROJECT_STATE.md.

## 3. Mandatory reading order

For every task:
1. Read this file, README.md, PROJECTS.md and FACTORY_STATE.md.
2. Read ai-coordination/AI_WORKFLOW.md and relevant approved decisions in ai-coordination/memory/.
3. Read the assigned project's README.md, AI_CONTEXT.md and PROJECT_STATE.md.
4. Read only the architecture, ADR, implementation and test documents relevant to the task.
5. Verify repository, branch, base commit and exact task scope before editing.

If no project is assigned, do not assume a project or modify project files.

## 4. Human approval and Git safety

- Never write directly to main.
- Use a task-specific branch/worktree and create a Pull Request.
- Do not force-push, rewrite shared history, auto-merge or deploy without explicit approval.
- System-wide changes, paid usage and external side effects require the applicable approval gate.
- Keep proposed designs separate from approved requirements.
- Stop and ask the Product Owner when the scope, source of truth or safety boundary is ambiguous.

## 5. Security and privacy

- Never commit API keys, passwords, tokens, private keys, cookies, sessions, real user data or real backup archives.
- Do not treat .gitignore as the only secret-protection mechanism.
- Never disable Defender, Firewall, antivirus or weaken Windows security.
- Never self-elevate or grant an Agent additional permissions.
- Use synthetic data for tests unless a separately approved secure test plan says otherwise.
- Do not expose ChatGPT Web Memory to Orchestrator, AI Studio or coding agents. Only explicitly approved and sanitized bridge records may enter AI Team Memory.

## 6. Resource and provider policy

- Prefer remote model inference. Do not run local LLMs by default.
- Follow provider rate limits, quotas, fair-use rules and terms; do not evade restrictions.
- Preserve scarce paid quota for difficult or high-impact work. Paid fallback requires the applicable user approval.
- Bound retries, concurrency, execution time and local resource use.
- Never log credentials or secret-bearing request payloads.

## 7. Engineering and evidence

- Follow the assigned project's architecture and ADRs.
- Do not create duplicate sources of truth for code, UI, schemas or configuration.
- Review the actual diff and test evidence; do not infer that code works from reading it.
- Use PASS, FAIL, NOT_RUN, PREVIEW_ONLY and UNVERIFIED accurately.
- Record exact commit SHA, commands, environment, results and unresolved findings.
- Explain important technical choices and alternatives when Engineering Learning Mode is requested.

## 8. Execution permissions

All machine actions must follow the currently approved execution and security architecture. For the planned Local Environment & System Operations subsystem, the user has confirmed these boundaries: Workspace isolation, Gateway-only execution and Restricted GUI. Do not claim the Gateway or its Windows enforcement mechanisms are implemented; they remain design work.

## 9. Change discipline

Before changing shared or project-wide documents:
- Identify their consumers and incoming references.
- Update links and instructions in the same change.
- Preserve historical evidence and decision status.
- Add new global rules only to the Factory layer; add product requirements only to the relevant project.
- Submit structural changes through a PR for Product Owner review.
