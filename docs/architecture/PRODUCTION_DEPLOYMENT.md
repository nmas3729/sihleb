# SihleB Production Deployment

## Deployment

- Runtime: Node.js 20.9 or newer
- Package manager: pnpm 10.33.0
- Build command: `pnpm build`
- Start command: `pnpm start`
- The public website is for South African businesses and must not be combined with international pricing or application routes.

## Server-only environment

The server-side APIs require:

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `TRUST_CLOUDFLARE_PROXY`
- `PAGESPEED_API_KEY` (optional)
- `TURNSTILE_SECRET_KEY`

The browser requires:

- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`

Never expose server-only values with a `NEXT_PUBLIC_` prefix. The Turnstile site key is public by design.

`NEXT_PUBLIC_TURNSTILE_SITE_KEY` is public by design and is used by the browser widget. `TURNSTILE_SECRET_KEY` is server-only and must never be exposed to client code. Turnstile verification uses a five-second timeout and includes the trusted client IP.

Configure `TRUST_CLOUDFLARE_PROXY=true` only when the origin cannot be reached directly and Cloudflare overwrites `CF-Connecting-IP`. Otherwise, leave it unset so the enquiry API fails closed and cannot trust caller-supplied forwarding headers.

The free website audit uses the Google PageSpeed Insights API v5 server-side with the mobile strategy. `PAGESPEED_API_KEY` is optional; without it, the endpoint uses the public lower quota. Requests timeout after 25 seconds. The PageSpeed call does not require a browser CSP change.

## Email delivery

The sender in `RESEND_FROM_EMAIL` must be valid and associated with a verified Resend sending domain. The project API sends the internal enquiry to `hello@sihleb.co.za` and sends a confirmation to the submitter.

Use controlled test submissions in a non-production environment to verify delivery. Do not use real customer enquiries for configuration testing.

## Lead storage and recovery

Validated enquiries are written to Upstash Redis before the notification email is attempted. Each lead is stored without a TTL under `lead:<requestId>` and indexed in `leads:index`. The status is updated to `notified` after successful email delivery or `notify_failed` when delivery fails. The public form still reports success when notification fails and offers the WhatsApp fallback.

The Redis record contains personal information and must be covered by the published privacy policy. Restrict Redis credentials and operational access to authorised staff.

Use the following commands:

- `pnpm export-leads` writes `leads.csv` for authorised operational use. The file is ignored by Git.
- `pnpm retry-leads` retries notification emails for leads with status `notify_failed`.
- `pnpm purge-leads` performs a dry run. Add `--confirm` to delete leads older than `LEAD_RETENTION_MONTHS` (default 24).

Run the purge command monthly. Review the dry-run count before confirming deletion. The purge script does not print personal data.

The `/api/health` route reports Redis availability, whether Resend is configured, and whether Cloudflare proxy trust is enabled. It does not return credentials or personal data.

## Local verification

```bash
pnpm lint
pnpm exec tsc --noEmit
node --test tests/project-enquiry.test.ts tests/enquiry-security.test.ts
pnpm build
```

## Security headers

The app sets an enforced per-request nonce CSP, security headers, HSTS, and reduced permissions. CSP and Cloudflare or analytics source changes should be tested in a browser after deployment.
