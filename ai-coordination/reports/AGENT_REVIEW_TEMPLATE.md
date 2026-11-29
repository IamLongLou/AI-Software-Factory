# Agent Review / Second-Opinion Report Template

Use this template for independent technical review, debugging, research critique or security review by any provider/model (for example ChatGPT, Gemini, DeepSeek, Codex or another configured reviewer). A report must identify the exact project, task and source revision.

## Metadata

- Date:
- Project ID:
- Task ID:
- Reviewer / Agent:
- Provider / Model:
- Repository:
- Branch:
- Commit SHA or Pull Request:
- Files / diff / logs supplied:
- Question or review scope:

## Evidence and analysis

- Summary:
- Findings:
- Severity: Critical / High / Medium / Low / Info
- Status: Confirmed / Likely / Needs verification
- Reproduction steps or technical rationale:
- Impact:
- Recommended correction:
- Tests proposed or executed:
- Tests not run:
- Limitations and assumptions:

## Security review

- [ ] No API keys, passwords, tokens, sessions or private keys exposed.
- [ ] No real user data or backup archives included.
- [ ] No destructive command or out-of-scope file operation.
- [ ] No security control weakened or privilege escalation proposed.
- [ ] Network, dependency and paid-service use is within approved scope.

## Decision

- Verdict: APPROVE / REQUEST_CHANGES / COMMENT / NEEDS_EVIDENCE
- Can the change be integrated?
- Unresolved findings:
- Product Owner decision required:
- Evidence links:

## Rules

- Review a concrete commit or PR, not an unspecified project snapshot.
- Do not claim to have inspected private files unless they were actually supplied or access was verified.
- Distinguish static analysis from commands/tests actually run.
- A reviewer only advises; it cannot approve its own or another Agent's execution.
- Do not mark APPROVE while Critical/High findings remain unresolved unless the Product Owner explicitly accepts the risk.
