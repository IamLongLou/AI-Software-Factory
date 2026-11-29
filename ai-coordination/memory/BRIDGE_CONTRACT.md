# Bridge Contract — ChatGPT Web Memory → AI Team Memory

## Purpose

Transfer only what the AI team needs to execute the Product Owner's approved direction. This bridge is not a mirror and must not expose the private ChatGPT discussion repository to the Orchestrator or other agents.

## Direction and authority

```text
ChatGPT Web discussion
        |
        v
ChatGPT Web Memory (Private, ChatGPT-only)
        |
        | explicit Product Owner approval
        v
Approved Decision / Product Brief / Task Specification
        |
        v
AI Software Factory AI Team Memory (Private)
        |
        v
PowerShell Orchestrator and scoped AI agents
```

The Product Owner is the authority for whether a decision is approved. A suggestion, brainstorm, comparison, or unconfirmed assumption is not an approved instruction.

## What may cross the bridge

- Approved product requirements and acceptance criteria.
- Approved architecture decisions and constraints.
- Approved technology choices and rejected options when the rationale matters to implementation.
- Sanitized task specifications and priorities.
- Relevant open questions that block implementation.
- Links to the relevant canonical project files, branches, commits, or PRs.

## What must not cross the bridge

- Full raw chat transcripts by default.
- Personal, sensitive, or unrelated conversation details.
- API keys, passwords, authentication tokens, Telegram Bot Tokens, API hashes, session files, private keys, cookies, or credential material.
- Real Telegram message contents, real backup archives, or private user data unless explicitly authorized for a carefully scoped task with an approved secure handling plan.
- Unapproved ideas presented as final decisions.

## Required bridge record

Every transfer should create a record with:
- Bridge ID.
- Source memory session/date.
- Product/project ID.
- Decision or brief title.
- Status: `APPROVED`, `PROPOSED`, or `OPEN_QUESTION`.
- Exact Product Owner approval note for approved items.
- Target team document/task.
- Date transferred.
- Any privacy/security exclusions applied.

Only `APPROVED` items may change the implementation baseline. `PROPOSED` and `OPEN_QUESTION` items may be included as context but must be visibly labeled and must not be implemented as requirements.

## Synchronization behavior

- ChatGPT Web Memory and AI Team Memory remain separate repositories.
- Do not configure a broad token that grants the Orchestrator access to both repositories.
- The user or ChatGPT Web explicitly publishes an approved bridge record into the team repository.
- The Orchestrator reads only the team repository and never clones/queries the ChatGPT Web Memory repository.
- The ChatGPT Web GitHub integration must be granted access only to the ChatGPT memory repository and the specific project repository when required; avoid unnecessary broad access.

## Conflict resolution

If the ChatGPT memory notes and AI Team Memory disagree:
1. Check the latest explicit Product Owner approval.
2. Check the canonical project decision file and active task.
3. If still ambiguous, stop and ask the Product Owner. Do not infer approval from recency alone.


## Monorepo project routing

Every approved bridge item that belongs to a product must identify its Project ID and target path under projects/<project-id>/. Factory-wide rules belong in ai-coordination/memory/. The full ChatGPT Web Memory discussion remains private and is never mirrored to the team repository.
