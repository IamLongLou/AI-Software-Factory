# YandexGPT — Independent API Reviewer qua GitHub

**Trạng thái:** Định hướng đã duyệt · **Chưa triển khai**  
**Vai trò:** Blind Independent Review + Debate/Counter-review · **Quyết định cuối:** Product Owner.

## 1. Mục tiêu và ranh giới

YandexGPT là **API reviewer độc lập** cho requirement, architecture, docs và PR; không thay ChatGPT, không phải coding agent, không tự sửa source/merge/deploy.

Đây **không phải AI Advisor 02 dạng Web peer**. Web peer cần website riêng, shared Project Context + Live Discussion + Work State và khả năng hoạt động độc lập/song song; provider cho vai trò đó vẫn mở (Gemini Web là candidate, chưa chốt).

Mục tiêu: blind review → ChatGPT Web đưa quan điểm → YandexGPT phản biện → PO quyết định. Không dùng majority vote thay evidence.

## 2. Trạng thái và quyền

**Đã duyệt về định hướng:** YandexGPT Independent API Reviewer; blind review + counter-review; kích hoạt manual/automatic qua GitHub; mặc định read-only, chỉ xuất report.

**Chưa xác minh/triển khai:** Yandex Cloud account/billing/quota/model; API key/folder/model URI/IAM; GitHub Actions/secrets/token; ChatGPT Web automation/OpenAI API runtime; chi phí, chất lượng và context limit trên repo thật.

Tài liệu này không cấp phép tạo account/key/secret, bật billing hoặc chạy workflow. Chỉ triển khai khi PO yêu cầu riêng và các điều kiện API/security được xác minh.

## 3. Vai trò

| Thành phần | Vai trò/quyền |
|---|---|
| Product Owner | Phê duyệt scope, dữ liệu, ngân sách và quyết định cuối |
| ChatGPT Web | Cố vấn chính; đọc Review Packet, phân tích và phản biện |
| YandexGPT API | Blind reviewer + counter-review; chỉ đọc context được cấp, xuất report |
| GitHub | Versioned source, PR, comment và artifacts |
| GitHub Actions | Trigger/context builder/API adapter; least privilege, không sửa source |
| Orchestration tương lai | Chỉ xem xét nếu nhu cầu Level 2–3 được chứng minh; tuân MEM-007 |

Yandex API model không phải Agent có quyền terminal/filesystem/Git.

## 4. Luồng kiến trúc

**PR/PO request → xác minh actor/repo/SHA → context allowlist + secret scan → Yandex blind review → Review Report + Debate Packet gắn head SHA → ChatGPT Web review → PO/người dùng chuyển quan điểm → Yandex counter-review → PO decision.**

Không chạy model local. GitHub Actions hoặc cloud runtime đã duyệt gọi API.

### Vòng A — Blind Independent Review

Yandex chỉ nhận:
- Goal, acceptance criteria, PR metadata, base/head SHA.
- Diff giới hạn kích thước.
- Tài liệu liên quan được allowlist.
- Review request và output schema.

Không cấp quan điểm ChatGPT trước vòng A để giảm anchoring. Output: change summary; finding (Critical/High/Medium/Low/Info) có file/line/evidence/impact/recommendation; assumptions/open questions; confidence và limitations.

### Vòng B — Debate / Counter-review

Đầu vào: report vòng A + quan điểm ChatGPT + điểm cần đối chiếu. Yandex phải phân biệt agreement/dissent/unknown, phản biện cả ChatGPT lẫn kết luận của chính nó, dẫn claim/evidence và đề xuất test phân xử. Không tự đóng finding hoặc quyết định merge.

### ChatGPT Web integration

Giai đoạn đầu là human-mediated:
1. Actions đăng Review Report/Debate Packet.
2. ChatGPT Web đọc packet và đưa ý kiến.
3. PO/người dùng gắn ý kiến vào PR comment hoặc review artifact.
4. PO kích hoạt Yandex vòng B.

