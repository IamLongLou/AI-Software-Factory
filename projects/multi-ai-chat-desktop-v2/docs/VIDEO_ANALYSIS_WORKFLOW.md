# Video Analysis Workflow — Product & Technical Direction

**Project:** MultiAiChat@LongLou V2  
**Status:** Product direction / implementation handoff — not implemented  
**Owner:** Product Owner  
**Target project:** `projects/multi-ai-chat-desktop-v2/`

## 1. Goal

Add **Video Analysis (Phân tích video)** as a distinct workflow in the existing MultiAiChat@LongLou application.

It must appear alongside the existing workflows/presets (Free, Debate, Consult, Coding, Roundtable, Brainstorm). It is not a standalone application, a new AI provider, a separate orchestration engine, or merely a generic attachment input.

After Video Analysis produces a reusable result, the user can explicitly continue with an existing workflow using that result as context.

## 2. Product behavior

### Input
- User selects Video Analysis.
- User pastes a video/page URL.
- Optional: user enters a question or analysis objective.
- User chooses from the AI providers already available in the application.

### Processing pipeline
1. Validate URL and determine whether an extractor is available.
2. Retrieve available metadata and subtitles/captions.
3. Prefer existing subtitles/captions when accessible.
4. If no usable transcript exists and media access is permitted, extract audio and run local speech-to-text.
5. Normalize transcript into timestamped segments.
6. Send bounded transcript/context to selected existing AI providers through the existing workflow engine.
7. Synthesize results while preserving source references and timestamps.
8. Save the analysis result in the current session using existing persistence/snapshot conventions.

### Result structure
- Source URL and video title
- Uploader/channel when available
- Duration and detected language when available
- Extraction method and processing status
- Timestamped transcript segments
- Executive summary
- Main topics and key points
- Claims, arguments, examples and evidence mentioned in the video
- Timeline
- Unclear, unsupported or potentially disputed points
- Final synthesis
- Explicit distinction between transcript evidence and AI inference

Do not invent transcript text, evidence, speaker identity, timestamps or visual observations. If only audio/transcript was analyzed, clearly state that visual content was not analyzed.

## 3. Multi-platform support strategy

Use **yt-dlp** as the primary extractor candidate:
- Project: https://github.com/yt-dlp/yt-dlp
- Supported-sites documentation: https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md
- README: https://github.com/yt-dlp/yt-dlp#readme

Target platform families to test:

### Priority A — first integration targets
- YouTube: standard videos and Shorts; playlists/livestreams are separate cases and must not be assumed in MVP.
- Facebook: public video URLs and Reels where extractor/access conditions allow.
- Instagram: Reels and video posts where extractor/access conditions allow.
- TikTok: individual video URLs where extractor/access conditions allow.
- Vimeo: public video URLs where extractor/access conditions allow.

### Priority B — additional extractor coverage
- X (Twitter)
- Reddit
- Twitch VODs and clips
- Bilibili
- Dailymotion
- Rumble
- Odysee
- PeerTube instances
- Internet Archive video records
- TED video pages
- VK

### Generic URL fallback
Try yt-dlp's generic extractor for other supported web pages and direct media URLs. A URL must not be advertised as supported merely because it is syntactically valid or belongs to a known domain.

### Important support semantics
- The yt-dlp supported-sites list is an extractor catalogue, not a guarantee that every URL works.
- Support varies by content type, region, authentication, age restrictions, privacy, platform changes and rate limits.
- Do not promise universal extraction from Facebook, Instagram, TikTok or any other platform.
- Build a capability check and report per-URL outcomes: supported, partially supported, unsupported, access restricted, dependency missing, or temporarily failed.
- Keep platform support data testable and updateable; avoid hardcoding a claim that all URLs on a domain work.
- Do not bypass login, paywalls, DRM, CAPTCHA, age gates, rate limits, quotas or other platform protections. Do not silently reuse browser cookies, account sessions or profile data.

## 4. Open-source processing components

### 4.1 yt-dlp — extraction
- Repository: https://github.com/yt-dlp/yt-dlp
- Role: URL extraction, metadata, available subtitles/captions and permitted media/audio retrieval.
- Must capture extractor errors and distinguish unsupported URLs from access restrictions and transient failures.

### 4.2 FFmpeg — media processing
- Website: https://ffmpeg.org/
- Source: https://github.com/FFmpeg/FFmpeg
- Role: audio extraction, resampling and conversion to ASR-compatible formats.
- Keep processing bounded by configurable duration, file-size and disk-space limits.

### 4.3 whisper.cpp — local speech recognition
- Repository: https://github.com/ggml-org/whisper.cpp
- Role: offline transcription fallback when no usable subtitles/captions are available.
- Output timestamped segments and detected language where available.
- Model download must be explicit, show model size, and require user confirmation.
- Provide configurable model choices and clear CPU/GPU requirements.
- Do not require a paid API or API key for this local transcription path.

