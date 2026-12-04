# Shared Media Processing Architecture

**Product:** MultiAiChat@LongLou V2  
**Status:** Implementation architecture / Junie handoff — not implemented  
**Scope:** Video Downloader + Video Analysis  
**Target:** `projects/multi-ai-chat-desktop-v2/`  
**Related specifications:** [Video Downloader](VIDEO_DOWNLOADER_WORKFLOW.md) · [Video Analysis](VIDEO_ANALYSIS_WORKFLOW.md)

## 1. Architecture decision

Implement **one shared Media Processing Layer** behind the existing Tauri host boundary. Keep Video Downloader and Video Analysis as two distinct user-facing workflows that consume shared capabilities.

- **Video Downloader owns:** URL-to-local-media acquisition, output/quality selection, destination, download queue, transfer progress, and completed-file actions.
- **Video Analysis owns:** source understanding, subtitle/transcript acquisition, audio extraction when needed, ASR, timestamped transcript, AI analysis, synthesis, and analysis result persistence.
- **Shared Media Processing Layer owns:** safe source inspection, extractor capability discovery, metadata/stream normalization, controlled media operations, temporary artifacts, media references, progress/cancellation primitives, and dependency diagnostics.

Do not implement separate copies of yt-dlp integration, FFmpeg process management, URL security, temporary-file management, or progress plumbing in the two workflows. Do not merge the two workflows into one mega-workflow. Do not add a second workflow engine, server, desktop shell, provider system, or model API.

This document defines intended contracts and behavior, not existing code paths. Junie must map them to the actual V2 source before editing.

## 2. Mandatory repository and source audit

Before implementation:

1. Confirm the checked-out repository, branch and working tree. Work only inside `projects/multi-ai-chat-desktop-v2/`; never modify the original project at `projects/multi-ai-chat-desktop/`.
2. Read repository `AI_CONTEXT.md`, `docs/product-development-workflow.md`, V2 `README.md`, `AI_CONTEXT.md`, `PROJECT_STATE.md`, this document and both workflow specifications.
3. Inspect the actual source tree, package scripts, Tauri capabilities/permissions, Rust command conventions, host API bridge, workflow/preset registry, session persistence, event/progress patterns, process execution utilities, tests and packaging configuration.
4. **Resolve stale documentation before coding:** the current V2 `PROJECT_STATE.md` contains references to `projects/multi-ai-chat-desktop/` and identifies the project as `multi-ai-chat-desktop`. Verify whether this is intentionally describing the imported source or is stale for V2. Do not infer V2 paths or current implementation state from it. Record the correct V2 source paths in the implementation plan and fix only the documentation that is demonstrably wrong.
5. Search for existing media, file, job, process, event and workflow abstractions. Reuse them where appropriate; do not create parallel abstractions because a proposed name differs.
6. Report exact integration points, reusable components, gaps, dependency/licensing findings and a short phased plan before making broad changes.

If a required host capability or security boundary does not exist, implement the smallest safe extension through the established boundary; do not bypass it from React or a provider WebView.

## 3. High-level component model

```text
Video Downloader UI ─┐
                     ├─ Existing workflow/UI layer
Video Analysis UI ───┘
                              │
                       Typed host API
                              │
                    Rust Media Coordinator
                    ├─ URL / SSRF Guard
                    ├─ Extractor Adapter (yt-dlp first)
                    ├─ Media Processor (FFmpeg)
                    ├─ Job + Progress Manager
                    ├─ Temporary Artifact Manager
                    ├─ Media Reference / Cache Index
                    └─ Dependency Capability Probe
                              │
                    Local filesystem / processes
```

The Rust backend is the trust boundary and owns subprocesses, filesystem access, URL validation, resource limits and cleanup. The React renderer receives typed, sanitized metadata and opaque media references. Provider WebViews must not receive filesystem privileges, subprocess access, raw cookies or internal host commands.

### 3.1 Capability interfaces

Adapt names to project conventions; these are conceptual responsibilities, not mandatory filenames:

