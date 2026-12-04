# Video Downloader — Product & Technical Direction

**Product:** MultiAiChat@LongLou V2  
**Status:** Product direction / implementation handoff — not implemented  
**Target:** `projects/multi-ai-chat-desktop-v2/`  
**Related workflow:** [Video Analysis](VIDEO_ANALYSIS_WORKFLOW.md)

## 1. Goal

Add a dedicated **Video Downloader** capability to MultiAiChat@LongLou V2. The user pastes a URL, the app inspects what can be accessed, presents available formats/quality, and downloads an authorized media resource to a user-selected local folder.

The downloader is separate from Video Analysis:
- Downloader obtains and saves media.
- Video Analysis extracts/transcribes and analyzes content.
- After a successful download, the user may explicitly hand the media to Video Analysis.
- Neither workflow silently starts the other.

Do not promise that every URL on every platform can be downloaded. The goal is broad, honest, capability-based coverage using maintained open-source extractors.

## 2. User experience

1. Paste a URL.
2. Select **Inspect link**.
3. Show the resolved title, source/platform, duration, thumbnail when available, available streams/formats, estimated file size when known, and any access limitations.
4. Select output:
   - **Video:** MP4 preferred; offer original/container alternatives only when actually available.
   - **Audio:** MP3; optionally M4A/Opus/WAV when supported.
   - **Original:** preserve the source format without unnecessary conversion.
5. Select quality from actual available formats (Best, 1080p, 720p, 480p, etc.). Never show an unavailable quality as selectable.
6. Select destination folder and start download.
7. Show progress, speed, downloaded/total bytes when known, queue state, errors, retry and cancel.
8. On completion, provide **Open file**, **Show in folder**, and **Analyze video** actions.

Support one URL first. Playlist/batch download, channel subscriptions and scheduled downloads are later scope and must be opt-in.

## 3. Open-source project landscape

Use these projects as implementation candidates and reference implementations. Do not copy a whole application or assume its license permits embedding. Before adoption, verify current maintenance, exact license, dependency licenses, release provenance, platform support and security posture at the selected revision.

### 3.1 Core extraction and processing

| Project | Repository | Proposed role | Decision |
|---|---|---|---|
| yt-dlp | https://github.com/yt-dlp/yt-dlp | Multi-site URL extraction, metadata, format discovery, subtitles and permitted media download | **Primary engine candidate** |
| FFmpeg | https://github.com/FFmpeg/FFmpeg | Merge separate audio/video streams, remux, extract audio, convert to MP4/MP3 where technically possible | **Primary media processor** |
| Streamlink | https://github.com/streamlink/streamlink | Live-stream and supported streaming-protocol handling | Optional specialist adapter; not a general replacement |
| lux | https://github.com/iawia002/lux | Go-based multi-site downloader | Alternative engine to benchmark, not required for MVP |
| gallery-dl | https://github.com/mikf/gallery-dl | Image/gallery and selected site media retrieval | Optional future media type; not a core video engine |

### 3.2 Existing applications to study for UX and integration patterns

| Project | Repository | What to inspect |
|---|---|---|
| MeTube | https://github.com/alexta69/metube | yt-dlp web UI, format selection, queue and download status |
| Cobalt | https://github.com/imputnet/cobalt | URL-first UX, API boundary, format handling and deployment model |
| Youwee | https://github.com/vanloctech/youwee | Desktop downloader UX and AI/video workflow adjacency |
| ArcDLP | https://github.com/archisvaze/arcdlp | Desktop packaging and bundling of downloader dependencies |
| OmniDL | https://github.com/DzarelDeveloper/OmniDL | URL inspection → preview → download interaction |
| Media Downloader | https://github.com/denethsec/media-downloader | Desktop download controls and progress UX |

These are research references, not pre-approved dependencies. Prefer reusing a library/engine behind the existing V2 UI over embedding another complete desktop app or running a separate web server.

## 4. Recommended architecture

Reuse the existing Tauri 2 + React/TypeScript + Rust application and its established host boundary.

- **Frontend:** URL input, inspect result, actual format/quality options, destination selection, queue and progress.
- **Approved host API:** typed inspect/start/pause-or-cancel/status/open-file operations; validate all inputs and outputs.
- **Rust backend:** owns extractor invocation, process lifecycle, file writes, FFmpeg invocation, cancellation and cleanup.
- **Primary extractor:** yt-dlp, invoked with argument arrays (never shell-interpolated command strings).
- **Media processing:** FFmpeg only when merging/remuxing/extracting/converting is required.
- **Optional adapters:** Streamlink or another extractor only after a concrete unsupported use case and a security/license review.
- **Storage:** user-selected destination; temporary working directory with cleanup; no automatic cloud upload.

Do not create a second workflow engine, separate server, new provider, or parallel application. Do not run extraction from a provider WebView or renderer process.

## 5. Platform support and truthful capability reporting

Start with test fixtures for common public URLs from YouTube, Vimeo, TikTok, Instagram, Facebook, X, Reddit, Twitch, Bilibili, Dailymotion, Rumble and PeerTube. This is a test priority list, not a promise that every content type on each platform works.

Use yt-dlp's extractor catalogue and generic extractor as discovery aids, not guarantees. Support depends on the exact URL, extractor, region, network, content visibility, platform changes, rate limits and legal access conditions.

Return a structured result such as:
- `SUPPORTED`
- `PARTIAL`
- `UNSUPPORTED`
- `ACCESS_RESTRICTED`
- `DEPENDENCY_MISSING`
- `TEMPORARY_FAILURE`

