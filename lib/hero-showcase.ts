export type HeroShowcaseSlide = {
  slug: string
  name: string
  industry: string
  url: string
  desktopImage: string
  mobileImage: string
  alt: string
  promoLabel?: string
}

export const heroShowcaseSlides: HeroShowcaseSlide[] = [
  {
    slug: 'travel-class-sa',
    name: 'Travel Class SA',
    industry: 'Travel management',
    url: 'https://travelclasssa.com',
    desktopImage: '/images/work/travel-class-sa-desktop.webp',
    mobileImage: '/images/work/travel-class-sa-mobile.webp',
    alt: 'Travel Class SA website homepage displayed on desktop',
    promoLabel: 'Featured project',
  },
  {
    slug: 'eclipse-power-energy',
    name: 'Eclipse Power Energy',
    industry: 'Solar and energy',
    url: 'https://eclipsepower.co.za',
    desktopImage: '/images/work/eclipse-power-energy-desktop.webp',
    mobileImage: '/images/work/eclipse-power-energy-mobile.webp',
    alt: 'Eclipse Power Energy website homepage displayed on desktop',
  },
  {
    slug: 'lolly-beauty-bar',
    name: 'Lolly Beauty Bar',
    industry: 'Beauty',
    url: 'https://lollybeautybar.co.za',
    desktopImage: '/images/work/lolly-beauty-bar-desktop.webp',
    mobileImage: '/images/work/lolly-beauty-bar-mobile.webp',
    alt: 'Lolly Beauty Bar website homepage displayed on desktop',
  },
  {
    slug: 'armstrong-svt',
    name: 'Armstrong SVT',
    industry: 'Custom manufacturing & branding',
    url: 'https://armstrongsvt.co.za',
    desktopImage: '/images/work/armstrong-svt-desktop.webp',
    mobileImage: '/images/work/armstrong-svt-mobile.webp',
    alt: 'Armstrong SVT website homepage displayed on desktop',
  },
  {
    slug: 'siko-mining-services',
    name: 'Siko Mining Services',
    industry: 'Mining services',
    url: 'https://sikomining.co.za',
    desktopImage: '/images/work/siko-mining-services-desktop.webp',
    mobileImage: '/images/work/siko-mining-services-mobile.webp',
    alt: 'Siko Mining Services website homepage displayed on desktop',
  },
  {
    slug: 'nmas-innovations',
    name: 'NMAS Innovations',
    industry: 'Parent company / Technology partner',
    url: 'https://nmas.co.za',
    desktopImage: '/images/work/nmas-innovations-desktop.webp',
    mobileImage: '/images/work/nmas-innovations-mobile.webp',
    alt: 'NMAS Innovations website homepage displayed on desktop',
  },
]