- `inspectSource(url, options) -> SourceInspection`
- `startDownload(inspectionId, selection, destination) -> MediaJob`
- `startAnalysisPreparation(source, options) -> MediaJob`
- `getJob(jobId) -> MediaJobSnapshot`
- `cancelJob(jobId) -> CancelResult`
- `resolveMedia(mediaRef) -> AuthorizedMediaMetadata`
- `releaseMedia(mediaRef) -> ReleaseResult`
- `getMediaCapabilities() -> MediaCapabilities`

Do not expose arbitrary command execution, arbitrary filesystem paths, arbitrary executable names, or unrestricted URLs as generic host API operations. Validate every request in Rust even if the UI already validates it.

## 4. Shared data contracts

Use existing shared types if equivalent ones exist. Keep contracts versionable and avoid storing absolute paths in session JSON.

### 4.1 Source inspection

A normalized inspection should carry, where available:

- opaque `inspectionId`
- canonical source URL with sensitive query values redacted from display/logs
- extractor/platform key and human-readable source label
- title, duration, thumbnail reference and uploader where available
- available subtitle tracks and languages
- available media formats: format identifier, container, video/audio codecs, dimensions, frame rate, bitrate, audio language, estimated size and whether audio/video are separate
- capability state and actionable limitation
- inspection timestamp and expiry

Only advertise formats returned by the extractor and validated by the backend. Unknown size stays unknown. Never fabricate duration, quality or support.

### 4.2 Media reference

A media reference is an opaque, app-generated identifier, not a path supplied by the renderer. Its backend record should include:

- media reference ID and schema version
- owning session/job and creation time
- media kind (video, audio, transcript, thumbnail, keyframe or other explicitly supported artifact)
- verified local file identity/path held only by the backend
- detected container/codec/duration/size where available
- origin metadata and provenance (URL, extractor, selected format, acquisition time)
- lifecycle state, retention policy and optional content hash

Persist only stable references and safe metadata. Revalidate file existence and containment before every open/read operation. Do not trust a persisted path blindly after restart or file movement.

### 4.3 Job and progress

A job snapshot should expose a stable job ID, workflow owner, stage, state, progress, safe status message, timestamps, cancellation capability and sanitized error.

Suggested lifecycle:

`QUEUED → VALIDATING → INSPECTING / PREPARING → DOWNLOADING / EXTRACTING_AUDIO / TRANSCRIBING / CONVERTING → FINALIZING → COMPLETED`

Terminal alternatives: `FAILED`, `CANCELLED`, `PARTIAL`, `EXPIRED`.

- Progress events must include job ID, monotonic sequence or equivalent ordering, stage and optional byte/time metrics.
- Represent indeterminate progress honestly; do not invent percentages.
- Distinguish transfer progress from conversion, ASR and AI analysis progress.
- Handle late events after cancellation/completion without resurrecting a job.
- Keep event payloads small; never include transcript bodies, signed URLs, cookies or local absolute paths.
- Persist a compact final job summary, not a high-frequency event log.

### 4.4 Capability and failure classification

Normalize outcomes so both workflows can present consistent, actionable feedback. Suggested categories:

- `SUPPORTED`, `PARTIAL`, `UNSUPPORTED`
- `ACCESS_RESTRICTED`, `REGION_RESTRICTED`
- `INVALID_URL`, `UNSAFE_TARGET`, `REDIRECT_BLOCKED`
- `DEPENDENCY_MISSING`, `DEPENDENCY_INCOMPATIBLE`
- `NETWORK_ERROR`, `RATE_LIMITED`, `EXTRACTOR_ERROR`
- `DISK_FULL`, `PERMISSION_DENIED`, `OUTPUT_CONFLICT`
- `CANCELLED`, `TIMEOUT`, `PROCESS_CRASH`, `UNKNOWN_ERROR`

Map low-level errors to safe user-facing messages. Retain diagnostic codes and redacted technical details for troubleshooting.

## 5. Workflow-specific pipelines

### 5.1 Video Downloader

`URL → validate → inspect → user selects actual format/quality/destination → download → optional remux/merge/convert → verify output → register media reference → completed-file actions`

