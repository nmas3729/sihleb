# SihleB Production Deployment

## Deployment

- Runtime: Node.js 20.9 or newer
- Package manager: pnpm 10.33.0
- Build command: `pnpm build`
- Start command: `pnpm start`
- The public website is for South African businesses and must not be combined with international pricing or application routes.

## Server-only environment

The project-enquiry API requires:

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `TRUST_CLOUDFLARE_PROXY`

Never expose these values with a `NEXT_PUBLIC_` prefix.

Configure `TRUST_CLOUDFLARE_PROXY=true` only when the origin cannot be reached directly and Cloudflare overwrites `CF-Connecting-IP`. Otherwise, leave it unset so the enquiry API fails closed and cannot trust caller-supplied forwarding headers.

## Email delivery

The sender in `RESEND_FROM_EMAIL` must be valid and associated with a verified Resend sending domain. The project API sends the internal enquiry to `hello@sihleb.co.za` and sends a confirmation to the submitter.

Use controlled test submissions in a non-production environment to verify delivery. Do not use real customer enquiries for configuration testing.

## Local verification

```bash
pnpm lint
pnpm exec tsc --noEmit
node --test tests/project-enquiry.test.ts tests/enquiry-security.test.ts
pnpm build
```

## Security headers

The app sets an enforced per-request nonce CSP, security headers, HSTS, and reduced permissions. CSP and Cloudflare or analytics source changes should be tested in a browser after deployment.
