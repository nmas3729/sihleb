# SihleB Digital Studio — Phase 2 Implementation Report

## 1. Executive summary

The approved local hardening work is implemented. It addresses the highest-priority items from the Phase 1 investigation:

- Added Cloudflare email-obfuscation protection to server-rendered contact links and moved the Google Analytics initializer to a same-origin external file.
- Added a per-request nonce Content Security Policy (CSP), with nonce propagation to the analytics and JSON-LD scripts.
- Replaced process-local enquiry limits and duplicate tracking with Upstash Redis-backed controls, bounded request-body parsing, stricter validation, provider idempotency keys, and explicit failure responses.
- Added focused API/security regression tests and deployment configuration guidance.
- Updated vulnerable dependency resolutions. The final full audit has **0 critical, 0 high, and 2 moderate** findings; `pnpm audit --prod` reports **no known vulnerabilities**.

Local lint, TypeScript, all 25 focused tests, and the production build pass. Local browser checks on `/` and `/global` found no hydration errors, CSP violations, CSP-blocked requests, or horizontal overflow at the tested viewport widths.

No production deployment, production configuration change, real customer enquiry, or real email was performed. Production hydration behavior, live email delivery, Upstash connectivity, and Cloudflare origin restrictions therefore remain unverified.

## 2. Implemented changes

### Hydration and scripts

- Added [`components/ProtectedEmailLink.tsx`](components/ProtectedEmailLink.tsx) to wrap server-rendered email links in Cloudflare's `email_off` markers.
- Updated [`app/page.tsx`](app/page.tsx), [`app/global/page.tsx`](app/global/page.tsx), and [`components/home/ProjectEnquiryForm.tsx`](components/home/ProjectEnquiryForm.tsx) to use the protected link where applicable.
- Added [`public/analytics-init.js`](public/analytics-init.js) and updated [`app/layout.tsx`](app/layout.tsx) to use an external same-origin analytics initializer with the request nonce.
- Updated [`components/Schema.tsx`](components/Schema.tsx) so JSON-LD scripts receive the request nonce.

### Content Security Policy

- Added [`proxy.ts`](proxy.ts) to generate a per-request nonce and apply the CSP to matched page requests.
- The policy allows same-origin resources, nonce-authorized scripts/styles, Google Tag Manager, Google Analytics connections, the observed Google South Africa analytics image origin, and Cloudflare Insights.
- `style-src-attr 'unsafe-inline'` is retained narrowly for inline style attributes emitted by Next.js components. Executable inline scripts require the nonce.
- The policy excludes API, Next static/image, and favicon paths from the proxy matcher.

### Enquiry APIs

- Updated [`app/api/project-enquiry/route.ts`](app/api/project-enquiry/route.ts) and [`app/api/international-enquiry/route.ts`](app/api/international-enquiry/route.ts).
- Added shared Resend and sender-validation helpers in [`lib/enquiry-services.ts`](lib/enquiry-services.ts).
- Added streaming, bounded JSON parsing in [`lib/request-body.ts`](lib/request-body.ts).
- Replaced process-local controls with the Upstash-backed implementation in [`lib/rate-limit.ts`](lib/rate-limit.ts).
- Added per-endpoint namespaces, SHA-256-derived rate-limit and request-id keys, 5 requests per 10 minutes per client IP, and 24-hour request-id claims.
- Added guarded Cloudflare client-IP extraction. The app does not fall back to arbitrary forwarded headers; the Cloudflare header is trusted only when `TRUST_CLOUDFLARE_PROXY=true`.
- Added body-size limits (10 KiB project enquiries, 32 KiB international applications), strict input and pricing checks, honeypots, and clear accepted-versus-confirmation-failed responses.
- Resend calls use deterministic idempotency keys for internal and confirmation messages. Enquiry failures are logged without returning secret values or customer details in the response.
- When Redis protection or a trusted client IP is unavailable, the endpoints fail closed with a service-unavailable response.

### Dependencies and documentation

- Updated [`package.json`](package.json) and [`pnpm-lock.yaml`](pnpm-lock.yaml), retaining the existing PostCSS and baseline-browser-mapping overrides and adding narrowly scoped vulnerability overrides.
- Updated [`README.md`](README.md), [`.env.example`](.env.example), and [`docs/architecture/PRODUCTION_DEPLOYMENT.md`](docs/architecture/PRODUCTION_DEPLOYMENT.md) with server-only configuration and deployment prerequisites.

### Tests

- Added [`tests/project-enquiry.test.ts`](tests/project-enquiry.test.ts) and [`tests/enquiry-security.test.ts`](tests/enquiry-security.test.ts), and extended [`tests/international-enquiry.test.ts`](tests/international-enquiry.test.ts).
- The tests use injected/mocked dependencies. They do not submit real customer enquiries or send real email.

## 3. Hydration and browser verification

The Phase 1 hypothesis was that Cloudflare email-address rewriting could change server-rendered markup before React hydration. This implementation protects affected email anchors from that rewriting and externalizes the analytics initializer.