Requirements:
- Single URL is the MVP. Batch/playlist/channel operations remain deferred and opt-in.
- Inspection and download are separate actions; never download merely because a URL was pasted.
- MP4 is preferred only when a compatible source or safe remux/merge path exists. MP3 requires a compatible audio source and FFmpeg capability.
- Preserve original source when Original is selected. Avoid re-encoding when remuxing is sufficient.
- Write to a controlled temporary filename, verify output, then atomically move to the chosen destination. Do not leave a corrupt final file on failure.
- Never overwrite an existing file without explicit user confirmation.
- Retry only when the operation is safe; do not automatically restart a completed or partially finalized job.
- On completion expose open file, show in folder and explicit **Analyze video** handoff.

### 5.2 Video Analysis

`URL or existing media reference → inspect → choose least-cost valid source → acquire captions OR extract audio → optional ASR → normalize/timestamp transcript → chunk/context preparation → existing provider workflow → synthesis → persist analysis`

Requirements:
- Prefer official/available subtitles or captions when suitable; do not download the full video just to obtain captions.
- If captions are unavailable or unsuitable, obtain only the audio stream where possible; use FFmpeg to extract audio when necessary.
- Use local ASR only when required and after dependency/model availability and license checks. Do not silently download large models.
- Full video download is not the default analysis path. Use it only when a real visual-analysis feature needs frames/video and the user explicitly agrees to the storage/download implications.
- Preserve timestamps and source provenance through chunking and synthesis.
- AI analysis must distinguish transcript evidence, provider interpretation and unverified inference.
- Do not automatically upload local media/transcripts to an external provider. Explain what text/context will be sent and use the existing provider consent and send flow.
- Persist the normalized transcript/analysis with the current session using existing persistence conventions; do not store full media by default.

### 5.3 Explicit handoffs

- Downloader → Analysis: pass a validated opaque media reference and safe metadata. The analysis workflow resolves it through the host API; it does not re-download or re-transcribe valid reusable artifacts.
- Analysis → Downloader: expose a user-initiated action to download the source URL. Never infer permission to download merely because the user asked to analyze a URL.
- Both → existing workflows: use the existing workflow context/handoff mechanism. Preserve provenance and timestamp references.
- Handoffs must be explicit, visible, cancellable where appropriate and scoped to the current session. Never silently start another workflow or upload media.

## 6. Artifact storage, cache and lifecycle

Separate **temporary working artifacts** from **user-owned completed downloads**.

- Temporary files belong in an app-controlled per-job directory, not an arbitrary shared temp name.
- Completed downloads belong only in the user-selected destination.
- Reusable analysis artifacts (captions, normalized transcript, extracted audio when retained) should be session-linked and subject to a documented retention policy.
- Cache keys must include source identity, extractor/processing version and relevant options; URL alone is not a safe cache key.
- Cache hits must validate artifact existence, size and metadata, and obey expiry/staleness rules.
- Do not reuse restricted, incomplete, corrupted or stale results as valid.
- Avoid duplicate simultaneous jobs for the same source/options where safe; do not incorrectly coalesce jobs with different destinations or access contexts.
- Define maximum temporary storage, per-file size, duration, concurrency and cache retention defaults. Make limits configurable only through existing settings patterns.
- Clean temporary files on success, failure, cancellation, app shutdown/restart recovery and stale-job reconciliation.
- Never delete user-owned completed downloads during cache cleanup.
- Session deletion must not silently delete user downloads. Explain and confirm any destructive action.
- If a media reference becomes unavailable, show a recoverable missing-file state; do not silently fall back to a different file.

## 7. Security and privacy requirements

Treat URLs, redirects, extractor output, metadata, filenames, subtitles and media files as untrusted input.

### 7.1 URL and network protection

- Allow only explicitly supported HTTP/HTTPS URL flows; reject local file URLs, custom schemes, embedded credentials and unsupported protocols.
- Defend against SSRF: reject loopback, private, link-local, multicast, unspecified, reserved and cloud metadata destinations for IPv4 and IPv6.
- Resolve and validate DNS targets at connection time where possible; account for DNS rebinding and redirects. Revalidate every redirect and every resolved address, not just the initial hostname.
- Restrict extractor network protocols and external URL references. Do not allow a playlist/manifest to make the process fetch arbitrary internal resources.
- Enforce redirect count, response size, connection/read timeout and total job duration limits.
- Treat extractor-reported thumbnails, subtitle URLs and manifest URLs as untrusted; apply the same network policy before fetching them.
- Do not accept arbitrary local paths from a URL or extractor result.

