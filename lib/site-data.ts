export const BUSINESS = {
  name: 'SihleB Digital Studio',
  legalName: 'NMAS INNOVATIONS (Pty) Ltd',
  registrationNumber: '2023/727067/07',
}

export const ESSENTIAL_PRICE = {
  amount: 7700,
  label: 'R7,700',
} as const

export const LEGAL_FOOTER_COPY =
  `SihleB Digital Studio, a division of ${BUSINESS.legalName} (Reg. No. ${BUSINESS.registrationNumber}) · © 2026 All rights reserved.`

// TODO: Confirm whether this is priced per mailbox or per business.
export const BUSINESS_EMAIL_MONTHLY_PRICE = 'R35.99'

export const PROJECT_BUDGET_OPTIONS: readonly string[] = [
  'Not sure yet',
  `${ESSENTIAL_PRICE.label} Essential`,
  'R13,700 Launch',
  'R18,500 Growth',
  'R32,000+ Signature',
]

export const WEBSITE_PAGE_LIMITS = {
  essential: 'Up to 5 pages',
  launch: 'Up to 10 pages',
  growth: 'Up to 20 pages',
  signature: 'Scoped per project',
} as const

export const CUSTOM_BUILD_PRICING_COPY =
  'Our studio websites are designed and built for the agreed scope. We do not use third-party themes.'

export const VAT_STATUS_COPY = 'SihleB is not VAT registered, so VAT is not added.'

export const WEBSITE_DELIVERY_TIMELINE_COPY =
  'Most eligible business websites can be ready within 7–14 days. The timeline starts once the scope and initial payment are confirmed and the required content is ready. Feedback and approvals need to arrive on time. Larger projects, custom integrations and scope changes may take longer.'

export const EXPRESS_MAILBOX_YEAR_2_RENEWAL_PRICE = 'TO_BE_CONFIRMED'
export const EXPRESS_SUBMISSION_TYPE = 'express'
export const EXPRESS_SERVICE_LABEL = 'SihleB Express'
export const EXPRESS_TEASER_LINK_COPY = 'Explore SihleB Express.'
export const EXPRESS_PRICING_LINK_COPY = 'EXPLORE THE OFFER'
export const EXPRESS_PROMO_CONTENT = {
  eyebrow: '[ SIHLEB EXPRESS / SMALL BUSINESS WEBSITE OFFER ]',
  heading: ['A ONE-PAGE WEBSITE', 'WITH CLEAR SCOPE.'],
  intro: 'A fixed-scope website for businesses that need one page to explain their services and how to get in touch.',
  description: 'SihleB Express suits businesses that need a single page with standard features and do not require extra pages or custom components.',
  support: 'One page. A fixed layout. Your supplied content and branding.',
  scopeSummary: 'One page using a predefined SihleB layout and standard business features. We personalise the supplied branding and content, then review the site before launch. Extra pages and custom components are outside the offer.',
} as const

export const EXPRESS_PAYMENT_OPTIONS = [
  {
    value: 'once_off',
    label: 'R4,200 once-off',
    price: 'R4,200',
    title: 'Once-off build',
    includes: 'Includes 12 months of managed hosting, .co.za domain registration for year one, and one business mailbox for year one.',
  },
  {
    value: 'monthly_12m',
    label: 'R450/month · 12-month plan',
    price: 'R450/month',
    title: 'Managed website plan',
    includes: 'A 12-month minimum managed website plan including hosting, .co.za domain, and one business mailbox.',
  },
] as const

export const EXPRESS_LAYOUT_OPTIONS = [
  'Layout 01 — Editorial',
  'Layout 02 — Split feature',
  'Layout 03 — Studio grid',
] as const

