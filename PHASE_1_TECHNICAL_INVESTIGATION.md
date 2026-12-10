# SihleB Digital Studio — Phase 1 Technical Investigation

## Scope and evidence standard

This is a read-only investigation of the checked-out project and the public production homepage. No application, configuration, dependency, lockfile, or environment files were changed; no package was installed, and no email was sent. The existing worktree changes were preserved.

Findings are labelled:

- **Verified** — directly observed in source, the lockfile/audit output, or the live browser.
- **Hypothesis** — plausible explanation requiring a controlled test or production access.
- **Not verified** — requires deployment/provider access, a safe test environment, or additional evidence.

The public production page does not match the checked-out homepage in all content: the live page showed five work items while `app/page.tsx` defines three. Consequently, source observations below are verified for this checkout but are not proof that the same source revision is deployed.

## 1. Executive summary

1. **Production hydration error is reproducible.** Reloading `https://sihleb.co.za/` in the browser produced React minified error **#418**. The production markup is materially different from this checkout, so its exact component/source line cannot be attributed from local files alone.
2. **Cloudflare email obfuscation is the strongest local hypothesis, not a proven root cause.** A prior raw production HTML capture contained Cloudflare’s rewritten email markup and same-origin email decoder. The local homepage renders plain `mailto:` links. A third-party transformation before React hydrates can create an initial DOM mismatch. The browser currently shows decoded plain `mailto:` links after page load, which does not establish what the DOM looked like at hydration time.
3. **Dependency scan:** `pnpm audit --prod --json` reported **2 critical and 36 high** advisory findings across **14 vulnerable package/version combinations** (38 advisory/package findings). The vulnerable versions are in `pnpm-lock.yaml`. The root parents are declared under `dependencies`, so the lock graph is included in `--prod`; however, most paths are CLI/lint/MCP or build-tool dependencies and no application request-path reachability was established. Scanner severity is not proof of exploitability through the website.
4. **Both enquiry APIs use Resend** and require environment variables named `RESEND_API_KEY` and `RESEND_FROM_EMAIL`. The internal message is sent to the studio address, with the applicant as `replyTo`, followed by an acknowledgement to the applicant. A successful API response means the provider call did not return an error; it does not prove inbox delivery.
5. **Current rate limits and deduplication are process-local.** They do not provide reliable limits or idempotency across multiple server instances/restarts. The two APIs also differ in how they trust `X-Forwarded-For`. The international route has no request-body size cap.
6. **No CSP is configured** in `next.config.mjs`. A nonce-based policy needs deliberate Next.js integration and, per the installed Next 16 guide, causes dynamic rendering; applying it globally can sacrifice static rendering/cacheability. Cloudflare-injected scripts also need explicit compatibility testing.

## 2. Hydration investigation

### Verified observations

- **Live error reproduced:** a production-page reload emitted `Minified React error #418` in the browser `pageError` event. This establishes that the error is currently reproducible in the tested browser, but the minified stack does not identify a local source component.
- **Live/check-out mismatch:** the live homepage contained five client-project headings (`Travel Class SA`, `Siko Mining Services`, `NMAS Innovations`, `Eclipse Power Energy`, and `Lolly Beauty Bar`). The checked-out `app/page.tsx:44-48` defines three client projects. Earlier production navigation/content inspection also differed from this checkout. Obtain the deployed commit/build before mapping the live stack to local code.
- **Cloudflare transformation observed:** the raw production HTML capture contained `/cdn-cgi/l/email-protection`, `__cf_email__`, and Cloudflare's `email-decode.min.js`. The local page renders plain email anchors at `app/page.tsx:204` and `components/home/ProjectEnquiryForm.tsx:104,117`. If Cloudflare has rewritten the anchor or inserted/replaced descendants when React hydrates, the server DOM can differ from React's expected tree. **This is a hypothesis; timing and causal contribution have not been proven.**
- **Cloudflare Insights is present in the live browser:** the production DOM loaded `https://static.cloudflareinsights.com/beacon.min.js/...`. This script is not included in the checked-out `app/layout.tsx`. No evidence showed that it mutates the page DOM.
- **Google Analytics is present in local source and production:** the checked-out layout loads `gtag.js` and an inline initialization script using `strategy="afterInteractive"` (`app/layout.tsx:38-48`). The inline script calls `new Date()` inside the analytics side effect, not while rendering the React page. The production browser attempted a request to `analytics.google.com/g/collect`; a request observed during reload is not proof of a persistent analytics failure.
- **No obvious homepage nondeterminism found in the inspected local components:** the homepage (`app/page.tsx`) is a Server Component (no `'use client'` directive). `Header`, the sticky contact bar, and enquiry form are client components with deterministic initial state; browser APIs are used in effects (`components/home/Header.tsx:22-41`, `components/home/MobileStickyContactBar.tsx:9-33`, `components/home/ProjectEnquiryForm.tsx:23-26`). No home-page date/locale formatting or random initial render was found. Insights date formatting explicitly uses `en-ZA` and UTC (`components/insights/format-date.ts:1-9`), and is not evidence for the homepage failure.
- **Invalid nesting:** no specific invalid HTML nesting was established in the inspected homepage source.
- `suppressHydrationWarning` is set on `<html>` and `<body>` only (`app/layout.tsx:35-36`). It does not repair arbitrary child-tree mismatches and should not be treated as a fix.