### 7.2 Process and filesystem protection

- Invoke a fixed, verified executable using argument arrays; never interpolate user input into a shell command.
- Use controlled environment variables, working directories, executable paths and process permissions.
- Validate executable provenance, version and checksum before use. Do not execute binaries fetched from arbitrary URLs.
- Terminate the entire child process tree on cancellation/timeout; reap processes and clean up partial outputs.
- Validate destination path, filename, extension and canonical containment. Prevent traversal, symlink escape and overwrite races.
- Use safe temporary names and atomic finalization; avoid following attacker-controlled symlinks.
- Enforce disk-space and resource limits before and during work.
- Sanitize extractor metadata before displaying it in the UI.

### 7.3 Privacy and authorization

- No cookie import, browser profile scraping, password collection, provider WebView session reuse or stealth authentication.
- No DRM, paywall, login, age-gate, CAPTCHA, rate-limit, quota or private-content bypass.
- Do not log raw signed URLs, authorization headers, cookies, tokens, local absolute paths, transcript text or private metadata.
- Do not send media or transcripts to external services automatically. Keep provider submission within the existing explicit user action and provider workflow.
- Do not include downloaded media, private transcripts, debug bundles or test credentials in Git.
- Require user consent for large downloads, model downloads and any external data transfer.

## 8. Dependency strategy and Windows delivery

Candidate responsibilities:
- **yt-dlp:** primary multi-site inspection/extraction/download engine.
- **FFmpeg/ffprobe:** media probing, stream merge/remux, audio extraction and MP3 conversion.
- **whisper.cpp:** optional local ASR fallback for Video Analysis, not a downloader dependency.
- **Streamlink:** defer until a tested live-stream use case exists; not a generic fallback.
- Other extractors are not added merely to increase a platform count. Add an adapter only for a demonstrated gap and with maintenance, security and license review.

Before selecting or packaging a dependency, verify at the exact pinned revision:
- upstream maintenance/release state and official download location
- source license, binary/build configuration license and transitive notices
- checksum/signature/provenance and update process
- Windows x64 compatibility, process invocation and redistributable requirements
- whether the feature can work with a user-installed dependency or needs a managed app dependency

Do not bundle binaries or model weights until redistribution obligations are clear. Do not download or install executables/models silently. Provide a dependency diagnostic with detected version, availability and remediation. The UI must disable or explain features whose dependencies are unavailable.

## 9. User experience and accessibility

Keep both workflows in the existing application shell and workflow catalog. Do not create a separate application window or server.

Shared UI patterns:
- consistent URL inspection state and actionable restriction/error messages
- job progress with stage, cancel and terminal status
- clear distinction between transfer, conversion, ASR and AI analysis
- dependency readiness and missing-dependency guidance
- accessible labels, keyboard operation, localization and responsive layout
- no fake format choices, progress percentages or platform badges

Downloader-specific UI remains destination/format/quality/queue oriented. Analysis-specific UI remains objective/provider/transcript/timeline/synthesis oriented. The shared layer should not impose one combined screen.

## 10. Implementation phases

### Phase 0 — Audit and design confirmation
- Verify V2 source tree and stale project-state references.
- Map host API, Rust commands, event system, workflow registry, session persistence and tests.
- Verify yt-dlp/FFmpeg/whisper.cpp licensing, Windows packaging and dependency approach.
- Deliver a concise integration map and confirm the security design.

### Phase 1 — Shared safe foundation
- Typed host contracts and capability diagnostics.
- URL/SSRF validation, safe process runner and controlled working directories.
- Job lifecycle, progress, cancellation, timeout and cleanup.
- Media reference registry and safe artifact storage.
- Unit/integration tests for security and lifecycle.

### Phase 2 — Video Downloader MVP
- Inspect one URL and normalize metadata/formats.
- Download one selected format to user destination.
- MP4 where compatible; MP3 where FFmpeg/audio capability permits.
- Verify output, progress/cancel/retry, safe finalization and local-file actions.
- Register media reference and explicit Analysis handoff.

