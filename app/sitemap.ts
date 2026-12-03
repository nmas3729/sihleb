import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', 'web-design-south-africa', 'web-design-johannesburg', 'web-development-johannesburg', 'ecommerce-website-design-south-africa', 'website-hosting-south-africa', 'website-maintenance', 'seo-web-design', 'custom-software-south-africa', 'pricing', 'work', 'about', 'concept-work']
  return routes.map((route, index) => ({
    url: `https://sihleb.co.za/${route}`,
    changeFrequency: 'monthly' as const,
    priority: index === 0 ? 1 : 0.7,
  }))
}