export const EXPRESS_CONTENT = {
  title: 'SihleB Express | One-Page Website South Africa',
  description: 'A one-page website on an in-house SihleB layout, with clear scope, fixed pricing and managed hosting for South African businesses.',
  eyebrow: '[ SIHLEB EXPRESS / ONE-PAGE WEBSITE ]',
  heading: ['A ONE-PAGE WEBSITE', 'WITH CLEAR SCOPE.'],
  intro: 'A fixed-scope, one-page website for businesses that need to explain their services and give customers clear contact details.',
  template: 'SihleB Express uses an in-house layout, not a third-party theme. The section order, grid and navigation stay fixed while we apply your logo, colours, typography and supplied content. The full studio packages are designed and built for each project.',
  personalizationEyebrow: '[ A DEFINED LAYOUT / YOUR BRAND ]',
  personalizationHeading: ['PERSONALISED', 'FOR YOUR BUSINESS.'],
  personalizedHeading: 'What we personalise',
  personalized: ['Your logo', 'Colours', 'Typography pairing', 'Copy you provide', 'Photos you provide', 'WhatsApp + direct email links'],
  fixedHeading: 'What stays fixed',
  fixed: ['Section order', 'Grid', 'Navigation pattern', 'One page only, with no extra pages', 'No custom components'],
  pricingHeading: 'Straightforward pricing.',
  pricingEyebrow: '[ SIHLEB EXPRESS / WEBSITE INVESTMENT ]',
  pricingIntro: 'Both options include the same fixed one-page scope. Choose between the once-off payment and the 12-month plan.',
  vatNote: VAT_STATUS_COPY,
  includedHeading: 'Included in the build',
  includedEyebrow: '[ CLEAR SCOPE ]',
  included: [
    'One-page in-house SihleB layout',
    'Mobile-ready build',
    'WhatsApp + direct email links',
    'SSL',
    'Daily backups',
    'One consolidated revision round',
  ],
  excludedHeading: 'Outside the fixed scope',
  excludedEyebrow: '[ NOT INCLUDED ]',
  excluded: [
    'Copywriting',
    'Logo design',
    'Extra pages',
    'Booking, e-commerce, or custom integrations',
    'Discovery calls',
  ],
  guardrailsHeading: 'How the plan works',
  startClock: 'The 5–7 business day delivery window starts when Month 1 (R450) or the full R4,200 is paid and your final text, logo and contact details are ready.',
  automatedBilling: 'Automated billing applies to the monthly plan only; there is no manual EFT chasing.',
  handover: 'Full handover and zero-lock-in migration become available after 12 paid months, or earlier with early settlement.',
  nonPayment: 'If a payment is missed, the site pauses after a 7-day reminder.',
  yearTwoHeading: 'Year 2 / Month 13',
  intakeEyebrow: '[ READY TO GET STARTED? ]',
  intakeHeading: ['REQUEST A SIHLEB', 'EXPRESS WEBSITE.'],
  intakeIntro: 'Choose a layout and confirm your final text, logo and contact details are ready.',
  readinessLabel: 'I confirm my final text, logo, and contact details are ready.',
  responseExpectation: 'We respond within 1 business day. WhatsApp is fastest.',
  backToStudio: 'Explore full studio pricing',
  continueLabel: 'SEE THE OPTIONS',
  startLabel: 'START YOUR EXPRESS SITE',
  nameLabel: 'NAME',
  businessLabel: 'BUSINESS NAME',
  phoneLabel: 'WHATSAPP NUMBER',
  emailLabel: 'EMAIL',
  paymentOptionLabel: 'PAYMENT OPTION',
  layoutChoiceLabel: 'LAYOUT CHOICE',
  selectPaymentLabel: 'Select an option',
  selectLayoutLabel: 'Choose a layout',
  submitLabel: 'REQUEST MY EXPRESS SITE',
  sendingLabel: 'SENDING…',
  successTitle: 'REQUEST RECEIVED.',
  successMessage: 'Thanks. We’ll review your details and respond within 1 business day.',
  errorTitle: 'COULD NOT SEND YOUR REQUEST.',
  errorMessage: 'Please try again or email',
  messageOnWhatsApp: 'Message us on WhatsApp',
  whatsappLabel: 'WHATSAPP',
} as const

export const PRICING_TIERS = [
  {
    name: 'ESSENTIAL',
    price: ESSENTIAL_PRICE.label,
    pageLimit: WEBSITE_PAGE_LIMITS.essential,
    deliverables: [
      'Custom design for the agreed scope',
      'Mobile-ready layout',
      'WhatsApp + direct email links',
      'Custom API contact form available as an optional add-on',
    ],
  },
  {
    name: 'LAUNCH',
    price: 'R13,700',
    pageLimit: WEBSITE_PAGE_LIMITS.launch,
    deliverables: [
      'Custom page layouts',
      'Foundational SEO',
      'Custom API-connected enquiry form + WhatsApp',
    ],
  },
  {
    name: 'GROWTH',
    price: 'R18,500',
    pageLimit: WEBSITE_PAGE_LIMITS.growth,
    deliverables: [
      'Conversion-focused structure',
      'Analytics + lead tracking',
      'Speed tuning',
      'Custom API enquiry forms',
    ],
    featured: true,
  },
  {
    name: 'SIGNATURE',
    price: 'R32,000+',
    pageLimit: WEBSITE_PAGE_LIMITS.signature,
    deliverables: [
      'Project-specific UX planning',
      'Custom design system',
      'E-commerce or third-party API integrations',
      'Priority technical support',
    ],
  },
] as const

export const SIGN_UP_BONUS_COPY =
  'Every new website package includes 12 months of managed hosting, one free .co.za domain registration for the first year and three business email accounts for 12 months. The domain offer applies only to .co.za registrations. Other extensions, including .com and regional SADC domains, are quoted at registrar cost. After the first year, hosting renews at R149.99 per month, business email accounts renew at R900 per year and the client pays the applicable annual domain renewal fee. You can move the website to another provider at any time.'