### Most likely causes, in investigation order

1. **A live deployment/source mismatch or stale deployment artifact.** This is verified as a content mismatch, though its relationship to #418 is unknown. First identify the exact production commit, build, and any edge HTML transformations.
2. **Cloudflare email-address rewriting/decode timing.** This is the strongest specific markup-mutation hypothesis because the transformation and local `mailto:` markup are both evidenced. Test in staging by disabling only email obfuscation, then reload with hydration errors captured. Do not infer causation from the decoded post-load DOM.
3. **Another production-only script or tag modifying DOM before hydration.** Google Analytics and Cloudflare Insights are present; no DOM mutation by either has been demonstrated. Test them independently in staging rather than disabling several integrations at once.
4. **Production-only code/markup not present in the checkout.** Given the live content difference, this remains a significant possibility.

### Recommended diagnosis (no fix applied)

- Match the production deployment to its source revision and build output.
- Capture the initial HTML and browser DOM at hydration time, plus unminified source maps or a reproducible staging build.
- In staging, compare cold loads with Cloudflare email obfuscation disabled/enabled, then repeat with analytics/beacons disabled/enabled one at a time.
- Record console/page errors across repeated fresh loads and compare the affected DOM subtree before hydration and after hydration.

## 3. Dependency vulnerability analysis

### Method and interpretation

**Verified:** the current lockfile scan `pnpm audit --prod --json` reported 2 critical, 36 high, 47 moderate, and 9 low advisories. This section lists the critical/high package-advisory findings only. All listed packages are transitive dependencies in the lockfile. Their direct root parents are in `dependencies` in `package.json:12-29`, which is why they are included in the production audit graph.

The lockfile contains the versions below at the cited package snapshot lines. Some top-level Node resolution checks returned different versions than the nested pnpm dependency paths. The lockfile plus `pnpm audit` paths are therefore the evidence for the findings; a top-level `require.resolve()` result alone is not evidence that every nested dependency is patched. No clean install or deployment package inspection was performed.

“Production graph: yes” means included by `pnpm audit --prod`; it does **not** mean the vulnerable code is reachable from a public request. For all entries, no app route directly imports the vulnerable package. The paths appear to be CLI/MCP/lint/build dependencies, except `postcss` descendants of Next.js, which appear build-time rather than request-time. Actual deployment bundling and reachable code were not verified.

Patched floors below are those reported by the audit/advisory data. Prefer upgrading the owning parent package and resolving the lockfile normally; do not apply overrides without compatibility testing.

