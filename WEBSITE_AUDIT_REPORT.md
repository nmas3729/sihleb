# SihleB Digital Studio — Comprehensive Website Audit

**Audit date:** 2026-12-09
**Scope:** Local Next.js project and production site at https://sihleb.co.za/
**Audit status:** Read-only; no source files were modified during the audit.

## 1. Executive Summary

SihleB is implemented as a polished Next.js 16 App Router website with a strong visual identity and a substantial amount of useful, South Africa-focused content. The repository builds successfully, lint passes, public routes are generally present, and the main mobile and desktop layouts did not exhibit horizontal overflow in browser testing.

The audit found several important issues. The live production homepage is currently logging React hydration error 418 (verified in the browser), while the local build is not exhibiting the same error in the tested session. This suggests a production/local deployment mismatch or a production build defect that must be investigated and redeployed correctly. The local project currently returns `email_not_configured` for both enquiry APIs in the audit environment, so lead capture should not be considered end-to-end verified until Resend configuration is confirmed in production.

The codebase also has unresolved business placeholders (CIPC registration number and registered address), a high dependency vulnerability count, missing Content Security Policy support, distributed-form-rate-limiting weaknesses, and some SEO metadata/completeness gaps. The international application offer contains strong caveats and qualification flows, but ownership and hosting terms should be treated as proposed until final legal terms are approved.

### Overall assessment

- **Local build:** Passing.
- **Lint:** Passing.
- **Standalone TypeScript check:** Failed because stale `.next/dev/types` include paths were absent at check time.
- **Production browser:** React error 418 observed.
- **Mobile overflow:** No horizontal overflow observed at 375 px in the live or local tested page.
- **Tablet overflow:** No horizontal overflow observed at 768 px locally.
- **Desktop overflow:** No horizontal overflow observed at 1440 px locally.
- **Contact delivery:** Not verified; local API configuration is missing and production delivery was not tested.

## 2. Project Architecture

### Verified technology stack

| Area | Finding | Evidence |
|---|---|---|
| Next.js | 16.5.0 | [package.json](/home/mzoxolob/WebProjects/sihleb/package.json) |
| React | 19.3.1 | [package.json](/home/mzoxolob/WebProjects/sihleb/package.json) |
| TypeScript | 5.7.3 | [package.json](/home/mzoxolob/WebProjects/sihleb/package.json) |
| Package manager | pnpm 10.33.0 | [package.json](/home/mzoxolob/WebProjects/sihleb/package.json) |
| Router | App Router | `app/` route structure |
| Rendering | Static, SSG, and on-demand server routes | Production build route table |
| Styling | Custom CSS plus Tailwind CSS 4 and shadcn/Tailwind imports | [app/globals.css](/home/mzoxolob/WebProjects/sihleb/app/globals.css), [package.json](/home/mzoxolob/WebProjects/sihleb/package.json) |

The project uses server components as the default and explicit `'use client'` components for the header, mobile bar, forms, filters and analytics. This is generally appropriate.

Key server-rendered surfaces include the root page, dynamic landing pages, insight pages, work pages and API routes. Key client boundaries include:

- [components/home/Header.tsx](/home/mzoxolob/WebProjects/sihleb/components/home/Header.tsx)
- [components/home/ProjectEnquiryForm.tsx](/home/mzoxolob/WebProjects/sihleb/components/home/ProjectEnquiryForm.tsx)
- [components/home/MobileStickyContactBar.tsx](/home/mzoxolob/WebProjects/sihleb/components/home/MobileStickyContactBar.tsx)
- [components/global/GlobalApplicationForm.tsx](/home/mzoxolob/WebProjects/sihleb/components/global/GlobalApplicationForm.tsx)
- [components/insights/](/home/mzoxolob/WebProjects/sihleb/components/insights/)

### Routing and data access

The dynamic `[slug]` route is backed by a central in-source page map in [app/[slug]/page.tsx](/home/mzoxolob/WebProjects/sihleb/app/[slug]/page.tsx). This is simple and appropriate for a small brochure/lead-generation site, and `generateStaticParams()` supplies the 13 static landing pages.

Insights are read from MDX files and validated through [lib/insights.ts](/home/mzoxolob/WebProjects/sihleb/lib/insights.ts). The single template insight is currently likely to be a draft. The insight loader has useful validation for dates, categories, tags, slugs and featured images.

Case studies are read from JSON under [content/case-studies/](/home/mzoxolob/WebProjects/sihleb/content/case-studies/). The current Siko Mining Services file has `consent: false`, so no case-study page is generated for it.

The project uses no external CMS or database. Static data is centralized in [lib/site-data.ts](/home/mzoxolob/WebProjects/sihleb/lib/site-data.ts), which is appropriate for the current scale.

### Architecture assessment

The architecture is appropriate for a professional agency brochure site and is not over-engineered. It has clear route separation, reusable server and client components, and server-side metadata/schema generation.

Potential weaknesses:

