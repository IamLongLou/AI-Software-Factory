# Product Brief

> Created through ChatGPT Web. This document is the approved product and architecture contract for the initial Google AI Studio build.

## Handoff metadata

- Handoff ID: `<PROJECT-YYYYMMDD-###>`
- Product ID: `<stable-product-id>`
- Product name: `<name>`
- Product Owner: `User`
- Brief version: `1.0`
- Status: `DRAFT | APPROVED_FOR_BUILD`
- Previous handoff: `None | <handoff-id>`
- Canonical GitHub repository: `<owner/repository>`
- AI Studio intake destination: `<dedicated branch or private staging repository>`

## 1. Product objective

Describe the problem, intended users, and outcome in plain language.

## 2. User journeys and core requirements

List the smallest complete set of user journeys required for the initial foundation. Each requirement must have a stable ID such as `REQ-001`.

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-001 | ... | Must | ... |

## 3. Explicit non-goals

List features, integrations, migrations, deployments, and real-world operations that must not be implemented in this handoff.

## 4. Approved architecture and technology

| Area | Approved choice | Notes / constraints |
|---|---|---|
| Desktop shell | ... | ... |
| Frontend | ... | ... |
| Backend | ... | ... |
| Database | ... | ... |
| External services | ... | ... |
| Build/test tools | ... | ... |

Only mark a decision **approved** if the Product Owner explicitly accepted it. Keep alternatives under Open Questions.

## 5. Required initial project structure

Describe required directories, entry points, modules, interfaces, and naming conventions. Include a proposed tree where useful.

## 6. Integration contracts

Describe module boundaries, API/IPC contracts, data flow, error handling, and ownership. Do not invent credentials or undocumented service limits.

## 7. Security and privacy constraints

- Secrets must be read from environment variables or a secure credential store; never hardcode them.
- Add appropriate ignore rules for secrets, local databases, sessions, logs, and build outputs.
- Use mock/synthetic data in the initial build.
- Do not upload, download, or process real user data.
- Do not deploy or publish without explicit approval.

## 8. Quality requirements

Specify required unit/integration tests, accessibility, usability, performance, resilience, logging, and packaging expectations. Distinguish requirements for the initial scaffold from later phases.

## 9. Acceptance criteria for AI Studio handoff

The handoff is acceptable only when:
- Required project structure exists.
- Approved architecture has been followed or deviations are explicitly listed.
- No secrets or real user data are included.
- `AI_STUDIO_HANDOFF.md` and `manifest.json` are present.
- All claimed test results include exact commands and actual outcomes.
- Unrun checks are explicitly marked `NOT_RUN`.
- The exact GitHub repository and synced revision can be identified.

## 10. Open questions and assumptions

| ID | Question / assumption | Impact | Owner | Must resolve before coding? |
|---|---|---|---|---|
| Q-001 | ... | ... | Product Owner / AI | Yes / No |

## 11. Product Owner approval

- Approved scope: `YES | NO`
- Approved architecture: `YES | NO`
- Approved for initial scaffold: `YES | NO`
- Approval note/date: `<explicit approval>`

If any approval is `NO` or blank, AI Studio must not treat the brief as authorization to implement that decision.
