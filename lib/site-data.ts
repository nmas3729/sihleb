export const BUSINESS = {
  name: 'SihleB Digital Studio',
  legalName: 'NMAS INNOVATIONS (Pty) Ltd',
  registrationNumber: '2023/727067/07',
  address: 'TODO_REGISTERED_ADDRESS',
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
  'Every studio package is designed from scratch — no third-party themes.'

export const VAT_STATUS_COPY = 'Not VAT registered — no VAT added.'

export const EXPRESS_MAILBOX_YEAR_2_RENEWAL_PRICE = 'TO_BE_CONFIRMED'
export const EXPRESS_SUBMISSION_TYPE = 'express'
export const EXPRESS_SERVICE_LABEL = 'SihleB Express'
export const EXPRESS_TEASER_LINK_COPY = 'Explore SihleB Express.'
export const EXPRESS_PRICING_LINK_COPY = 'EXPLORE THE OFFER'
export const EXPRESS_PROMO_CONTENT = {
  eyebrow: '[ SIHLEB EXPRESS / SMALL BUSINESS WEBSITE OFFER ]',
  heading: ['GET YOUR BUSINESS', 'ONLINE.'],
  intro: 'A professional online presence, made simpler.',
  description: 'Quality business websites for small businesses looking for a straightforward, affordable way to establish themselves online.',
  support: 'Designed for simplicity. Built for your business.',
  scopeSummary: 'Predefined website structure, standard business functionality and a defined project scope. Customisation is limited; each website is professionally reviewed before launch.',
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
  description: 'A focused one-page scrolling website on an in-house SihleB layout, with transparent scope, pricing, and managed hosting for South African businesses.',
  eyebrow: '[ SIHLEB EXPRESS / ONE-PAGE WEBSITE ]',
  heading: ['A clear first step', 'for your business.'],
  intro: 'A focused, one-page scrolling website for businesses that need a professional online presence with a defined scope and straightforward setup.',
  template: 'Express uses an in-house SihleB template, written by SihleB—not a third-party theme. It is a separate, tightly scoped offer; SihleB studio packages remain designed from scratch for each project.',
  personalizationEyebrow: '[ A DEFINED LAYOUT / YOUR BRAND ]',
  personalizationHeading: ['PERSONALIZED', 'WHERE IT COUNTS.'],
  personalizedHeading: 'What we personalize',
  personalized: ['Your logo', 'Colours', 'Typography pairing', 'Copy you provide', 'Photos you provide', 'WhatsApp + direct email links'],
  fixedHeading: 'What stays fixed',
  fixed: ['Section order', 'Grid', 'Navigation pattern', 'One page only—no extra pages', 'No custom components'],
  pricingHeading: 'Straightforward pricing.',
  pricingEyebrow: '[ SIHLEB EXPRESS / WEBSITE INVESTMENT ]',
  pricingIntro: 'Both options cover the same fixed one-page scope. Choose the payment arrangement that suits you.',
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
  startClock: 'The 5–7 business day delivery window starts when Month 1 (R450) or the full R4,200 is paid and your final text, logo, and contact details are ready.',
  automatedBilling: 'Automated billing applies to the monthly plan only; there is no manual EFT chasing.',
  handover: 'Full handover and zero-lock-in migration become available after 12 paid months, or earlier with early settlement.',
  nonPayment: 'If a payment is missed, the site pauses after a 7-day reminder.',
  yearTwoHeading: 'Year 2 / Month 13',
  intakeEyebrow: '[ READY TO GET STARTED? ]',
  intakeHeading: ['YOUR ONE-PAGE', 'WEBSITE STARTS HERE.'],
  intakeIntro: 'Choose your layout and confirm your launch details are ready.',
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
      'Bespoke design from scratch (no templates)',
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
      'Bespoke UX strategy',
      'Custom design system',
      'E-commerce or third-party API integrations',
      'Priority technical support',
    ],
  },
] as const

export const SIGN_UP_BONUS_COPY =
  'Every new website build includes 12 months of managed hosting + a free .co.za domain registration (first 12 months) + 3 business email accounts for 12 months when you sign up. The free first-year domain registration covers .co.za only; other extensions (such as .com or regional SADC TLDs) are quoted at registrar cost. After the first 12 months, hosting renews at R149.99/month, business email accounts renew at R900/year, and annual .co.za domain renewal is covered by the client at standard registrar rates (or migrate anytime with zero lock-in).'

export const PRICING_PAYMENT_NOTE =
  "Quotes are billed in ZAR. South African clients can pay via EFT, Ozow, or Payfast. Clients elsewhere in SADC can pay by international Visa or Mastercard via Payfast, or by bank transfer (SWIFT), with any bank or FX charges covered on the sender's side."

export const HOME_FAQS = [
  {
    question: 'How much does a website cost?',
    answer: `Projects start from ${ESSENTIAL_PRICE.label} for a focused business website. Larger websites, ecommerce, integrations and strategy are quoted according to scope.`,
  },
  {
    question: 'How long does a website take?',
    answer: 'Most focused business websites take approximately 3–6 weeks once content, feedback and approvals are available.',
  },
  {
    question: 'Do you provide copywriting?',
    answer: 'We can help structure and refine your content. Full copywriting and photography can be added where needed.',
  },
  {
    question: 'Will my website be SEO-friendly?',
    answer: 'Every website includes technical SEO foundations. Ongoing search growth requires content, authority and continuous optimisation.',
  },
  {
    question: 'Can I host elsewhere?',
    answer: 'Yes. SihleB hosting gives you one point of contact for performance, security and support, but you are not locked into it.',
  },
  {
    question: 'What happens after launch?',
    answer: 'We provide handover support and offer hosting, maintenance and growth plans so the website remains useful after it goes live.',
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
export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`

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