### 4.4 Optional future visual analysis
- PySceneDetect: https://github.com/Breakthrough/PySceneDetect
- Role: scene boundary detection and keyframe selection.
- Not required for MVP.
- Extracting keyframes is not equivalent to AI visual understanding. Only claim visual analysis if an actual supported image-to-provider path is implemented and verified.
- OCR and frame understanding are future scope, not MVP acceptance criteria.

## 5. Integration with the existing application

Reuse the existing:
- Tauri 2 shell and Rust backend
- React/TypeScript UI
- Host API boundary
- Workflow graph engine and executor
- Preset catalog and workflow selection UI
- Provider WebViews and adapters
- Bridge/message contracts
- Session persistence and snapshot/replay mechanisms

Inspect the actual V2 source before implementation. Candidate areas include:
- `shared/types.ts`
- `shared/constants.ts`
- `src/workflow/`
- `src/workflow/graph/`
- `src/ui/presetCatalogData.ts`
- `src/ui/PresetCatalog.tsx`
- `src/ui/InputBar.tsx`
- `src/host/`
- `src-tauri/src/`

These are investigation entry points, not a predetermined file-change list. Follow the actual source structure and existing conventions.

**Architecture constraints**
- Add Video Analysis through the current workflow/preset/graph system.
- Do not create a second workflow engine or a separate backend server.
- Do not replace provider WebViews with API-based model calls.
- Do not run extraction inside an untrusted provider WebView.
- Frontend must call only approved host APIs; Rust backend owns process execution.
- Keep all existing workflows and their behavior backward-compatible.

## 6. Workflow stages and state

Suggested logical stages:
1. `VALIDATING_URL`
2. `CHECKING_EXTRACTOR`
3. `FETCHING_METADATA`
4. `FETCHING_SUBTITLES`
5. `EXTRACTING_AUDIO` (only when needed)
6. `TRANSCRIBING` (only when needed)
7. `NORMALIZING_TRANSCRIPT`
8. `ANALYZING`
9. `SYNTHESIZING`
10. `COMPLETED`

Also handle `FAILED`, `CANCELLED`, `PARTIAL` and dependency-missing conditions. Map these to existing app state conventions if equivalent states already exist; do not introduce redundant state models.

Progress must be meaningful and stage-based. Support cancellation, timeout, cleanup and retry only where safe.

## 7. Transcript normalization and context management

Use a stable internal representation conceptually equivalent to:

- `sourceUrl`
- `title`
- `description?`
- `uploader?`
- `durationSeconds?`
- `language?`
- `extractorKey?`
- `extractionMethod` (provided subtitles / automatic subtitles / local ASR)
- `segments[]`: start time, end time, text
- `processingStatus`
- `createdAt`

Adapt names and types to existing project conventions; do not duplicate an existing media/transcript type.

For long videos:
- Split transcript into bounded chunks while preserving order and timestamps.
- Avoid splitting sentences where practical.
- Summarize chunks before final synthesis when context limits require it.
- Preserve references from synthesized claims to transcript segments/timestamps.
- Avoid sending the full transcript repeatedly to every workflow if a compact reusable context is sufficient.
- Store the source and analysis result using existing session persistence; avoid storing full media files by default.

## 8. Continue with existing workflows

After Video Analysis completes, expose an explicit user action such as **Continue with workflow**.

Supported destinations:
- Debate: challenge and evaluate claims from the video.
- Consult: assess content and produce recommendations.
- Coding: analyze programming/technical tutorials and derive implementation guidance.
- Roundtable: multi-provider discussion of the analyzed content.
- Brainstorm: develop ideas based on the content.
- Free: ask selected providers independently about the content.

On transition:
- Preserve the current session and source URL.
- Pass the normalized analysis/context into the existing workflow context mechanism.
- Do not re-download or re-transcribe when valid analysis data is already available.
- Do not auto-send to another workflow without explicit user action.
- Keep original provider outputs and final synthesis distinguishable.

## 9. UI requirements

Add a Video Analysis card/preset to the existing workflow catalog. Preserve the existing layout and all current workflow cards.

The workflow view should provide:
- URL input
- Optional analysis objective
- Existing provider selection
- Analyze action
- Stage/progress display
- Cancel action
- Clear errors and retry guidance
- Video metadata
- Summary and key points
- Timestamped timeline/transcript
- Open-source link
- Continue-with-workflow action

Follow current localization, accessibility, responsive layout and component conventions. Do not create a separate application shell.

## 10. Security, privacy and process execution