- Repeated metadata and large route/component definitions can grow difficult to maintain.
- [app/[slug]/page.tsx](/home/mzoxolob/WebProjects/sihleb/app/[slug]/page.tsx) combines page data, metadata and page rendering.
- [components/home/SeparatedPageSections.tsx](/home/mzoxolob/WebProjects/sihleb/components/home/SeparatedPageSections.tsx) mixes pricing, work, about and concept sections into one module.
- `app/globals.css` is 574 lines and is used for many route families; this is maintainable only until additional pages are introduced.
- There is evidence of package migration/cleanup work in the dirty worktree (Next config changes, removal of package-lock, addition of pnpm), which should be reconciled before release.

### Installed dependency concerns

- `shadcn` is installed as a direct dependency but appears not to be used as a runtime UI library in the inspected components.
- `@base-ui/react`, `lucide-react`, Tailwind, shadcn utilities and CVA are present; use is partly inconsistent.
- Direct dependencies include development-oriented packages and the shadcn ecosystem. These should be reviewed rather than assumed necessary.
- `pnpm audit --prod` reported 2 critical, 36 high, 47 moderate and 9 low findings. The output identified transitive packages including `proxy-addr`, `cross-spawn`, `brace-expansion`, `js-yaml`, `undici`, `Hono`, `PostCSS` and MCP/SDK dependencies. The exact remediation scope should be established in an offline lockfile review and package upgrade pass.

## 3. Design and UI/UX Findings

### Verified strengths

- The dark-to-light editorial system is visually distinctive and consistent.
- The lime-green accent is used consistently for emphasis and calls to action.
- Hero, service, portfolio, pricing, process and contact patterns are clearly structured.
- The mobile sticky contact bar is useful and hides near the contact/footer/form as implemented in [components/home/MobileStickyContactBar.tsx](/home/mzoxolob/WebProjects/sihleb/components/home/MobileStickyContactBar.tsx).
- Reduced-motion CSS is included for the main site and insight components.
- The homepage does not have a separate testimonial section despite the `Testimonials` component being present, so it avoids unsupported trust claims.
- The business is described as a small South African studio and avoids overclaiming awards or scale.

### Design issues

#### 1. Live production appears visually/deployment-wise different from local

- **Severity:** High
- **Category:** Design / Deployment
- **Exact file:** not determined from source alone
- **Description:** The browser's production accessibility snapshot showed a navigation and page structure that differed from the local source snapshot.
- **Why it matters:** Visitors may receive a build that does not match the audited codebase or the latest validated package.
- **Recommended solution:** Compare production bundle/build hash and deploy the verified local commit. Remove stale/failed deployments.
- **Expected benefit:** Ensures visitors see the latest, tested design and copy.

#### 2. International page has a very dense and mixed visual model

- **Severity:** Medium
- **Category:** Design
- **Exact file:** [app/global/page.tsx](/home/mzoxolob/WebProjects/sihleb/app/global/page.tsx)
- **Description:** The international page uses Tailwind utility styling while the main site uses the editorial CSS system. It is polished but visually distinct.
- **Why it matters:** A major route can feel like a separate brand or campaign rather than part of SihleB.
- **Recommended solution:** Retain the campaign structure but align spacing, card radii, headings, buttons and footer treatment with the main design system.
- **Expected benefit:** More coherent brand continuity and lower cognitive friction.

#### 3. Text contrast should be audited more precisely

- **Severity:** Medium
- **Category:** Accessibility / UI
- **Exact file:** [app/globals.css](/home/mzoxolob/WebProjects/sihleb/app/globals.css)
- **Description:** Muted blues and greys on dark backgrounds need contrast testing, especially small 9–10 px labels.
- **Why it matters:** Premium visual treatment should not reduce readability.
- **Recommended solution:** Run automated contrast checks and correct small-text values below WCAG AA.
- **Expected benefit:** Better readability and accessibility.

#### 4. The mobile sticky bar competes with form/floating surfaces

- **Severity:** Low
- **Category:** UX
- **Exact file:** [app/globals.css](/home/mzoxolob/WebProjects/sihleb/app/globals.css), [components/home/MobileStickyContactBar.tsx](/home/mzoxolob/WebProjects/sihleb/components/home/MobileStickyContactBar.tsx)
- **Description:** The site uses both fixed quick contact behavior and a form-focused hide rule.
- **Why it matters:** Fixed bars can cover content or draw attention away from form completion.
- **Recommended solution:** Keep one clear mobile CTA behavior, add bottom padding to relevant containers and re-test 320 px viewports.
- **Expected benefit:** Cleaner mobile navigation and fewer accidental coverages.

## 4. Responsive Design Findings

Verified browser checks:

- 375 px local and production: document width matched tested viewport width with no horizontal overflow.
- 768 px local: no horizontal overflow.
- 1440 px local: document content width was 1425 px vs. a 1440 px viewport, with no apparent overflow.

The mobile menu opens at 375 px, sets `aria-expanded="true"`, locks `document.body` overflow, and exposes a full-screen dialog. This is a positive implementation.