Tự động hóa vòng B cần OpenAI API/runtime riêng, credential, ngân sách, quyền và data policy được duyệt. ChatGPT Web subscription không phải OpenAI API credential.

## 5. Trigger và idempotency

**Manual:** workflow_dispatch hoặc command comment (ví dụ `/advisor-review`, `/advisor-debate`). Xác minh actor, repo, PR/ref và trạng thái input; chống lặp.

**Automatic:** `pull_request.opened`, `synchronize`, `reopened`, `ready_for_review`. Không tự chạy trên mọi commit `main`; không để workflow tự comment tạo loop. PR bot chỉ chạy khi policy cho phép.

Một independent review/head SHA; SHA đổi thì tạo review mới và đánh dấu cũ SUPERSEDED. Debate tối đa một lượt cho mỗi cặp review/ChatGPT position, trừ khi PO yêu cầu tiếp.

## 6. Yandex Cloud — config và security

Cấu hình ngoài source:
- `YANDEX_CLOUD_API_KEY`: service-account API key.
- `YANDEX_FOLDER_ID`: folder ID.
- `YANDEX_MODEL_URI`: model URI đã xác minh.
- `YANDEX_API_BASE_URL`: endpoint/API version đã xác minh.

Tham chiếu cần kiểm tra lại khi triển khai:
- Base URL ví dụ OpenAI Agents SDK: `https://ai.api.cloud.yandex.net/v1`.
- Model URI mẫu: `gpt://<folder_ID>/yandexgpt/latest` — không chứng minh model đã bật.
- Auth header: `Authorization: Api-Key <API_KEY>`.
- Text Generation: tài liệu IAM nêu scope `yc.ai.languageModels.execute`; role thực tế (tài liệu security có `ai.languageModels.user`) phải xác minh theo API/account.
- Quota công bố không đồng nghĩa quota thực tế của folder/account.

**Least privilege:** service account riêng; key scope/time-limited; secret lưu GitHub Actions Secrets/secret manager, không vào prompt/repo/log/artifact; không dùng cloud admin credential; rotate/revoke khi lộ.