| Package/version in lockfile | Advisory — severity | Parent dependency path (transitive) | Production graph / app request path | Patched version floor | Upgrade risk |
|---|---|---|---|---|---|
| `proxy-addr@2.0.7` (`pnpm-lock.yaml:2872`) | GHSA-jqcg-44mw-7w3h — Critical | `shadcn` → `@modelcontextprotocol/sdk` → `express` | Included / no app request path established | `2.0.8` | Low for patch; parent MCP/Express changes still need review |
| `cross-spawn@7.0.6` (`pnpm-lock.yaml:1370`) | GHSA-ghv9-86vm-4v8m — Critical | `eslint-config-next` → `eslint`; also tooling dependency trees | Included / lint-tooling path, not an app route | `7.1.1` | Low–medium; update lint parent and verify lint behavior |
| `cross-spawn@7.0.6` | GHSA-m6qr-m48x-3xhh — High | `eslint-config-next` → `eslint` | Included / lint-tooling path | `7.1.1` | Low–medium |
| `cross-spawn@7.0.6` | GHSA-w3gc-668g-rf8f — High | `eslint-config-next` → `eslint` | Included / lint-tooling path | `7.1.1` | Low–medium |
| `brace-expansion@1.1.18` (`pnpm-lock.yaml:1223`) | GHSA-qhr7-859c-m2p7 — High | `eslint-config-next` → `eslint` → `minimatch` | Included / lint tooling | `1.1.20` | Low for compatible 1.x parent update |
| `brace-expansion@1.1.18` | GHSA-6j4f-fj2g-mc7p — High | `eslint-config-next` → `eslint` → `minimatch` | Included / lint tooling | `1.1.20` | Low |
| `brace-expansion@5.0.6` (`pnpm-lock.yaml:1226`) | GHSA-3jxr-9vmj-r5cp — High | ESLint/shadcn-related `minimatch` dependency trees | Included / tooling path | `5.0.11` | Low for patch; verify parent resolver |
| `brace-expansion@5.0.6` | GHSA-mh99-v99m-4gvg — High | ESLint/shadcn-related `minimatch` dependency trees | Included / tooling path | `5.0.11` | Low |
| `brace-expansion@5.0.6` | GHSA-rgw5-rvv9-x895 — High | ESLint/shadcn-related `minimatch` dependency trees | Included / tooling path | `5.0.11` | Low |
| `brace-expansion@5.0.6` | GHSA-qhr7-859c-m2p7 — High | ESLint/shadcn-related `minimatch` dependency trees | Included / tooling path | `5.0.11` | Low |
| `brace-expansion@5.0.6` | GHSA-6j4f-fj2g-mc7p — High | ESLint/shadcn-related `minimatch` dependency trees | Included / tooling path | `5.0.11` | Low |
| `js-yaml@4.2.0` (`pnpm-lock.yaml:2239`) | GHSA-52cp-r559-cp3m — High | `shadcn` → `cosmiconfig` | Included / CLI configuration path | `4.3.2` | Low–medium; test CLI configuration loading |
| `js-yaml@4.2.0` | GHSA-5p4m-2wfm-xmqj — High | `shadcn` → `cosmiconfig` | Included / CLI configuration path | `4.3.2` | Low–medium |
| `js-yaml@4.2.0` | GHSA-2883-xcg3-v3hh — High | `shadcn` → `cosmiconfig` | Included / CLI configuration path | `4.3.2` | Low–medium |
| `fast-uri@3.1.2` (`pnpm-lock.yaml:1785`) | GHSA-v2hh-gcrm-f6hx — High | `shadcn` → `@modelcontextprotocol/sdk` → `ajv` | Included / MCP tooling path | `3.1.7` | Low for patch; test schema/URI handling |
| `fast-uri@3.1.2` | GHSA-7p8r-x3mc-p8w7 — High | Same path | Included / MCP tooling path | `3.1.7` | Low |
| `fast-uri@3.1.2` | GHSA-f65p-4m7j-42xc — High | Same path | Included / MCP tooling path | `3.1.7` | Low |
| `fast-uri@3.1.2` | GHSA-fph4-wmhf-6fwf — High | Same path | Included / MCP tooling path | `3.1.7` | Low |
| `fast-uri@3.1.2` | GHSA-jqff-g426-hqxp — High | Same path | Included / MCP tooling path | `3.1.7` | Low |
| `fast-uri@3.1.2` | GHSA-4c8g-83qw-93j6 — High | Same path | Included / MCP tooling path | `3.1.7` | Low |
| `fast-uri@3.1.2` | GHSA-qw65-cvwx-89v3 — High | Same path | Included / MCP tooling path | `3.1.7` | Low |
| `ip-address@10.2.0` (`pnpm-lock.yaml:2024`) | GHSA-mwp4-54f8-5fhr — High | `shadcn` → `@modelcontextprotocol/sdk` → `express-rate-limit` | Included / MCP tooling path | `10.3.1` | Low for compatible minor update |
| `nanoid@3.3.16` (`pnpm-lock.yaml:2644`) | GHSA-2v37-7h3g-55p8 — High | `next` → `postcss` (also appears in tooling trees) | Included / apparently build-tool path; runtime reachability not established | `3.3.18` | Low for patch; validate Next/PostCSS parent resolution |
| `browserslist@4.28.1` (`pnpm-lock.yaml:1234`) | GHSA-c83g-rgw3-j3cx — High | `eslint-config-next`/Babel tooling | Included / tooling path | `4.28.7` | Low for patch |
| `browserslist@4.28.1` | GHSA-73wf-gq98-2v4g — High | `eslint-config-next`/Babel tooling | Included / tooling path | `4.28.7` | Low |
| `undici@7.29.0` (`pnpm-lock.yaml:3351`) | GHSA-rfgv-xxqx-mfg5 — High | `shadcn` dependency tree | Included / CLI tooling path | `7.30.1` | Low–medium; test CLI HTTP behavior |
| `undici@7.29.0` | GHSA-w293-vg96-wgc3 — High | Same path | Included / CLI tooling path | `7.30.1` | Low–medium |
| `undici@7.29.0` | GHSA-xjj6-f33q-929c — High | Same path | Included / CLI tooling path | `7.30.1` | Low–medium |
| `undici@7.29.0` | GHSA-4w7w-5xrc-9h26 — High | Same path | Included / CLI tooling path | `7.30.1` | Low–medium |
| `undici@7.29.0` | GHSA-2m5v-pch6-74hx — High | Same path | Included / CLI tooling path | `7.30.1` | Low–medium |
| `undici@7.29.0` | GHSA-qrxm-fqhp-jwvm — High | Same path | Included / CLI tooling path | `7.30.1` | Low–medium |
| `@modelcontextprotocol/sdk@1.29.0` (`pnpm-lock.yaml:568`) | GHSA-22jm-h49p-29qw — High | `shadcn` | Included / MCP tooling path | `1.32.0` | Medium; inspect MCP API compatibility |
| `@modelcontextprotocol/sdk@1.29.0` | GHSA-46jr-4wx8-v453 — High | `shadcn` | Included / MCP tooling path | `1.32.0` | Medium |
| `@modelcontextprotocol/sdk@1.29.0` | GHSA-f897-62hf-6gxq — High | `shadcn` | Included / MCP tooling path | `1.30.1` | Medium |
| `@modelcontextprotocol/sdk@1.29.0` | GHSA-6qxp-vccf-f47h — High | `shadcn` | Included / MCP tooling path | `1.31.0` | Medium |
| `zod@3.25.76` (`pnpm-lock.yaml:3493`) | GHSA-mrhx-c7xc-m3w5 — High | `eslint-config-next` → `eslint-plugin-react-hooks`; also tooling tree | Included / lint/MCP tooling path | `4.6.6` per audit | **High** if forced directly: crosses Zod major version; upgrade parent packages and test instead |
| `body-parser@2.2.2` (`pnpm-lock.yaml:1219`) | GHSA-27r3-jxmh-p828 — High | `shadcn` → `@modelcontextprotocol/sdk` → `express` | Included / MCP tooling path | `2.4.0` | Low–medium; test parent Express/MCP behavior |
| `source-map-js@1.2.1` (`pnpm-lock.yaml:3127`) | GHSA-68fv-2mgg-jv7q — High | `next` → `postcss` (also tooling trees) | Included / apparently build-tool path; runtime reachability not established | `1.2.2` | Low for patch; validate parent resolution |

