export type ClientProject = {
  name: string
  industry: string
  url?: string
  detail?: string
  image?: string
  mobileImage?: string
  imageAlt?: string
  outcome?: string
  services?: string[]
  hostedBySihleB?: boolean
  caseStudySlug?: string
}

export const clientProjects: ClientProject[] = [
  {
    name: 'Travel Class SA',
    industry: 'Travel management',
    url: 'https://travelclasssa.com',
    detail: 'Travel management website with information about corporate travel services and a route for visitors to plan a trip.',
    image: '/images/work/travel-class-sa-desktop.webp',
    mobileImage: '/images/work/travel-class-sa-mobile.webp',
    imageAlt: 'Travel Class SA website screenshot',
    services: ['Web design', 'Hosting'],
    hostedBySihleB: true,
    caseStudySlug: 'eclipse-power-energy',
  },
  {
    name: 'Eclipse Power Energy',
    industry: 'Solar and energy',
    url: 'https://eclipsepower.co.za',
    detail: 'Solar and battery product website with a free quote request form.',
    services: ['Web design', 'Quote form', 'Hosting'],
    image: '/images/work/eclipse-power-energy-desktop.webp',
    mobileImage: '/images/work/eclipse-power-energy-mobile.webp',
    imageAlt: 'Eclipse Power Energy website screenshot',
    hostedBySihleB: true,
    caseStudySlug: 'lollys-nail-bar',
  },
  {
    name: 'Armstrong SVT',
    industry: 'Custom manufacturing & branding',
    url: 'https://armstrongsvt.co.za',
    detail: 'Website presenting manufacturing capabilities, product photography and video work.',
    image: '/images/work/armstrong-svt-desktop.webp',
    mobileImage: '/images/work/armstrong-svt-mobile.webp',
    imageAlt: 'Armstrong SVT website screenshot',
    services: ['Web design', 'Hosting'],
    hostedBySihleB: true,
  },
  {
    name: 'Siko Mining Services',
    industry: 'Mining services',
    url: 'https://sikomining.co.za',
    detail: 'Website introducing Siko Mining Services and its support for the junior mining sector.',
    image: '/images/work/siko-mining-services-desktop.webp',
    mobileImage: '/images/work/siko-mining-services-mobile.webp',
    imageAlt: 'Siko Mining Services website screenshot',
    services: ['Web design', 'Hosting'],
    hostedBySihleB: true,
  },
  {
    name: 'Lolly Beauty Bar',
    industry: 'Beauty',
    url: 'https://lollybeautybar.co.za',
    detail: 'Nail studio website where customers book appointments via WhatsApp.',
    services: ['Web design', 'WhatsApp booking', 'Hosting'],
    image: '/images/work/lolly-beauty-bar-desktop.webp',
    mobileImage: '/images/work/lolly-beauty-bar-mobile.webp',
    imageAlt: 'Lolly Beauty Bar website screenshot',
    hostedBySihleB: true,
  },
  {
    name: 'NMAS Innovations',
    industry: 'Parent company / Technology partner',
    url: 'https://nmas.co.za',
    detail: 'Website presenting the company’s ICT solutions and technology brands.',
    image: '/images/work/nmas-innovations-desktop.webp',
    mobileImage: '/images/work/nmas-innovations-mobile.webp',
    imageAlt: 'NMAS Innovations website screenshot',
    services: ['Web design', 'Hosting'],
    hostedBySihleB: true,
  },
]
