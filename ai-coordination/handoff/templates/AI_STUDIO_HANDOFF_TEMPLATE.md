# AI Studio Handoff Report

## Metadata

- Handoff ID: `<handoff-id>`
- Product ID: `<product-id>`
- Brief version: `<version>`
- Build status: `COMPLETE | PARTIAL | BLOCKED`
- AI Studio app URL: `<url if available>`
- GitHub repository: `<owner/repository>`
- GitHub branch: `<branch>`
- Last sync status/time: `<confirmed state and timestamp>`
- Commit SHA: `<sha if available; otherwise leave blank>`

## 1. Summary

Describe what was actually created and what remains a prototype.

## 2. Project structure

List the important directories and entry points. Attach a tree where useful.

## 3. File changes

| Path | Change | Purpose |
|---|---|---|
| ... | Added / Modified / Deleted | ... |

## 4. Architecture compliance

| Approved decision | Implemented result | Status | Explanation |
|---|---|---|---|
| ... | ... | MATCH / DEVIATION / NOT_IMPLEMENTED | ... |

List every deviation. Do not hide incompatible or incomplete parts.

## 5. Build, preview, and tests

| Check | Exact command/action | Result | Evidence |
|---|---|---|---|
| ... | ... | PASS / FAIL / NOT_RUN / PREVIEW_ONLY / UNVERIFIED | ... |

A screenshot or visual preview is not a substitute for a runtime test. A command that was not run must be marked `NOT_RUN`.

## 6. Dependencies and environment

List added/changed dependencies, versions where known, required environment variables by **name only**, runtime requirements, and any platform limitation.

Never include secret values.

## 7. Security review

- [ ] No API keys, passwords, tokens, API hashes, sessions, private keys, or personal data committed.
- [ ] Local secrets and generated data are excluded by ignore rules.
- [ ] Only mock/synthetic test data used.
- [ ] No real Telegram operation or production deployment performed.

If any item cannot be confirmed, state `UNVERIFIED` and explain.

## 8. Known issues and open questions

| ID | Issue | Severity | Evidence | Suggested next action |
|---|---|---|---|---|
| ... | ... | ... | ... | ... |

## 9. Recommended next tasks

List candidate tasks only. The Orchestrator will prioritize and route them after the Product Owner gives the next objective.

## 10. Handoff declaration

- Handoff manifest created: `YES | NO`
- GitHub sync confirmed: `YES | NO`
- Exact commit resolved: `YES | NO | PENDING_ORCHESTRATOR`
- Ready for Orchestrator intake: `YES | NO`
