import type { MetadataRoute } from 'next'
import { getPublishedCaseStudies } from '@/lib/case-studies'
import { getPublishedInsights } from '@/lib/insights'
import { siteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', 'web-design-south-africa', 'web-design-johannesburg', 'web-development-johannesburg', 'ecommerce-website-design-south-africa', 'website-hosting-south-africa', 'website-maintenance', 'seo-web-design', 'custom-software-south-africa', 'pricing', 'express', 'work', 'about', 'concept-work']
  const staticRoutes = routes.map((route, index) => ({
    url: `${siteUrl}/${route}`,
    changeFrequency: 'monthly' as const,
    priority: index === 0 ? 1 : 0.7,
  }))

  return [
    ...staticRoutes,
    {
      url: `${siteUrl}/insights`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...getPublishedInsights().map(insight => ({
      url: `${siteUrl}/insights/${insight.slug}`,
      lastModified: insight.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...getPublishedCaseStudies().map(caseStudy => ({
      url: `${siteUrl}/work/${caseStudy.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}