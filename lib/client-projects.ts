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
    detail: 'Travel management website with information about corporate travel services and a route for visitors to plan a trip.',
  },
  {
    name: 'Siko Mining Services',
    industry: 'Mining services',
    url: 'https://sikomining.co.za',
    detail: 'Website introducing Siko Mining Services and its support for the junior mining sector.',
  },
  {
    name: 'Eclipse Power Energy',
    industry: 'Solar and energy',
    detail: 'Website showing solar system categories and an option for customers to make an enquiry.',
  },
  {
    name: 'Armstrong SVT',
    industry: 'Custom manufacturing & branding',
    url: 'https://armstrongsvt.co.za',
    detail: 'Website presenting manufacturing capabilities, product photography and video work.',
  },
  {
    name: 'Lolly Beauty Bar',
    industry: 'Beauty',
    detail: 'Website presenting beauty services and allowing customers to make bookings.',
  },
  {
    name: 'NMAS Innovations',
    industry: 'Parent company / Technology partner',
    url: 'https://nmas.co.za',
    detail: 'Website presenting the company’s ICT solutions and technology brands.',
  },
]
