export const BUSINESS = {
  name: 'SihleB Digital Studio',
  legalName: 'NMAS INNOVATIONS (Pty) Ltd',
  registrationNumber: 'TODO_CIPC_REG',
  address: 'TODO_REGISTERED_ADDRESS',
}

export const ESSENTIAL_PRICE = {
  amount: 7700,
  label: 'R7,700',
} as const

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

export const HOSTING_RENEWAL = {
  amount: 'R149.99',
  period: 'month',
} as const

export const HOSTING_MONTHLY_PRICE = `${HOSTING_RENEWAL.amount}/${HOSTING_RENEWAL.period}`
export const HOSTING_OFFER_COPY = `Hosting from ${HOSTING_MONTHLY_PRICE}. Included free for the first 12 months with every website package.`
export const HOSTING_RENEWAL_COPY = `After the free 12 months, hosting renews at ${HOSTING_MONTHLY_PRICE}.`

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