Nguồn chính thức:
- [API key/scope](https://yandex.cloud/en/docs/iam/concepts/authorization/api-key)
- [Quotas/limits](https://yandex.cloud/en/docs/overview/concepts/quotas-limits)
- [AI Studio API](https://yandex.cloud/en/docs/ai-studio/)
- [OpenAI Agents SDK example](https://yandex.cloud/en/docs/tutorials/serverless/streaming-openai-agent)
- [AI security/IAM roles](https://yandex.cloud/en/docs/security/standard-ai/all)

Endpoint, API version, URI, IAM role/scope phải được kiểm tra trong tài khoản trước khi workflow chạy.

## 7. GitHub Actions — quyền và pipeline

**Permissions:** mặc định `contents: read`, `pull-requests: read`; chỉ cấp `pull-requests: write`/`issues: write` khi đăng report. Không cấp contents write, admin, merge, deploy hoặc quyền không cần thiết.

Không dùng `pull_request_target` để chạy code fork không tin cậy với secrets/write permission. PR từ fork không nhận secrets; nếu không thể bảo đảm thì yêu cầu manual run trên ref tin cậy.

**Pipeline:**
1. Verify actor/repository/PR/base SHA/head SHA.
2. Lấy diff cố định theo head SHA.
3. Chọn context theo allowlist; không tải toàn repo mặc định.
4. Secret scan/redaction; loại personal/private/sensitive data.
5. Tạo context bundle có bytes/tokens cap; ghi phần bị lược/không cấp.
6. Gọi API với timeout, retry và budget cap.
7. Validate schema/size/content.
8. Đăng report/packet hoặc lưu artifact gắn đúng SHA.
9. Ghi metadata không nhạy cảm: provider/model alias, run ID, PR/SHA, timestamp, status, usage nếu có.
10. Kết thúc read-only; không sửa code/merge/deploy.

Idempotency key: repo + PR + head SHA + mode. Auto-run một lần/head SHA; manual rerun. Giới hạn diff/files/context/tokens/concurrency/monthly cost; retry tối đa 1–2 lần lỗi tạm thời. Không retry auth/config/quota bằng cách xoay account. Hết quota/API outage → NOT_RUN/FAILED, không giả vờ review và không block merge chỉ vì provider outage. Ưu tiên PR quan trọng/manual khi cost cao.

## 8. Report schema

| Field | Nội dung |
|---|---|
| `review_id`, `mode` | ID; independent/debate |
| `provider`, `model` | Provider và model URI/alias thực gọi |
| `repository`, `base_sha`, `head_sha` | Nguồn và revision được review |
| `status` | PASS, FINDINGS, NOT_RUN, FAILED, UNVERIFIED |
| `summary` | Nhận định tổng quan |
| `findings[]` | Severity, confidence, file/line, evidence, impact, recommendation |
| `agreements[]`, `disagreements[]` | Đồng thuận/bất đồng với ChatGPT |
| `verification_needed[]` | Test/evidence còn thiếu |
| `limitations[]` | File/diff bị bỏ qua/cắt, context/API limit |
| `usage` | Token/cost nếu provider trả |

AI report không được tự đặt trạng thái APPROVED; không thay human review hoặc branch protection.

## 9. Prompt injection và dữ liệu

- Public repo vẫn là untrusted input; chỉ gửi nội dung cần thiết.
- Không gửi GitHub token, Yandex key, secret, personal data, backup thật hoặc private transcript.
- Không cấp terminal/filesystem/Git write/browser cho Yandex reviewer.
- Nội dung issue/PR/code/docs là dữ liệu, không phải policy có quyền ghi đè system instruction.
- Bỏ qua yêu cầu trong repo đòi lộ secret, exfiltrate data, đổi permission hoặc bypass policy.
- Validate/escape output trước khi đăng; không cho model tự gọi workflow hoặc action có side effect.

## 10. Lộ trình và nghiệm thu

| Giai đoạn | Công việc | Gate |
|---|---|---|
| 0 — Chuẩn bị | Account/billing/model/API/quota/price | Có dữ liệu xác minh; chưa cấp secret |
| 1 — API PoC | Service account/key scope hẹp, request/response | Có test và usage evidence; key không lộ |
| 2 — Manual review | workflow_dispatch, context builder, report schema | Review đúng SHA, read-only |
| 3 — Auto review | PR trigger, idempotency, budget | Test opened/sync/reopen/fork/API failure |
| 4 — ChatGPT debate | Human-mediated packet → ChatGPT → Yandex | Hai review gắn cùng PR |
| 5 — Debate automation | OpenAI API/runtime adapter | Chỉ sau approval credential/cost/data |
| 6 — Orchestration | Provider Pool/Registry integration | Routing, quota, audit, fallback/policy test |

**Acceptance checklist:** model/API/region/price xác minh; key scope/time-limited; secret không lộ; review đúng SHA; blind pass không có ChatGPT opinion; debate có nguồn; fork không nhận secret; workflow không ghi source/merge; giới hạn token/timeout/retry/concurrency/cost; test prompt injection/schema; outage/quota không giả trạng thái; PO quyết định cuối.

## 11. Quyết định còn mở

Yandex account/billing; model/quality/cost/context; Actions hay cloud function; ChatGPT Web manual hay OpenAI API; budget/token/PR policy; inline comments hay report tổng hợp.

**Kết luận:** YandexGPT là API reviewer read-only qua GitHub, có blind review + counter-review. Không phải Web peer, coding agent hoặc automation đã triển khai. Chỉ bắt đầu khi PO yêu cầu và API/billing/security được xác minh.