**Count check:** 38 critical/high package-advisory entries; 2 Critical and 36 High. `brace-expansion` advisories cover two installed major-version instances, hence more package/advisory rows than unique GHSA identifiers.

### Safest upgrade sequence (recommendation only)

1. Confirm production package installation and whether `shadcn` / `eslint-config-next` are intentionally production dependencies. If they are only developer tooling, moving them to development-only dependencies may reduce the production graph, but confirm build/deployment workflows first.
2. Update owning parents (`shadcn`, `eslint-config-next`, and Next/PostCSS as applicable) to versions that resolve patched transitive dependencies. Avoid hand-editing `pnpm-lock.yaml`; regenerate it only after approval.
3. Treat the Zod 3 → 4 floor as a special compatibility decision; prefer a parent release that safely resolves a patched compatible graph rather than an untested override.
4. Review the resulting lockfile and dependency paths, rerun `pnpm audit --prod`, lint/build/type checks, and any CLI/MCP workflows used by the team. Inspect the actual deployment artifact to determine which packages ship.

## 4. Email delivery analysis

### Shared flow

- Both APIs instantiate Resend and read environment variable **names** `RESEND_API_KEY` and `RESEND_FROM_EMAIL` (`app/api/project-enquiry/route.ts:254-264`; `app/api/international-enquiry/route.ts:224-228`). No values are included in this report.
- Both send the enquiry to `hello@sihleb.co.za`, set `replyTo` to the submitted address, and then attempt an acknowledgement to that address (`project-enquiry/route.ts:270-300`; `international-enquiry/route.ts:235-298`).
- No database-backed delivery queue or email record was found. Request IDs and delivery attempts are held in memory.
- Local missing email configuration previously returned `email_not_configured`; this is **not evidence** that production is misconfigured or that production delivery fails.

