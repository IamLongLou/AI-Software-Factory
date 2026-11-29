# Bridge Record — BRG-2026-11-30-execution-gateway-boundaries

- **Bridge ID:** BRG-2026-11-30-execution-gateway-boundaries
- **Source memory session/date:** ChatGPT Web Memory, 2026-11-30, sessions/2026-11-30-execution-gateway-architecture.md
- **Project:** AI Software Factory
- **Title:** Execution Gateway — three confirmed control boundaries
- **Status:** APPROVED (limited scope)
- **Date transferred:** 2026-11-30
- **Target:** ai-coordination/memory/APPROVED_DECISIONS.md, MEM-007

## Exact Product Owner approval note

The user explicitly selected:
- Workspace isolation.
- Gateway-only execution.
- Restricted GUI.

## Approved content

1. Agents may work only inside an explicitly authorized project/run Workspace, not unrestricted access to the entire disk.
2. All computer actions must pass through Execution Gateway; Agents must not have an independent shell/filesystem/GUI execution path that bypasses it.
3. GUI automation is limited to explicitly allowed applications/windows; unrestricted whole-Desktop control is not the default.

## Explicit exclusions

This bridge does **not** approve the complete Execution Gateway v0.2 draft, technical implementation mechanisms, implementation language/framework, Windows ACL or restricted-token configuration, Job Objects, UI Automation details, network policy, package installation, or any Windows system changes.

The full discussion and unapproved proposals remain exclusively in the ChatGPT Web Memory repository. No raw transcript, secrets, personal data or credentials were transferred.
