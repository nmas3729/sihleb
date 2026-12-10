# Privacy notice — review draft, not approved

**Status:** DRAFT FOR OWNER AND LEGAL REVIEW. This document is not a published privacy notice and must not be linked from the public website until reviewed and approved.

This draft records what the current SihleB website source shows. It is not legal advice or a conclusion that the current setup meets any legal requirement.

## Information the website forms request

The studio enquiry form requests a name, email address, service selection, and message. A budget value can also be submitted when populated through the supported URL prefill; it is otherwise blank. The Express form requests a name, business name, telephone/WhatsApp number, email address, payment option, layout choice, and confirmation that the required materials are ready.

Both forms also submit a generated request identifier and two normally-empty anti-spam fields (`website` and `website_url`). The API ignores submissions where either anti-spam field is filled. The Express form collects a payment-plan selection only; it does not collect card or bank credentials.

## How submissions are handled in the application

The `/api/project-enquiry` route validates the submitted values, applies a five-request-per-ten-minute rate limit, and emails the enquiry to `hello@sihleb.co.za` using Resend. It also sends a receipt message to the submitted email address. A hashed request identifier is stored in Upstash Redis for 24 hours to prevent duplicate submissions.

The rate-limit code accepts a client IP from `CF-Connecting-IP` only when `TRUST_CLOUDFLARE_PROXY=true`; it validates and hashes the IP before using it as a Redis key. Confirm the production environment setting and the Cloudflare/origin trust boundary before publishing this description. The application cannot establish the retention periods used by Cloudflare or the hosting provider.

The source initializes Google Analytics 4 and records broad interaction events such as enquiry start/success/failure, WhatsApp and email clicks, service selection, and pricing interactions. For enquiry success, the selected service name is sent as an event parameter; the form message, name, and email are not passed by the analytics event calls in the current source. Google Signals is an owner-selected account setting; confirm the live property configuration and its disclosure/consent treatment before approval. No consent-management gate is present in the current application source.

## Service providers and retention to confirm

- **Resend:** used to deliver enquiry and confirmation emails. Confirm account location, subprocessors, security settings, and provider retention.
- **Upstash Redis:** used for rate limiting and 24-hour request-id deduplication. Confirm provider-side retention, backups, region, and access controls.
- **Google Analytics:** used for interaction measurement. Confirm property settings, data-retention configuration, Google Signals, and any consent requirements.
- **Cloudflare and the hosting provider:** confirm which request, security, and access logs are retained, for how long, and in which regions.
- **SihleB/NMAS INNOVATIONS:** confirm who can access enquiry emails and the business retention/deletion schedule for inbox copies and any later project records.

## Owner/legal review required before publication

Confirm the responsible legal entity and privacy contact; purposes and applicable legal grounds; data-subject request and complaint processes; retention and deletion periods; international transfers; processor terms; cookie/analytics disclosure and consent approach; and the accuracy of every provider and security statement above. Approve the final public wording and any form-level notice only after those checks.

## Candidate form notice (not approved)

> We use the details you submit to respond to your enquiry. See our Privacy Notice for information about handling, service providers, retention, and your choices.

Do not publish this candidate text until the linked notice and the review items above are approved.