### Project enquiry API

Source: `app/api/project-enquiry/route.ts`.

- **Input controls:** checks a declared `Content-Length` against 10 KiB, then reads the entire body and checks its byte length (`:174-191`). It validates JSON/object shape, required name/email/message/request ID, email format, allowed service/budget values, phone and field lengths (`:193-247`). Honeypot fields `website` and `website_url` return an indistinguishable success (`:219-223`).
- **Size caveat:** the post-read byte check is useful for validation but does not stop memory use while `request.text()` buffers a chunked, missing-length, or understated-length body.
- **Duplicate handling:** a module-level `Set` rejects previously successful request IDs with 409 and caps its size at 1,000 (`:11`, `:250-251`, `:284-285`). It is not durable, distributed, or atomic across concurrent requests.
- **Provider/error behavior:** missing configuration returns 500 `email_not_configured`; internal send failure returns `email_failed` with 502/503; successful internal send adds the ID before attempting confirmation (`:254-288`). If the confirmation fails, the error is logged but the route still returns `{ok:true}` (`:292-307`).
- **Meaning of success:** `{ok:true}` means the internal Resend send did not report an error. It does not mean the applicant's acknowledgement succeeded, or that either email reached an inbox.
- **Logging:** the project route has explicit error-detail redaction for the configured key, email addresses, and submitted customer fields (`:47-129`).

### International enquiry API

Source: `app/api/international-enquiry/route.ts`.

- **Input controls:** parses JSON directly (`:203-208`); there is no request byte cap before parsing. It checks a single honeypot named `website` (`:210-213`), then validates required values, URLs, market/package pairing, lengths, and acknowledgement checkboxes (`:59-111`).
- **Duplicate handling:** a module-level `Set` returns 409 for a previously accepted request ID and caps at 1,000 (`:8`, `:220-221`, `:270-274`). It shares the same process-local/concurrency limitations.
- **Provider/error behavior:** missing configuration returns 500 `email_not_configured`; an internal send error returns 500 `email_failed`; the route records the ID after internal send and attempts the confirmation (`:224-274`). If acknowledgement fails, it returns HTTP 200 with `application_received_confirmation_failed`; otherwise it returns HTTP 200 with `application_received` (`:295-302`).
- **Meaning of success:** as above, it confirms that the internal provider send did not return an error, not mailbox delivery. The acknowledgement status is explicit in the response.
- **Logging:** provider failures log the provider error name; the outer catch logs an error message (`:266-267`, `:297-304`). Keep production log access controlled and avoid expanding these logs with submitted form data.

### Safe delivery verification without real customer enquiries