Potential verified source-based risks:

- [app/globals.css](/home/mzoxolob/WebProjects/sihleb/app/globals.css): only primary responsive breakpoint is 700 px, with an additional 1000 px insight/layout breakpoint.
- The 768 px layout remains desktop navigation and hidden mobile menu; there is no tablet-specific navigation breakpoint. It may feel crowded on narrow tablets.
- The international page uses Tailwind breakpoints and should be separately browser-tested at 320 px and 768 px.
- The pricing desktop table becomes a two-column utility at wider sizes and a one-column layout at 700 px. It should be verified at 701–900 px.
- The insight article TOC moves below content at 1000 px and remains sticky above that.
- The logo and footer use fixed 56 px/52 px sizes, which are stable, but the footer nav can become crowded in 375–700 px widths.

### Issue: Tablet navigation could be unclear

- **Severity:** Medium
- **Category:** Responsive Design
- **Exact file:** [app/globals.css](/home/mzoxolob/WebProjects/sihleb/app/globals.css): 129
- **Description:** Desktop navigation switches to mobile only at 700 px, leaving a compact desktop nav at 701–768 px.
- **Why it matters:** Narrow tablets may have insufficient space for links and CTA.
- **Recommended solution:** Consider a mobile/tablet breakpoint of 820–900 px or reduce gaps and link count.
- **Expected benefit:** More predictable tablet navigation.

## 5. Performance Findings

### Verified positive findings

- Most public content is statically prerendered or SSG.
- Most pages have no database or network data-fetch dependency.
- Static content is served with Next caching headers.
- `next/image` is used for the header/footer and insight images.
- Main content routes build successfully.
- The build route table shows static content for the root and service pages.

### Verified risks

#### 1. Images are globally unoptimized

- **Severity:** Medium
- **Category:** Performance
- **Exact file:** [next.config.mjs](/home/mzoxolob/WebProjects/sihleb/next.config.mjs), lines 6–9
- **Description:** `images.unoptimized: true` disables Next.js image optimization.
- **Why it matters:** This can increase image bytes and delay LCP/CLS on large layouts.
- **Recommended solution:** Enable optimization, use AVIF/WebP, explicit dimensions and responsive `sizes`.
- **Expected benefit:** Better LCP and lower bandwidth.

#### 2. Public logo assets are not consistently modern-sized

- **Severity:** Low
- **Category:** Performance / Image
- **Exact files:** [public/SihleB-Logo.jpeg](/home/mzoxolob/WebProjects/sihleb/public/SihleB-Logo.jpeg), [public/removebg.png](/home/mzoxolob/WebProjects/sihleb/public/removebg.png)
- **Description:** The logo is 10.4 KB and other brand PNG assets are 55–142 KB.
- **Why it matters:** Large brand PNGs could be avoided where SVG or compressed WebP is suitable.
- **Recommended solution:** Add vector or modern-format brand assets and serve exact display sizes.
- **Expected benefit:** Lower payload and sharper rendering.

#### 3. Third-party scripts add network and INP risk

- **Severity:** Medium
- **Category:** Performance
- **Exact file:** [app/layout.tsx](/home/mzoxolob/WebProjects/sihleb/app/layout.tsx), lines 29–42
- **Description:** Google Analytics is loaded after interaction, plus production also exposed Cloudflare Insights from hosting.
- **Why it matters:** Analytics/edge scripts can affect responsiveness and create duplicate measurement if configured elsewhere.
- **Recommended solution:** Audit active tags, use consent-aware loading if needed, and remove duplicate analytics.
- **Expected benefit:** Lower third-party JavaScript cost and cleaner measurement.

#### 4. CSS and client bundle size should be measured

- **Severity:** Medium
- **Category:** Performance
- **Description:** Lighthouse-equivalent tooling was not available, and installing Lighthouse was not permitted.
- **Why it matters:** A precise Lighthouse score, LCP, INP and CLS cannot be verified.
- **Recommended solution:** Run Lighthouse CI or Chrome UX report in the deployment environment.
- **Expected benefit:** Establish baseline scores and measurable regressions.

### Core Web Vitals status

- **LCP:** Not measured. High risk is mainly from hero typography and image/font behavior.
- **INP:** Not measured. Low-to-medium risk due to client header/menu/forms and third-party scripts.
- **CLS:** Not measured. Low-to-medium risk for reserved image dimensions, but layout should use fixed Next Image dimensions.
- **FCP:** Not measured. No hosted custom font or font preload was found.

## 6. SEO Findings

### Verified strengths

- Unique root metadata, dynamic service metadata and insight metadata are present.
- Canonical URLs are set for the root and dynamic routes.
- Open Graph metadata is present on the root, service pages and insights.
- Twitter/X metadata is present on dynamic and insight pages, though not on the root layout.
- Sitemap and robots routes exist.
- Organization, WebSite, Service, Breadcrumb and Article structured data patterns exist.
- The content targets legitimate South African keywords and local search intent.
- Heading structure is generally meaningful, though not every route was machine-audited.
- Public form fields and navigation use semantic elements.

