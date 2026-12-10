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
    detail: 'Custom travel architecture with streamlined journey selection and quote flows.',
  },
  {
    name: 'Siko Mining Services',
    industry: 'Mining services',
    url: 'https://sikomining.co.za',
    detail: 'Custom responsive structure with clear service and operational storytelling.',
  },
  {
    name: 'Eclipse Power Energy',
    industry: 'Solar and energy',
    detail: 'Custom solar architecture with clear system categories and quote capture.',
  },
  {
    name: 'Armstrong SVT',
    industry: 'Custom manufacturing & branding',
    url: 'https://armstrongsvt.co.za',
    detail: 'Purpose-built navigation presenting manufacturing capability and brand clarity.',
  },
  {
    name: 'Lolly Beauty Bar',
    industry: 'Beauty',
    detail: 'Custom responsive presentation with focused service discovery and booking paths.',
  },
  {
    name: 'NMAS Innovations',
    industry: 'Client website (details restricted)',
    detail: 'Restrained custom architecture delivering clear information and technical navigation.',
  },
]