1. Add automated route tests that mock the Resend client; capture `emails.send` calls and assert the internal recipient, `replyTo`, acknowledgement recipient, sanitized content, status code, and behavior when each send returns an error. These tests make no network call and send no email.
2. For a provider-level staging test, use a separate staging configuration and an internal, controlled recipient/allowlist or a provider-supported test mode. Use synthetic data only. Confirm the provider event/status and the controlled mailbox; do not submit a real customer's enquiry.
3. Do not treat a successful HTTP response or Resend API acceptance alone as delivery confirmation. Check provider delivery/bounce events and controlled mailbox receipt.
4. Production verification needs authorized access to deployment environment **names/status only**, provider events, and logs. Never print or copy secret values.

## 5. API security analysis

### Rate limiting and client address

- `lib/rate-limit.ts:5-30` stores timestamp arrays in a process-local `Map`, with a limit of five requests per 10-minute window and a cleanup timer.
- The project API calls this shared limiter. `getClientIp()` trusts `X-Forwarded-For` only if `TRUST_PROXY_HEADERS === 'true'`; otherwise the key is the literal `unknown` (`project-enquiry/route.ts:132-136`). If unset, all callers handled by one process share one bucket, which can create false 429s and does not provide per-client throttling.
- The international API has a separate process-local `Map` with the same five-per-ten-minute threshold and no cleanup routine (`international-enquiry/route.ts:6-8,46-52`). It unconditionally takes the first `X-Forwarded-For` value (`:197`); if the edge does not overwrite/normalize that header, a caller may choose their own key.
- Both limiters and both request-ID sets reset on process restart and are not shared across instances/regions. Concurrent requests can pass the duplicate check before either request records its ID.

### Other controls and gaps

- **Honeypot:** project API has two fields; international has one. Honeypot submissions return success-shaped responses, which is a common spam filter but is not a robust abuse control.
- **Body size:** project route's 10 KiB check occurs after an untrusted body may already be buffered. International route has no cap. A very large JSON request can consume memory before field-level validation.
- **Duplicate protection:** request IDs are client-supplied and process-local; they are not durable idempotency keys and do not prevent an attacker from sending many unique IDs.
- **Spam protection:** no CAPTCHA/Turnstile verification or other risk signal was found in the inspected handlers. Rate limiting and honeypots alone are bypassable.
- **No production outage conclusion:** these are implementation limitations; without the hosting topology and traffic behavior, they do not prove current production abuse or failure.

### Production-appropriate direction

1. Enforce coarse limits at the edge/WAF (Cloudflare appears in the production response, but the active plan/rules are unknown).
2. If application-level limits are still required, use a shared atomic counter/TTL store compatible with the deployment's serverless/runtime model. Keep the existing form UX and return explicit 429s.
3. Obtain client IP from the hosting/edge's trusted request metadata, or ensure the ingress overwrites untrusted forwarding headers. Do not accept arbitrary client-supplied XFF as identity.
4. Enforce streaming byte limits before JSON parsing in both handlers; preserve field-level validation.
5. Use durable atomic idempotency where duplicate delivery matters; key/retention policy should be agreed before implementing.
6. Add a challenge only when risk signals justify it, with an accessible fallback and privacy review.

## 6. Content Security Policy (CSP) recommendations

### Verified sources and markup

- `next.config.mjs:9-22` configures HSTS, nosniff, referrer, permissions, and frame headers, but **no CSP**.
- Local script sources: Next.js runtime chunks and Google `gtag.js` from `www.googletagmanager.com`; `app/layout.tsx:38-48` also contains inline analytics initialization.
- `components/Schema.tsx:4-11` emits an inline `application/ld+json` script.
- Live production additionally loaded Cloudflare Insights from `static.cloudflareinsights.com`; raw production HTML included the same-origin Cloudflare email decoder. These are edge/provider injected and absent from the checked-out app source.
- Local CSS uses a `data:image/svg+xml` background (`app/globals.css:43`). Local images are served by the site; `next.config.mjs` sets `images.unoptimized: true`. No external font host or iframe requirement was found in the inspected source. External portfolio/WhatsApp links are navigations, not script sources.
- Production browser evidence included a request to `analytics.google.com/g/collect`. Other analytics endpoints and Cloudflare beacon connection endpoints should be established from actual network/violation reports, not guessed.

### Next.js 16 and rendering trade-off