### SEO issues

#### 1. Root and shared metadata lacks Twitter metadata

- **Severity:** Low
- **Category:** SEO / Social
- **Exact file:** [app/layout.tsx](/home/mzoxolob/WebProjects/sihleb/app/layout.tsx)
- **Description:** The root metadata defines Open Graph and keywords but no root Twitter card.
- **Why it matters:** Social previews can degrade or fall back inconsistently.
- **Recommended solution:** Add a root Twitter card matching the Open Graph defaults.
- **Expected benefit:** More consistent sharing previews.

#### 2. Sitemap omits the public international route

- **Severity:** Medium
- **Category:** SEO / Indexability
- **Exact file:** [app/sitemap.ts](/home/mzoxolob/WebProjects/sihleb/app/sitemap.ts)
- **Description:** `/global` is a public, indexable page but is not included in the route list. `/work/siko-mining-services` is intentionally excluded while consent is false.
- **Why it matters:** The global landing page may be discovered later or less reliably.
- **Recommended solution:** Decide index/noindex policy and add `/global` if intended for search.
- **Expected benefit:** Better discovery of every intended public landing page.

#### 3. Robots AI crawler policy is restrictive

- **Severity:** Low
- **Category:** SEO / AI discovery
- **Exact file:** [app/robots.ts](/home/mzoxolob/WebProjects/sihleb/app/robots.ts)
- **Description:** GPTBot, ClaudeBot and Google-Extended are disallowed while approved search bots are allowed.
- **Why it matters:** This intentionally limits AI training/extended crawling, but may reduce AI citation discovery.
- **Recommended solution:** Confirm this is the desired policy and document it.
- **Expected benefit:** Align crawler policy with business objectives.

#### 4. LocalBusiness schema completeness is limited

- **Severity:** Medium
- **Category:** Local SEO
- **Exact file:** [lib/seo.ts](/home/mzoxolob/WebProjects/sihleb/lib/seo.ts)
- **Description:** Address is only Johannesburg/Gauteng with no postal address, telephone or opening hours.
- **Why it matters:** Local entity confidence and rich-result completeness can be limited.
- **Recommended solution:** Add verified telephone, complete postal address, area served and opening hours if applicable.
- **Expected benefit:** Stronger local entity data.

#### 5. Placeholder CIPC/address data could undermine trust

- **Severity:** High
- **Category:** Business / SEO / Trust
- **Exact file:** [lib/site-data.ts](/home/mzoxolob/WebProjects/sihleb/lib/site-data.ts), lines 1–5
- **Description:** Registration number and address are TODO placeholders.
- **Why it matters:** If the business omits them intentionally, it is fine, but the source should not be left unresolved. Visible footer schema should not accidentally expose incomplete terms.
- **Recommended solution:** Insert verified details or keep them explicitly omitted.
- **Expected benefit:** Clear legal identity and less ambiguity.

#### 6. Public route `/website-design-gauteng` redirects rather than serving a canonical page

- **Severity:** Medium
- **Category:** SEO
- **Exact file:** [app/website-design-gauteng/route.ts](/home/mzoxolob/WebProjects/sihleb/app/website-design-gauteng/route.ts)
- **Description:** The route 301s to `/web-design-johannesburg`, while the dynamic slug map also contains `website-design-gauteng`.
- **Why it matters:** Duplicate/redirecting implementations create routing ambiguity and can confuse sitemap/indexing plans.
- **Recommended solution:** Remove the custom route and use one canonical Gauteng page, or make the redirect intentional and omit it from internal links.
- **Expected benefit:** Clear canonical routing.

#### 7. Content depth is not yet broad enough for local keyword scale

- **Severity:** Medium
- **Category:** SEO / Content
- **Description:** There are strong landing pages for core services, but no verified published insight article exists because the only current MDX file is a draft template.
- **Why it matters:** Content and internal linking opportunities are limited.
- **Recommended solution:** Publish useful South African customer guidance around pricing, small-business websites, hosting, maintenance and e-commerce.
- **Expected benefit:** Broader search coverage without keyword stuffing.

## 7. Security Findings

### Positive findings

- API key and sender values are read from environment variables and are not present in source.
- Project API HTML is escaped before email rendering.
- The international API rejects malformed JSON and validates URL, email and commercial acknowledgements.
- Honeypot fields are used in both forms.
- Request IDs prevent duplicate submissions in process memory.
- Project API limits body size and message length.
- Security headers are configured in [next.config.mjs](/home/mzoxolob/WebProjects/sihleb/next.config.mjs).
- No unsafe HTML rendering was found outside JSON-LD serialization in [components/Schema.tsx](/home/mzoxolob/WebProjects/sihleb/components/Schema.tsx).

### Security issues

#### 1. No Content Security Policy