| Route | Local HTTP | Browser errors / hydration | CSP | Horizontal overflow |
|---|---:|---|---|---|
| `/` | 200 | No page or hydration errors observed | No CSP violations or CSP-blocked requests observed | None at 320, 390, 768, and 1366 px |
| `/global` | 200 | No page or hydration errors observed | No CSP violations or CSP-blocked requests observed | None at 320, 390, 768, and 1366 px |

Email-protection markers were present in the rendered pages. Analytics initialized locally. Some analytics network requests were aborted independently of CSP, so this is not proof of successful analytics ingestion.

**Production limitation:** the live site was not changed or tested as part of this phase. The relationship between Cloudflare rewriting and the production React error remains a strongly motivated mitigation, not a confirmed production root cause or proof that the live error is resolved.

## 4. Enquiry handling and email delivery

Both routes validate requests before sending and use `RESEND_API_KEY` and `RESEND_FROM_EMAIL` only on the server. They send internal notifications to the studio address and separate acknowledgement messages to the submitter. Missing or invalid email configuration produces a safe failure; the response does not claim delivery.

The project route returns `enquiry_received` after successful handling, or `enquiry_received_confirmation_failed` when the internal enquiry was accepted but the acknowledgement could not be sent. The international route provides corresponding application statuses. Provider idempotency keys distinguish internal and confirmation messages.

The route tests cover validation, malformed/oversized bodies, honeypots, pricing tampering, duplicate IDs, rate limiting, missing configuration, provider failures, and status semantics. These tests use mocks. **No live Resend request or real email delivery was tested.**

Production configuration still requires:

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- A verified sender/domain and an operational Resend account
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `TRUST_CLOUDFLARE_PROXY=true` only after confirming the origin cannot be reached around Cloudflare and Cloudflare overwrites `CF-Connecting-IP`

Only the variable names are listed; no environment values were read or included in this report.

## 5. API protection and operational risks

- Rate limiting and duplicate request claims use shared Redis rather than per-process memory, so they can be consistent across app instances when configured against the same Upstash database.
- The separate `project` and `international` scopes prevent one form from consuming the other's rate-limit quota.
- Client IP extraction is opt-in and accepts a syntactically valid `CF-Connecting-IP` value only when Cloudflare is explicitly trusted. This is safe only when the production origin is protected from direct access and the trusted proxy overwrites the header.
- Request bodies are read with streaming size limits before JSON parsing.
- Honeypots are present on both request flows. They are a low-cost spam signal, not a substitute for CAPTCHA/challenge or provider-level abuse controls.
- Redis unavailability intentionally blocks submissions (503). This is fail-closed behavior and means production forms remain unavailable until Redis and trusted-IP configuration are correct.
- Provider idempotency keys reduce repeated provider-side delivery for the same request ID. Redis request-id claims expire after 24 hours.

No production traffic, live Upstash credentials, Cloudflare account settings, or origin firewall rules were available for verification.

## 6. CSP strategy and trade-offs

The enforced policy is generated in [`proxy.ts`](proxy.ts). A fresh nonce is forwarded to the render request and included in the response CSP. The root layout and JSON-LD component apply that nonce to their inline script elements.

Locally observed/allowed external sources include:

- `www.googletagmanager.com` for Google Tag Manager
- Google Analytics connection endpoints and `www.google.co.za` for the observed audience image/pixel
- `static.cloudflareinsights.com` for Cloudflare Insights
- Same-origin assets and data/blob image sources

The policy uses `'unsafe-eval'` only in development. It permits inline style attributes narrowly because Next.js route-announcer and image markup emit them. The experimental SRI-only configuration was rejected after local browser testing showed Next-generated inline scripts and style attributes would be blocked.

**Performance and caching trade-off:** supplying a fresh nonce per request makes affected pages dynamic rather than statically generated/cached. The production build consequently reports the ordinary site routes as dynamically rendered. This improves script policy enforcement but can reduce CDN/static-cache benefits and may affect TTFB. Re-measure after deployment and consider a platform-compatible nonce/caching design if the latency impact is material.

## 7. Dependency audit

| Audit | Before remediation recorded during Phase 2 | Final result |
|---|---:|---:|
| Full `pnpm audit` | 1 critical, 12 high, 11 moderate | 0 critical, 0 high, 2 moderate |
| `pnpm audit --prod` | Production audit initially reported known vulnerabilities | No known vulnerabilities |

The critical/high findings were development-tool dependency paths. Scoped resolutions now address:

- `cross-spawn` to 7.1.1
- `brace-expansion` to patched 1.x/5.x versions
- `ip-address` to 10.7.4
- `source-map-js` to 1.2.2
- The affected `zod` 3.x resolution to 4.6.7; `eslint-plugin-react-hooks` accepts both Zod 3 and 4

Two moderate findings remain for **development-only** `minimatch@10.2.5`, through `eslint-config-next > eslint-plugin-import > @typescript-eslint/parser > @typescript-eslint/typescript-estree`:

1. `GHSA-g3hv-75wg-m249` — globparts amplification denial of service; patched version reported as `>=11.0.1`.
2. `GHSA-c859-jr93-m5j4` — `minimatch.escape()` output may not match the literal input; patched version reported as `>=11.0.8`.

The patch line is a major version jump from 10 to 11. It was not forced because that can introduce compatibility/runtime-engine risk in the lint dependency chain. The production audit is clean; the full audit still exits non-zero because of these two moderate development-only findings. Reassess after compatible parent dependency updates become available.

## 8. Validation results

| Check | Result |
|---|---|
| `pnpm lint` | Passed |
| `pnpm exec tsc --noEmit` | Passed |
| Focused Node test suite | 25 passed, 0 failed |
| `pnpm build` | Passed on Next.js 16.5.1 |
| `pnpm audit --prod` | No known vulnerabilities |
| Full `pnpm audit` | 0 critical, 0 high, 2 moderate (development-only `minimatch`) |
| `git diff --check` | Passed |
| Local browser checks | `/` and `/global` returned 200; no hydration/CSP errors; no overflow at tested widths |

The build confirms that the static-site trade-off described above is active: ordinary page routes are dynamically rendered, while the generated sitemap, robots, Open Graph image, and selected statically generated content routes are emitted successfully.

Node emitted a `MODULE_TYPELESS_PACKAGE_JSON` warning while running the test files. All tests passed; the package module type was not changed because that warning is unrelated to the requested hardening.

## 9. Files changed during Phase 2

### New files

- [`components/ProtectedEmailLink.tsx`](components/ProtectedEmailLink.tsx)
- [`public/analytics-init.js`](public/analytics-init.js)
- [`lib/enquiry-services.ts`](lib/enquiry-services.ts)
- [`lib/request-body.ts`](lib/request-body.ts)
- [`proxy.ts`](proxy.ts)
- [`tests/enquiry-security.test.ts`](tests/enquiry-security.test.ts)
- [`tests/project-enquiry.test.ts`](tests/project-enquiry.test.ts)
- [`PHASE_2_IMPLEMENTATION_REPORT.md`](PHASE_2_IMPLEMENTATION_REPORT.md)

### Existing files updated for Phase 2

- [`app/api/international-enquiry/route.ts`](app/api/international-enquiry/route.ts)
- [`app/api/project-enquiry/route.ts`](app/api/project-enquiry/route.ts)
- [`app/global/page.tsx`](app/global/page.tsx)
- [`app/layout.tsx`](app/layout.tsx)
- [`app/page.tsx`](app/page.tsx)
- [`components/Schema.tsx`](components/Schema.tsx)
- [`components/home/ProjectEnquiryForm.tsx`](components/home/ProjectEnquiryForm.tsx)
- [`lib/rate-limit.ts`](lib/rate-limit.ts)
- [`tests/international-enquiry.test.ts`](tests/international-enquiry.test.ts)
- [`package.json`](package.json)
- [`pnpm-lock.yaml`](pnpm-lock.yaml)
- [`README.md`](README.md)
- [`.env.example`](.env.example)
- [`docs/architecture/PRODUCTION_DEPLOYMENT.md`](docs/architecture/PRODUCTION_DEPLOYMENT.md)

## 10. Pre-existing worktree changes preserved

The worktree was already dirty before Phase 2. Those changes were not reset, stashed, or discarded. The following were present at baseline; some overlap with Phase 2 dependency/configuration work:

- Modified: `app/globals.css`, `app/insights/[slug]/page.tsx`, `app/insights/page.tsx`, `app/sitemap.ts`, `lib/insights.ts`, `mdx-components.tsx`, `next.config.mjs`, `package.json`, and `pnpm-lock.yaml`.
- Deleted: `next.config.ts` and `package-lock.json`.
- Untracked: the Phase 1 reports, `components/insights/`, and `content/insights/new-insight-template.mdx`.

The pre-existing insights, styles, sitemap, and lockfile/configuration work remain in the current worktree. This report does not claim that every final diff in overlapping files originated in Phase 2.

## 11. Remaining production tasks and unverified items

1. Configure the required server-only Resend and Upstash variables in the real deployment environment.
2. Confirm Resend sender-domain verification and conduct a controlled, explicitly authorized delivery test outside this local task.
3. Confirm the production origin is inaccessible except through Cloudflare before enabling `TRUST_CLOUDFLARE_PROXY`.
4. Validate that Cloudflare overwrites `CF-Connecting-IP` and that the production proxy path matches the local assumption.
5. Verify the live CSP against actual analytics, Cloudflare, fonts, images, and any host-injected scripts.
6. Measure production LCP/INP/CLS and TTFB after the nonce policy's dynamic-rendering impact is observable.
7. Recheck the live site for React hydration errors. Local tests cannot prove the production Cloudflare transformation is fully neutralized.
8. Reassess the two moderate development-only `minimatch` advisories when compatible parent updates are available.

No production secrets were inspected or included. No email was sent, no deployment was performed, and no production environment or account was changed.