The installed Next.js guide at `node_modules/next/dist/docs/app/guides/content-security-policy.md` describes per-request nonces: generate a nonce in the request proxy, attach the CSP to the request/response, and have Next use that nonce for rendered scripts. The guide states nonce-based CSP requires dynamic rendering because the nonce must be known at request time. This can remove static generation and shared CDN caching from pages to which the policy applies. That is a material performance/architecture trade-off for this mostly public marketing site.

### Recommended staged strategy

1. **Inventory first:** capture the actual deployed sources and edge-injected scripts/requests; verify Cloudflare email obfuscation, Insights, and any analytics tag configuration.
2. **Report-only pilot:** deploy a `Content-Security-Policy-Report-Only` policy in staging (or to a small production cohort only with approval) and collect browser violation reports. Do not enforce until Next chunks, analytics, schema, image/CSS behavior, and edge injection have been tested.
3. **Choose rendering strategy explicitly:**
   - If globally applying a per-request nonce, use the Next 16 proxy/nonce mechanism and accept/measure dynamic rendering, cache, and LCP implications.
   - If static rendering is a requirement, evaluate a build-time hash/SRI-based strategy. The installed guide describes SRI as experimental; verify compatibility with the actual Next build mode before relying on it. Do not add a static `headers()` nonce that cannot match the nonce in generated HTML.