- **Severity:** High
- **Category:** Security Headers
- **Exact file:** [next.config.mjs](/home/mzoxolob/WebProjects/sihleb/next.config.mjs)
- **Description:** The site has HSTS, nosniff, Referrer-Policy and permissions headers, but no CSP.
- **Why it matters:** A missing CSP removes an important defense against script injection and third-party abuse.
- **Recommended solution:** Introduce a nonce-compatible or strict-dynamic CSP after inventorying Analytics, Next.js scripts and Cloudflare.
- **Expected benefit:** Reduced impact of script injection.

#### 2. Rate limiting is process-local

- **Severity:** High
- **Category:** API Security / Abuse
- **Exact files:** [lib/rate-limit.ts](/home/mzoxolob/WebProjects/sihleb/lib/rate-limit.ts), [app/api/project-enquiry/route.ts](/home/mzoxolob/WebProjects/sihleb/app/api/project-enquiry/route.ts), [app/api/international-enquiry/route.ts](/home/mzoxolob/WebProjects/sihleb/app/api/international-enquiry/route.ts)
- **Description:** Both APIs use in-memory Maps/Sets. Process restarts, multiple regions or serverless instances do not share state.
- **Why it matters:** Attackers can exceed limits by repeated instances or restarting/rotating requests.
- **Recommended solution:** Use edge/WAF limits and persistent or shared rate limiting; include request IDs and provider-level quotas.
- **Expected benefit:** Reliable spam and abuse protection.

#### 3. Client IP trust behavior needs deployment verification

- **Severity:** Medium
- **Category:** Security
- **Exact file:** [app/api/project-enquiry/route.ts](/home/mzoxolob/WebProjects/sihleb/app/api/project-enquiry/route.ts), lines 126–136
- **Description:** The project route ignores forwarded headers unless `TRUST_PROXY_HEADERS=true`; the international route directly trusts `x-forwarded-for`.
- **Why it matters:** Misconfigured proxy trust can result in all users sharing an IP or spoofed addresses.
- **Recommended solution:** Use platform-known client-IP APIs or explicitly trust a configured proxy boundary.
- **Expected benefit:** Accurate, tamper-resistant rate limiting.

#### 4. Production/deployment security cannot be fully verified

- **Severity:** Medium
- **Category:** Security
- **Description:** Browser verification could confirm local Next headers and live status, but not secrets, hosting configuration, WAF, DDoS controls or provider permissions.
- **Why it matters:** Source-only security may be secure while infrastructure remains misconfigured.
- **Recommended solution:** Perform a hosting-platform security review and verify WAF, access, backups and logging.
- **Expected benefit:** Defense in depth.

#### 5. Dependency vulnerabilities are significant

- **Severity:** Critical
- **Category:** Dependency Security
- **Exact file:** [pnpm-lock.yaml](/home/mzoxolob/WebProjects/sihleb/pnpm-lock.yaml)
- **Description:** `pnpm audit --prod` reported 2 critical and 36 high findings across transitive dependencies.
- **Why it matters:** Vulnerable server or build dependencies can enable request confusion, IP spoofing, SSRF or DoS.
- **Recommended solution:** Upgrade direct and transitive dependencies, remove unused packages, and re-run audit.
- **Expected benefit:** Lower exploitable attack surface.

#### 6. Environment configuration is missing in the audit runtime

- **Severity:** High
- **Category:** Configuration
- **Description:** Local project and international APIs both returned `email_not_configured`.
- **Why it matters:** The local build cannot deliver enquiries. Production delivery is not verified.
- **Recommended solution:** Configure Resend sender/domain and verify DNS, sender permissions and production environment variables without exposing values.
- **Expected benefit:** Reliable lead capture.

## 8. Functionality Findings

### Verified route availability

The following local routes returned HTTP 200:

- `/`
- `/pricing`
- `/about`
- `/work`
- `/concept-work`
- `/insights`
- `/global`
- `/web-design-south-africa`
- `/web-development-johannesburg`
- `/ecommerce-website-design-south-africa`
- `/website-hosting-south-africa`
- `/website-maintenance`
- `/seo-web-design`
- `/custom-software-south-africa`
- `/web-design-johannesburg`

`/website-design-gauteng` returned 301 and `/work/siko-mining-services` returned 404 because the only case study has not been approved or published.

### Verified interactions

- Mobile menu opens/closes and `aria-expanded` changes.
- The mobile menu locks body overflow.
- WhatsApp links point to the configured number.
- Email links point to `hello@sihleb.co.za`.
- Client portfolio external links returned HTTP 200.
- FAQ interactions use native `<details>` and `<summary>`.
- API project/international enquiry validation rejects missing configuration safely.

### Functionality issues

#### 1. Lead forms are not currently deliverable in the audit environment

- **Severity:** Critical
- **Category:** Lead Generation
- **Exact file:** [app/api/project-enquiry/route.ts](/home/mzoxolob/WebProjects/sihleb/app/api/project-enquiry/route.ts), [app/api/international-enquiry/route.ts](/home/mzoxolob/WebProjects/sihleb/app/api/international-enquiry/route.ts)
- **Description:** Both API routes return `email_not_configured` locally.
- **Why it matters:** The primary conversion path can appear broken.
- **Recommended solution:** Configure and test the provider, sender, DNS and confirmation email in production.
- **Expected benefit:** Reliable enquiry delivery.