### Phase 3 — Video Analysis integration
- URL inspection with subtitle-first acquisition.
- Audio-only extraction and optional local ASR fallback.
- Timestamp normalization/chunking and existing provider workflow integration.
- Reuse downloader media references without duplicate downloads.
- Persist results and explicit handoff to existing workflows.

### Phase 4 — Hardening
- Windows packaging and dependency update process.
- Platform fixture matrix, failure recovery, cache expiry and stale-job cleanup.
- Performance/resource limits, accessibility and regression suite.
- Optional visual analysis only as a separately scoped feature with verified image-capable provider flow.

Do not expand scope to playlists, live recording, browser-cookie support, automatic cloud sync or visual scene understanding in the MVP.

## 11. Test matrix and definition of done

Tests must cover:

**URL and extractor**
- malformed URL, unsupported scheme, embedded credentials, redirect chain, DNS rebinding/private target, localhost/IPv6/local network and unsafe manifest references
- supported, partial, unsupported, restricted, rate-limited and extractor-changed fixtures
- metadata/format parsing, unknown size and missing fields

**Process and job lifecycle**
- missing executable, incompatible version, process crash, timeout, cancellation during each stage, child-process-tree termination and late progress event
- disk full, permission denied, filename collision, traversal, symlink escape, partial output, atomic finalization and cleanup
- bounded concurrency, duplicate jobs and safe retry

**Media and handoff**
- MP4 remux/merge compatibility and unsupported codec/container combinations
- MP3 conversion, missing FFmpeg and audio-only sources
- captions-first analysis, audio-only fallback, ASR failure, timestamp preservation and long-transcript chunking
- downloader-to-analysis reuse, analysis-to-download explicit action, existing workflow handoff and missing media reference
- session restart, deleted session, expired cache and missing file

**Regression and integration**
- existing Free, Debate, Consult, Coding, Roundtable and Brainstorm workflows
- provider WebView isolation, existing send/receive behavior and session persistence
- UI accessibility/localization and Windows path behavior

Definition of done:
1. Both workflows remain separate and are discoverable in the existing catalog.
2. Both use one shared backend media layer and one safe process/URL boundary.
3. Downloader performs real inspection and local output for the agreed tested cases.
4. Analysis uses captions-first/audio-only fallback and does not download full video unnecessarily.
5. Handoffs are explicit and reuse validated media/transcript artifacts.
6. Progress, cancellation, error states, cleanup and restart recovery are tested.
7. Security tests cover SSRF, process arguments, filesystem boundaries and secret redaction.
8. Existing workflows and provider WebViews remain regression-clean.
9. Windows dependency setup and exact license/notice obligations are documented.
10. All verification commands are actually run; report exact results. No claim of universal platform support.
11. Changed files, known limitations and evidence are presented for Product Owner review. No release/deploy/merge unless explicitly authorized.

## 12. Junie execution protocol

1. Read this architecture and both workflow documents, then audit the actual source. Do not start by generating a new app or a parallel engine.
2. First respond with: current branch/working-tree state, exact source integration points, stale documentation findings, reusable code, missing primitives, dependency/license findings, risks and a phased plan.
3. Wait for the implementation task/approval if the audit reveals a destructive change, permission expansion, dependency redistribution uncertainty or a change outside V2.
4. Implement incrementally, starting with tests and the shared safe backend foundation.
5. Keep all code changes in `projects/multi-ai-chat-desktop-v2/`; do not modify the original project or unrelated repository files.
6. Do not add authentication bypass, browser cookies, arbitrary shell execution, hidden uploads or unsupported platform claims.
7. Run the real commands in the current V2 `package.json` and Rust test/build configuration. Report commands and outcomes exactly; do not infer success from earlier snapshots.
8. Update the two workflow specs, V2 project docs and repository file map only where the implementation actually changes their truth.
9. Report changed files, architectural decisions, dependencies and licenses, tests, manual Windows checks, limitations and follow-up work.
10. Do not merge, release, deploy or claim the feature is complete without Product Owner approval.

**This document is an implementation specification. It is not evidence that any media feature or shared backend layer currently exists.**