- Execute yt-dlp, FFmpeg and whisper.cpp only from the trusted Rust/Tauri backend.
- Never invoke a shell command by interpolating user-controlled strings.
- Use executable plus separate argument arrays; validate every argument.
- Restrict URL schemes to approved HTTP/HTTPS flows.
- Defend against SSRF, localhost/private-network targets, redirects to internal addresses, unsafe protocols and local-file access.
- Apply time, file-size, duration, concurrency and temporary-storage limits.
- Support process cancellation and terminate child processes reliably.
- Clean up temporary media/audio files on success, failure and cancellation.
- Do not log transcript contents, private URLs, credentials, cookies or personal data.
- Do not automatically upload media or transcripts to external services.
- Do not access browser profiles/cookies or provider login sessions.
- Do not grant Tauri permissions to provider WebViews.
- Require user consent before downloading large media or model files.
- Provide dependency status and clear installation/configuration guidance.

## 11. Licensing and supply-chain checks

Before selecting or packaging any executable/model:
- Pin a version and record the official source URL.
- Inspect the exact license for the source, binary distribution and model weights independently.
- Record transitive dependencies and required notices.
- Verify checksums/provenance for downloaded binaries.
- Do not assume a repository's source license automatically covers every prebuilt binary or model.
- Preserve existing project LICENSE and NOTICE files.
- Add third-party notices where required.
- Do not bundle binaries until licensing and distribution obligations have been reviewed.

Useful references:
- yt-dlp: https://github.com/yt-dlp/yt-dlp
- FFmpeg legal: https://ffmpeg.org/legal.html
- whisper.cpp: https://github.com/ggml-org/whisper.cpp
- PySceneDetect: https://github.com/Breakthrough/PySceneDetect

## 12. Delivery phases

### MVP
- New Video Analysis workflow/preset and graph.
- URL validation and yt-dlp metadata/subtitle extraction.
- FFmpeg audio extraction.
- whisper.cpp fallback.
- Timestamped transcript normalization.
- AI analysis through existing providers/workflow engine.
- Final synthesis.
- Session persistence.
- Explicit handoff to existing workflows.
- Safe progress, cancellation, errors and cleanup.

### Phase 2
- Better long-video chunking and synthesis.
- Cache/reuse and stale-result handling.
- Broader platform test fixtures and diagnostics.
- Improved transcript search and timeline navigation.

### Phase 3
- Scene detection and keyframes.
- OCR and visual analysis only after a real image-capable provider integration is verified.
- Additional platform extractors based on user demand and test evidence.

## 13. Test requirements

Use synthetic fixtures; do not use personal accounts or real private media in automated tests.

Test at minimum:
- URL validation and unsafe URL rejection.
- Supported/unsupported extractor results.
- Metadata and subtitle parsing.
- Automatic subtitle fallback behavior.
- ASR invocation and failure handling.
- Timestamp normalization.
- Long transcript chunking and context sizing.
- Workflow graph registration and execution.
- Provider failures and partial results.
- Cancellation, timeout and child-process cleanup.
- Session persistence and reuse.
- Handoff to Debate, Consult, Coding, Roundtable, Brainstorm and Free.
- Regression tests for every existing workflow.

Run the commands defined by the actual V2 `package.json`. Report only checks that were actually executed. Do not claim live platform compatibility from unit tests alone.

## 14. Acceptance criteria

The feature is ready for Product Owner review only when:
1. Video Analysis appears as its own workflow in the existing catalog.
2. It executes through the existing workflow engine.
3. At least the agreed MVP platform cases have reproducible tests.
4. Subtitle-first and local-ASR fallback paths work.
5. Transcript and timeline preserve timestamps.
6. Analysis distinguishes source evidence from AI inference.
7. Results persist in the current session.
8. User can explicitly continue with existing workflows without reprocessing the video.
9. Existing workflows remain regression-clean.
10. Dependency, licensing, privacy and platform limitations are documented.

## 15. Junie implementation instructions

1. Read this document and the current V2 project docs/source.
2. Audit the actual code and report exact integration points before editing.
3. Identify risks, especially Tauri process execution, URL/SSRF safety, platform limitations and packaging licenses.
4. Propose a short phased plan.
5. Implement the MVP in small, reviewable changes.
6. Add tests and update technical documentation.
7. Run the real project verification commands.
8. Report changed files, dependencies/licenses, test evidence, known limitations and Windows setup instructions.

Do not modify the original project at `projects/multi-ai-chat-desktop/`. Do not merge, release, deploy or claim unverified support. Preserve all existing functionality.

**This document is product direction and implementation scope, not evidence that the feature has already been implemented.**

## Shared media architecture

Implementation must follow [Shared Media Processing Architecture](MEDIA_PROCESSING_ARCHITECTURE.md) for URL safety, media references, job lifecycle, artifact retention, dependency boundaries, progress/cancellation and explicit workflow handoffs. Video Analysis remains responsible for transcript acquisition, ASR, timestamped analysis and synthesis; it must reuse shared extraction/process primitives rather than implementing a separate media engine. In particular, use captions first and audio-only extraction when possible; do not download the full video by default.