#### 2. Live production hydration error

- **Severity:** Critical
- **Category:** Runtime / Functionality
- **Description:** Production browser logs React Minified Error #418.
- **Why it matters:** Hydration failures can break client interactions or produce inconsistent UI.
- **Recommended solution:** Reproduce production stack trace from a non-minified/development build, identify server/client markup differences and redeploy.
- **Expected benefit:** Restore reliable client behavior.

#### 3. Home work anchor mismatch across deployed/local versions

- **Severity:** Medium
- **Category:** Navigation
- **Description:** The live production browser snapshot showed some homepage navigation as section anchors rather than the local source routes.
- **Why it matters:** Internal navigation can behave differently across deployments.
- **Recommended solution:** Confirm production bundle matches local source and avoid duplicate stale deployments.
- **Expected benefit:** Predictable navigation.

#### 4. International form has no browser verification yet

- **Severity:** Medium
- **Category:** Functionality
- **Exact file:** [components/global/GlobalApplicationForm.tsx](/home/mzoxolob/WebProjects/sihleb/components/global/GlobalApplicationForm.tsx)
- **Description:** Source validation and API validation are extensive, but a full four-step browser submission was not completed.
- **Why it matters:** UI validation, focus, review and success behavior should be observed end-to-end.
- **Recommended solution:** Test all steps and market selections with valid test addresses in a non-production environment.
- **Expected benefit:** Reduced form abandonment and fewer false failures.

## 9. Business and Conversion Findings

### Strengths

- Clear packages and starting prices are visible on the homepage and pricing page.
- Hosting renewal, free 12-month offer and domain caveat are stated repeatedly.
- Service categories are immediately understandable.
- Genuine client external work is linked, rather than presented as mockups.
- Concept work is clearly labelled not commissioned.
- The international route clearly presents fixed scope and payment-after-approval terms.
- FAQ is useful and native for fast browsing.
- The site provides quote, email and WhatsApp paths.

### Conversion risks

#### 1. Registration/address placeholders are visible in source

- **Severity:** High
- **Category:** Trust / Conversion
- **Exact file:** [lib/site-data.ts](/home/mzoxolob/WebProjects/sihleb/lib/site-data.ts)
- **Description:** `TODO_CIPC_REG` and `TODO_REGISTERED_ADDRESS` remain in source.
- **Why it matters:** The business may look less established if legal identity is omitted or if placeholders accidentally display.
- **Recommended solution:** Add verified details or intentionally remove footer/legal placeholders.
- **Expected benefit:** Higher trust.

#### 2. Email account pricing is unresolved

- **Severity:** Medium
- **Category:** Pricing / Conversion
- **Exact file:** [lib/site-data.ts](/home/mzoxolob/WebProjects/sihleb/lib/site-data.ts), lines 12–14
- **Description:** A TODO asks whether R35.99 is per mailbox or per business.
- **Why it matters:** Ambiguous email renewal terms can create objections and disputes.
- **Recommended solution:** Confirm whether the price is per mailbox or fixed per business and display exact inclusions.
- **Expected benefit:** Fewer pricing disputes.

#### 3. The pricing and hosting offer needs a consistent terms block

- **Severity:** High
- **Category:** Pricing / Conversion
- **Exact files:** [lib/site-data.ts](/home/mzoxolob/WebProjects/sihleb/lib/site-data.ts), [components/home/SeparatedPageSections.tsx](/home/mzoxolob/WebProjects/sihleb/components/home/SeparatedPageSections.tsx)
- **Description:** Hosting renews at R149.99/month after free 12 months, and website care starts at R450/month, but domain and email renewal details vary.
- **Why it matters:** Customers need to understand recurring costs, domain ownership and email/mailbox limits before quoting.
- **Recommended solution:** Add a concise recurring-cost summary next to every pricing package and legal terms.
- **Expected benefit:** Higher qualification and fewer surprise objections.

#### 4. International offer is highly caveated

- **Severity:** Medium
- **Category:** Conversion / Legal
- **Exact file:** [app/global/page.tsx](/home/mzoxolob/WebProjects/sihleb/app/global/page.tsx)
- **Description:** The page repeatedly describes terms as proposed and final ownership/hosting terms as unconfirmed.
- **Why it matters:** Customers may hesitate to apply if the commercial model is not finalized.
- **Recommended solution:** Replace proposal language with final agreed terms before the route is used for paid acquisition.
- **Expected benefit:** Stronger confidence and more qualified applications.

#### 5. Portfolio detail is limited

