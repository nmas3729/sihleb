export type ClientProject = {
  name: string
  industry: string
  url?: string
  detail?: string
}

export const clientProjects: ClientProject[] = [
  {
    name: 'Travel Class SA',
    industry: 'Travel management',
    url: 'https://travelclasssa.com',
    detail: 'A custom website designed to make it easier for customers to explore travel options and request quotations.',
  },
  {
    name: 'Siko Mining Services',
    industry: 'Mining services',
    url: 'https://sikomining.co.za',
    detail: 'A professional online presence for a business operating in the mining sector.',
  },
  {
    name: 'Eclipse Power Energy',
    industry: 'Solar and energy',
    detail: 'A website with dedicated solar system categories and enquiry options to help customers find suitable solutions.',
  },
  {
    name: 'Armstrong SVT',
    industry: 'Custom manufacturing & branding',
    url: 'https://armstrongsvt.co.za',
    detail: 'A website that presents the company’s manufacturing services and branding capabilities.',
  },
  {
    name: 'Lolly Beauty Bar',
    industry: 'Beauty',
    detail: 'A responsive website that helps customers explore available beauty services and make bookings.',
  },
  {
    name: 'NMAS Innovations',
    industry: 'Parent company / Technology partner',
    url: 'https://nmas.co.za',
  },
]