Explain the actionable reason without exposing secrets. Do not claim a platform is universally supported based on its domain or a single passing fixture.

Never bypass DRM, paywalls, login, age gates, CAPTCHA, rate limits, quotas, private-content controls or other access protections. Do not silently import browser cookies, passwords, account profiles or provider WebView sessions. If a source requires authentication, report that limitation rather than collecting credentials or session data.

## 6. Output and format rules

- MP4 is a preferred output, not a guarantee. Some sources provide separate audio/video streams; use FFmpeg to merge only when the streams are accessible and compatible.
- MP3 requires audio extraction/transcoding and FFmpeg support. Preserve the original audio when the user chooses Original.
- Display only formats and quality levels confirmed by inspection.
- Clearly distinguish source format from converted output.
- Report conversion failures separately from download failures.
- Avoid unnecessary re-encoding; prefer remuxing when possible to preserve quality.
- Show estimated size only when the extractor provides a reliable value; otherwise say it is unknown.

## 7. Security, privacy and resource limits

- Treat every submitted URL and redirect as untrusted.
- Prevent SSRF and access to loopback, private, link-local, metadata and other prohibited network ranges; revalidate redirects and resolved addresses.
- Restrict protocols and schemes to explicitly supported safe cases; reject arbitrary local paths and dangerous URL schemes.
- Invoke subprocesses without shell interpolation; use fixed executable paths, argument arrays, bounded environment and controlled working directories.
- Apply configurable time, file-size, disk-space, concurrency and redirect limits.
- Validate output paths; prevent traversal and overwrite without explicit confirmation.
- Support cancellation, process-tree termination, temporary-file cleanup and safe retry.
- Do not log signed URLs, credentials, cookies, tokens or private metadata.
- Do not send downloaded media to external services automatically.
- Keep downloads local unless the user explicitly chooses otherwise.
- Use synthetic/public test fixtures; do not commit downloaded media or personal data.

## 8. Packaging, licensing and supply chain

Before bundling yt-dlp, FFmpeg or any other executable:
- Verify the exact upstream license and build configuration; FFmpeg licensing can vary by enabled components and build options.
- Check redistribution terms for binaries, codecs, libraries and platform-specific dependencies.
- Pin versions and record source URL, release/tag, checksum, build provenance and notices.
- Provide a dependency update process and vulnerability review.
- Keep third-party notices and attribution accurate.
- Do not assume that the V2 project's license automatically covers bundled third-party components.
- Prefer official, verifiable releases or reproducible builds; do not download arbitrary executables at runtime without integrity verification.

## 9. MVP boundary

### Include
- Single URL inspection.
- Metadata and available format discovery.
- Video download with best available quality and selected common quality when present.
- Audio-only download as MP3 when FFmpeg is available.
- User-selected output folder.
- Progress, cancel, error classification and safe retry.
- Local file completion actions.
- Explicit handoff to Video Analysis.

### Defer
- Playlist/channel/bulk downloads.
- Scheduled or monitored downloads.
- Browser extension and browser-cookie integration.
- Live-stream recording unless separately designed and tested.
- Gallery/image downloading.
- Subtitle translation, media editing and transcoding presets beyond MP3/MP4.
- Automatic cloud sync or upload.

## 10. Acceptance criteria

1. A user can paste a supported public URL and inspect real metadata and available formats.
2. The UI never offers a format/quality absent from the inspection result.
3. A permitted video can be saved locally in a supported format; MP4 is offered when a compatible stream/remux/merge path exists.
4. Audio-only MP3 output works when FFmpeg and a compatible audio source are available.
5. Progress, cancel, failure reason and retry behavior are observable and tested.
6. Unsupported/restricted URLs fail safely with an honest explanation.
7. No login, DRM, paywall, CAPTCHA, age-gate or rate-limit bypass is implemented.
8. Existing workflows, provider WebViews, session persistence and Video Analysis remain backward-compatible.
9. Video Analysis handoff is explicit and reuses the local file without silently uploading it.
10. Automated tests use synthetic fixtures or authorized public test media; no personal account/session data is stored.

## 11. Junie implementation instructions

1. Read the current V2 README, AI_CONTEXT, project state (if present), workflow/preset catalog, host API, Rust command/process patterns, tests and the related Video Analysis direction before editing.
2. Verify the actual repository tree; paths named in this document are conceptual boundaries, not guaranteed filenames.
3. Audit yt-dlp, FFmpeg and shortlisted UI projects at current upstream revisions. Record verified licenses, maintenance signals, Windows packaging approach and known limitations.
4. Implement the smallest MVP through existing V2 conventions. Keep changes inside `projects/multi-ai-chat-desktop-v2/`; do not modify the original project at `projects/Du-an-mau/`.
5. Add typed host contracts, input validation, SSRF defenses, process safety, cancellation, cleanup and tests before enabling arbitrary URL downloads.
6. Run the project's actual verification commands and report exact results. Do not claim end-to-end platform support without tested fixtures.
7. Update project documentation and file map as required. Do not merge, release or deploy unless the Product Owner explicitly authorizes it.


## Shared media architecture

Implementation must follow [Shared Media Processing Architecture](MEDIA_PROCESSING_ARCHITECTURE.md) for URL safety, extractor contracts, media references, job lifecycle, artifact retention, dependency boundaries, progress/cancellation and explicit workflow handoffs. Video Downloader remains responsible for format/quality selection, destination, transfer queue and completed local files; it must reuse the shared extractor, process runner and artifact manager rather than implementing parallel infrastructure. The handoff to Video Analysis must pass a validated media reference and require an explicit user action.