- **Severity:** Medium
- **Category:** Conversion / Credibility
- **Exact files:** [app/page.tsx](/home/mzoxolob/WebProjects/sihleb/app/page.tsx), [components/home/SeparatedPageSections.tsx](/home/mzoxolob/WebProjects/sihleb/components/home/SeparatedPageSections.tsx)
- **Description:** Client links are credible but no verified outcomes or screenshots are displayed.
- **Why it matters:** Potential customers trust work more when scope and outcomes are clear.
- **Recommended solution:** Add approved, concise case-study cards with client name, industry, scope and verified outcome.
- **Expected benefit:** More credible proof of capability.

## 10. Code Quality Findings

### Verified positive findings

- Strict TypeScript mode is enabled.
- ESLint passes.
- Production build passes.
- Components are mostly typed and small to medium in complexity.
- Insight metadata is strongly validated.
- API validation is explicit and server-side.
- No `as any` or unsafe HTML usage was found in the inspected source outside JSON-LD serialization.
- Native `details` is used for FAQ.
- Accessibility labels and live regions are present for forms and mobile navigation.

### Code quality issues

#### 1. Standalone `tsc --noEmit` fails due stale generated type paths

- **Severity:** Medium
- **Category:** Tooling
- **Exact file:** [tsconfig.json](/home/mzoxolob/WebProjects/sihleb/tsconfig.json)
- **Description:** `.next/dev/types/**/*.ts` includes generated files that were missing outside a running dev process.
- **Why it matters:** Developers cannot rely on a standalone type check unless they first create dev types.
- **Recommended solution:** Run type checking only after `next dev` or adjust `include`, if Next permits.
- **Expected benefit:** Reliable CI type validation.

#### 2. The route data module mixes data with rendering concerns

- **Severity:** Low
- **Category:** Maintainability
- **Exact file:** [app/[slug]/page.tsx](/home/mzoxolob/WebProjects/sihleb/app/[slug]/page.tsx)
- **Description:** A central pages map is appropriate now but grows into a schema/route/content monolith.
- **Why it matters:** SEO copy changes require edits to application code.
- **Recommended solution:** Move content to typed JSON/MDX or a content collection only if content volume warrants it.
- **Expected benefit:** Cleaner editorial operations.

#### 3. CSS duplication and route-specific overrides

- **Severity:** Low
- **Category:** Maintainability
- **Exact file:** [app/globals.css](/home/mzoxolob/WebProjects/sihleb/app/globals.css)
- **Description:** Several same-name responsive blocks and utility groups are split across the file.
- **Why it matters:** It increases regression risk and cascade ambiguity.
- **Recommended solution:** Split CSS into route/component layers while preserving visual behavior.
- **Expected benefit:** Easier maintenance and predictable cascade.

#### 4. Unused/unconventional component inventory should be cleaned

- **Severity:** Low
- **Category:** Dependency / Maintainability
- **Description:** Components such as `Testimonials.tsx` and `InteractiveVisuals.tsx` may not be linked by the main route. A complete import graph check is recommended.
- **Why it matters:** Dead components create maintenance confusion and may bloat tooling/build output.
- **Recommended solution:** Remove or document unused components after confirming no dynamic imports.
- **Expected benefit:** Smaller repository and clearer architecture.

## 11. Critical Issues

1. **Live React hydration error #418** — verify and redeploy a correct production build.
2. **Lead APIs currently report email not configured** — configure and test production Resend delivery.
3. **Dependency audit reports critical vulnerabilities** — remediate and re-audit.

## 12. High Priority Issues

1. Add or verify a strict Content Security Policy.
2. Replace process-local spam/rate limits with persistent/shared and WAF-backed protection.
3. Resolve CIPC registration/address and email mailbox pricing placeholders.
4. Confirm the production build matches the audited source.
5. Add final, consistent recurring hosting/domain/email terms.

## 13. Medium Priority Improvements

1. Enable Next image optimization and modern image formats.
2. Add `/global` to the sitemap or intentionally noindex it.
3. Fix or intentionally consolidate `/website-design-gauteng` routing.
4. Add root Twitter metadata and complete local structured data.
5. Improve tablet navigation breakpoint.
6. Run Lighthouse and field Core Web Vitals measurement.
7. Verify and refine international form browser behavior.
8. Add provider dashboard logging, alerting and retry handling.
9. Clarify hosted analytics and remove duplicate tracking.
10. Test 320 px and 200% zoom layouts.

## 14. Low Priority Improvements

1. Split and clean `globals.css`.
2. Audit/remove unused components and duplicate dependencies.
3. Add vector brand assets.
4. Add root/route social card variants.
5. Add AI crawler policy documentation.
6. Improve mobile sticky bar bottom spacing.

## 15. Recommended Architecture Improvements

1. Keep static App Router and server components as the base architecture.
2. Centralize type-safe content and route metadata in a small content model.
3. Split global CSS by route/system but preserve the existing visual language.
4. Use a platform-integrated rate limiter and WAF; do not rely solely on process memory.
5. Establish CI commands for lint, type check, build and dependency audit.
6. Add end-to-end tests for navigation, forms and pricing links.
7. Use a CMS or MDX collection only when editorial publishing frequency justifies it.
8. Add observability for API delivery failures and form funnel events.