4. **Avoid broad script `unsafe-inline` as the final policy.** Prefer nonces or hashes for inline executable code. Allow only the specific observed Google and Cloudflare sources. A baseline policy can consider `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `img-src 'self' data:`, and `frame-ancestors 'self'` to align with the existing `X-Frame-Options: SAMEORIGIN`, then refine using reports.
5. **Cloudflare compatibility is a gate:** a nonce plus `strict-dynamic` may not trust a Cloudflare-injected decoder that lacks the nonce; under modern CSP, host allowlists do not necessarily rescue scripts when `strict-dynamic` is active. Decide whether Cloudflare can attach a nonce, the edge transformation can be disabled, or the final policy can safely use explicit source allowlists without `strict-dynamic`. Verify in staging before enforcement.
6. **Inline schema:** verify whether the browser reports the JSON-LD data block under the chosen policy. Do not weaken executable script restrictions pre-emptively if the non-executable JSON-LD block is not blocked.

The exact final allowlist cannot be asserted without the production GTM/tag configuration, Cloudflare account settings, and CSP violation/network evidence.

## 7. Prioritised remediation sequence

No remediation was applied.

1. **Resolve production/source identity:** identify the deployed commit and compare its homepage output with this checkout. Preserve a repeatable production hydration error before changing scripts or markup.
2. **Isolate hydration cause in staging:** test Cloudflare email obfuscation first, then analytics and Insights independently. Fix only after a controlled result identifies the source.
3. **Reduce dependency exposure and patch critical/high findings:** confirm which root dependencies are needed in production; update owning parents, especially paths containing `proxy-addr`, `cross-spawn`, and the MCP SDK; keep Zod major compatibility separate. Re-audit and test the deployment artifact.
4. **Harden both public APIs:** use trusted edge identity and distributed limits, enforce streaming request caps, then choose durable idempotency semantics. Preserve existing status and form behavior.
5. **Verify email delivery in test/staging:** mock route tests first, then an isolated provider test and provider-event review.
6. **Pilot CSP report-only:** collect violations and verify Cloudflare/Next compatibility; choose nonce/dynamic or static hash/SRI trade-offs with measured rendering impact before enforcing.
7. **Post-change verification:** run hydration checks across fresh browsers, route tests, dependency audit, build/lint/type checks, and a production-like deployment test. Confirm no secrets enter logs or reports.

## 8. Exact files/systems likely to require changes after approval

| Concern | Likely files/systems | Notes |
|---|---|---|
| Hydration | Production source revision; possibly `app/page.tsx`, `app/layout.tsx`, or the identified client component; Cloudflare configuration | Do not choose a local file until deployed source and controlled test identify the mismatch. |
| Dependency remediation | `package.json`, `pnpm-lock.yaml` | Parent updates and dependency classification; lockfile changes only after approval. |
| Project enquiry body/IP/limits | `app/api/project-enquiry/route.ts`, `lib/rate-limit.ts` | Shared limiter/IP strategy and streaming cap. |
| International enquiry body/IP/limits | `app/api/international-enquiry/route.ts`, potentially shared limiter module | Remove duplicated process-local strategy only as part of deliberate design. |
| Durable idempotency | Both enquiry route files plus chosen shared store/provider | Requires deployment/runtime and retention decision. |
| CSP | `next.config.mjs`; possibly a Next 16 `proxy.ts`; `app/layout.tsx`; Cloudflare configuration | A nonce proxy changes rendering behavior; the chosen strategy determines scope. |
| Email tests | Existing route/API test files or a new focused test file | Test Resend via a mock; no real customer send. |

## 9. Risks associated with proposed fixes

- **Hydration:** disabling an edge feature may have email privacy or analytics implications; changing React markup before confirming the deployed source can mask the real defect.
- **Dependency upgrades:** parent packages may change CLI, ESLint, MCP, or build behavior. Zod's patched floor crosses a major version from the locked version, so a forced override can cause compatibility regressions.
- **Moving tooling dependencies:** removing `shadcn`/`eslint-config-next` from the production graph may break build/deploy scripts if the platform installs production-only dependencies before building.
- **Distributed rate limits:** provider outages/latency can block submissions; fail-open/fail-closed behavior, quotas, and key expiry must be decided. Incorrect IP trust can still let callers evade limits or can throttle everyone together.
- **Body caps/idempotency:** overly small caps reject valid submissions; overly broad idempotency can suppress legitimate repeat enquiries. Test with realistic form payloads and retain clear failure UX.
- **CSP nonce:** dynamic rendering may increase origin load and reduce CDN cache hit rate/LCP. Incomplete source lists can break Next hydration, analytics, or Cloudflare injection. Broad `unsafe-inline` undermines script protection.
- **CSP static hashes/SRI:** hashes must track the exact generated inline code; an experimental/build-mode-dependent approach can fail after framework upgrades. Validate every deployment build.
- **Email testing:** sending from production or using customer data risks unintended contact. Restrict any provider-level test to an internal mailbox and synthetic records.

## 10. Items requiring production access or human confirmation

- The exact deployed commit/build identifier and whether it is intended to match this checkout.
- Cloudflare proxy, email-obfuscation, Insights, caching, header, and any HTML transformation configuration.
- Whether the hydration error occurs for multiple browsers/users and whether browser extensions are involved.
- Hosting/runtime topology: serverless vs persistent Node processes, number of instances/regions, trusted IP header contract, edge rate-limit availability, and deployment dependency-install strategy.
- Whether `shadcn` is needed at runtime or only for developer tooling, and how the build pipeline installs dependencies.
- Resend production configuration status (names/status only), verified sender/domain, provider event history, delivery/bounce results, and access to a controlled staging mailbox.
- Whether the product owner accepts dynamic rendering/cache trade-offs for a nonce CSP, or requires static page generation.
- Actual analytics/Cloudflare tag inventory and consent/privacy requirements; final CSP endpoints must be based on observed production requests and report-only violations.
- Approval for any production-facing change. This investigation performed no remediation.

## Files and line references

- `app/layout.tsx:35-48` — document wrappers, hydration-warning suppression, analytics.
- `app/page.tsx:44-48,63-90,204` — local homepage project list, server-rendered homepage, email link.
- `components/home/Header.tsx:22-41` — deterministic initial menu/scroll state and browser listeners.
- `components/home/ProjectEnquiryForm.tsx:23-26,49-63,104,117` — form initial state, query prefill, API call, mailto links.
- `components/home/MobileStickyContactBar.tsx:9-33` — browser effects after deterministic initial state.
- `components/insights/format-date.ts:1-9` — deterministic locale/time-zone date formatting.
- `app/api/project-enquiry/route.ts:132-136,174-307` — IP handling, body validation, Resend submission, responses.
- `app/api/international-enquiry/route.ts:6-8,46-52,197-304` — process-local rate/deduplication, IP, validation, Resend flow.
- `lib/rate-limit.ts:1-35` — process-local shared limiter and cleanup.
- `next.config.mjs:9-22` — current security headers, image configuration, absence of CSP.
- `components/Schema.tsx:4-11` — inline JSON-LD.
- `app/globals.css:43` — data SVG image used in CSS.
- `package.json:12-29` — root production dependencies; `pnpm-lock.yaml` package snapshot lines appear in the vulnerability table.