export const PRICING_PAYMENT_NOTE =
  'Quotes are issued in South African rand (ZAR). South African clients can pay by EFT, Ozow or PayFast. Clients elsewhere in the SADC region can pay with an international Visa or Mastercard through PayFast, or by SWIFT transfer. Bank transfer and currency conversion charges are for the sender.'

export const HOME_FAQS = [
  {
    question: 'How long does it take to build a website?',
    answer: 'Most eligible business websites can be ready within 7–14 days once the scope, initial payment and required content are confirmed. We confirm the delivery window for each project. Larger websites and custom integrations may take longer.',
  },
  {
    question: 'Can my website really be ready in 7–14 days?',
    answer: 'Yes, if the project qualifies and you provide the required copy, images and access on time. Feedback and approvals should also be consolidated. Larger projects, custom integrations and late changes need more time.',
  },
  {
    question: 'What do I need to provide before development starts?',
    answer: 'Prepare final service information, logo and approved images, contact details and any account access needed for the agreed scope. We will confirm the exact requirements before work starts.',
  },
  {
    question: 'How much does a professional website cost?',
    answer: `Projects start from ${ESSENTIAL_PRICE.label} for a focused business website. Larger websites, e-commerce, integrations and strategy are quoted according to scope.`,
  },
  {
    question: 'Is website hosting included?',
    answer: 'Every new studio website package includes 12 months of managed hosting. After that, hosting renews at R149.99 per month. You can move the website to another hosting provider at any time.',
  },
  {
    question: 'Will my website work on mobile phones?',
    answer: 'Yes. Every website is built to adapt to mobile, tablet, and desktop screens, then checked across key layouts before launch.',
  },
  {
    question: 'Will my website be optimised for Google?',
    answer: 'Every build includes technical SEO foundations such as clear page structure and search metadata. Ongoing SEO depends on useful content, relevant search activity and continued optimisation. No particular ranking position is guaranteed.',
  },
  {
    question: 'Can I request changes after launch?',
    answer: 'Yes. We agree and quote post-launch changes before work begins unless they are already covered by your support plan.',
  },
  {
    question: 'Do you redesign existing websites?',
    answer: 'Yes. We can review the current site, clarify what should change, and scope a redesign around your business goals and the functionality you need.',
  },
  {
    question: 'Do you provide ongoing website maintenance?',
    answer: 'Yes. We offer hosting, maintenance and Website Care plans for updates and support after launch.',
  },
  {
    question: 'Do you provide copywriting?',
    answer: 'We can help structure and refine your content. Full copywriting and photography can be added where needed and quoted as part of the project scope.',
  },
  {
    question: 'Do you work outside Johannesburg and Cape Town?',
    answer: 'Yes. We work remotely across South Africa and the wider SADC region, with direct communication and one point of contact from kickoff to launch.',
  },
] as const

export const HOSTING_RENEWAL = {
  amount: 'R149.99',
  period: 'month',
} as const

export const HOSTING_MONTHLY_PRICE = `${HOSTING_RENEWAL.amount}/${HOSTING_RENEWAL.period}`
export const HOSTING_OFFER_COPY = `Hosting from ${HOSTING_MONTHLY_PRICE}. Included free for the first 12 months with every website package.`
export const HOSTING_RENEWAL_COPY = `After the free 12 months, hosting renews at ${HOSTING_MONTHLY_PRICE}.`
export const EXPRESS_YEAR_2_COPY =
  `From month 13, hosting is ${HOSTING_MONTHLY_PRICE}; one business mailbox renews at ${EXPRESS_MAILBOX_YEAR_2_RENEWAL_PRICE === 'TO_BE_CONFIRMED' ? 'a price to be confirmed' : EXPRESS_MAILBOX_YEAR_2_RENEWAL_PRICE}; the client covers annual .co.za renewal at standard registrar rates.`

export const WHATSAPP_NUMBER = '27714664935'
export const WHATSAPP_PREFILL_MESSAGE = "Hi SihleB, I'd like to enquire about your website design services."
export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_PREFILL_MESSAGE)}`

export const DOMAIN_RENEWAL_NOTE =
  'Domain renewal fees vary by registrar and change over time. We confirm the current price with you before any renewal is processed.'

export type Testimonial = {
  quote: string
  name: string
  role: string
  business: string
  outcome?: string
  consent: boolean
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'SihleB Digital Studio developed and hosts our website, giving Travel Class SA a professional online presence.',
    name: 'Levy',
    role: 'CEO',
    business: 'Travel Class SA',
    consent: false,
  },
  {
    quote:
      'SihleB Digital Studio developed and hosts our website, helping Eclipse Power Energy present our business online.',
    name: 'Vee',
    role: 'Executive Director',
    business: 'Eclipse Power Energy',
    consent: false,
  },
  {
    quote:
      'SihleB Digital Studio developed and hosts our website, giving Siko Mining Services a professional online presence.',
    name: 'Banani',
    role: 'CEO / Executive Director',
    business: 'Siko Mining Services',
    consent: false,
  },
]