## 16. Recommended Implementation Roadmap

### Phase 1: Critical fixes

- Rebuild and redeploy production from the verified commit.
- Reproduce and resolve React error #418.
- Configure and verify both enquiry APIs.
- Run dependency upgrades and remove unused packages.
- Resolve placeholder business terms.

### Phase 2: Design and UX improvements

- Align international route styling with the main brand system.
- Improve tablet breakpoint behavior.
- Complete a 320/375/768/1440 browser pass.
- Add a concise recurring-cost summary to pricing.
- Add approved case-study proof.

### Phase 3: Performance and SEO

- Enable Next image optimization and modern formats.
- Add Lighthouse CI, field Core Web Vitals and bundle budgets.
- Finish root Twitter metadata and local structured data.
- Clean canonical/sitemap routing.
- Publish genuine insights and strengthen internal linking.

### Phase 4: Advanced improvements

- Add persistent rate limiting and a production-grade spam strategy.
- Implement CSP and security monitoring.
- Add CMS/editorial tooling only if content cadence supports it.
- Add end-to-end testing and visual regression.
- Expand analytics funnels and lead attribution.

## Final Requirements

### A. Overall website quality score

**Overall: 76 / 100**

The score is based on:

- **Architecture and code (20%):** 86
- **Design and UX (20%):** 78
- **Performance (15%):** 68
- **SEO (15%):** 77
- **Security (15%):** 72
- **Conversion (15%):** 75

The strong build and clean information architecture earn a solid score, but the live hydration issue, unverified lead delivery, dependency findings and unresolved business data prevent a higher result.

### B. Separate category scores

| Category | Score | Explanation |
|---|---:|---|
| Design | 82 | Strong consistent editorial identity and clear section hierarchy |
| User experience | 78 | Clear journeys and mobile navigation, with proof and form gaps |
| Performance | 68 | Static/SSG base is good, but images and Lighthouse field data are incomplete |
| SEO | 77 | Strong metadata foundations but sitemap/local/schema gaps remain |
| Security | 72 | Good input and header foundations, but CSP/rate-limit/dependency issues remain |
| Accessibility | 70 | Semantic basics and reduced motion are present; contrast and full audit remain |
| Code quality | 86 | Build/lint pass and strict typing; maintainability cleanup remains |
| Conversion optimisation | 75 | Strong CTA/pricing structure, but unresolved terms and delivery need work |

### C. Top 10 issues to fix first

1. Resolve production React hydration error #418.
2. Configure and verify project and international enquiry email delivery.
3. Remediate critical/high dependency vulnerabilities.
4. Add a CSP.
5. Replace process-local rate limiting with shared/WAF controls.
6. Confirm production is deployed from the audited source.
7. Replace TODO CIPC/address and email mailbox terms.
8. Standardize hosting, domain and renewal terms.
9. Improve `/website-design-gauteng` canonical routing.
10. Complete Lighthouse and Core Web Vitals measurement.

### D. Top 10 opportunities

1. Publish approved client case studies with measurable outcomes.
2. Publish useful South Africa-specific insight content.
3. Add complete local Business/Service structured data.
4. Enable modern image optimization.
5. Add `Consent`-aware analytics and lead attribution.
6. Improve small-tablet navigation.
7. Add a concise “what happens after 12 months” pricing block.
8. Consolidate the international offer into final agreed terms.
9. Add end-to-end testing for all forms and menus.
10. Split CSS and create a documented component style system.

### E. Recommended implementation roadmap

Provided in Section 16.

### F. Features already implemented correctly and should not be unnecessarily changed

- App Router architecture and static generation.
- Centralized service-page data.
- Explicit `generateStaticParams`.
- Server components by default with targeted client components.
- Responsive mobile menu with Escape handling and body lock.
- Native FAQ `<details>/<summary>`.
- Project and international server-side validation.
- Honeypot fields.
- Security headers.
- WhatsApp and email contact paths.
- Mobile sticky contact bar that hides near the form/footer.
- Clear Express, pricing and hosting separation.
- Explicit labeling of concept work.
- Sitemap and robots routes.
- JSON-LD Organization, Website, Service and Breadcrumb patterns.
- Insight validation for dates, categories, tags and images.

### G. Things not verified

- Exact Lighthouse scores and actual LCP/INP/CLS values.
- Production Resend sender/domain configuration and actual email delivery.
- Production WAF/DDoS/rate-limit configuration.
- Hosting/DNS/provider account settings.
- Cookie consent and data-retention obligations.
- CIPC registration and final registered address.
- Full ownership/licensing terms for international projects.
- Confirmation that all third-party client links remain owned and active indefinitely.
- Full WCAG audit and automated contrast pass across every state and route.
- 320 px, 200% zoom, landscape, Android/iOS Safari and older browser behavior.
- Production source vs. local source parity after deployment.
- Real customer form submission success/failure in production.

