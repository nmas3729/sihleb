import type { MetadataRoute } from 'next'
import { getPublishedCaseStudies } from '@/lib/case-studies'
import { getPublishedInsights } from '@/lib/insights'
import { getIndexableLocationPageSlugs, locationPages } from '@/lib/location-pages'
import { siteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', 'web-development-johannesburg', 'ecommerce-website-design-south-africa', 'website-hosting-south-africa', 'website-maintenance', 'seo-web-design', 'custom-software-south-africa', 'pricing', 'express', 'work', 'about', 'concept-work', 'free-website-audit', 'privacy-policy', 'terms', 'cookie-policy'] as const
  const staticRouteLastModified: Record<(typeof routes)[number], string> = {
    '': '2026-12-11',
    'web-development-johannesburg': '2026-12-11',
    'ecommerce-website-design-south-africa': '2026-12-11',
    'website-hosting-south-africa': '2026-12-11',
    'website-maintenance': '2026-12-11',
    'seo-web-design': '2026-12-11',
    'custom-software-south-africa': '2026-12-11',
    pricing: '2026-12-11',
    express: '2026-12-11',
    work: '2026-12-11',
    about: '2026-12-11',
    'concept-work': '2026-12-11',
    'free-website-audit': '2026-12-12',
    'privacy-policy': '2026-12-12',
    terms: '2026-12-12',
    'cookie-policy': '2026-12-12',
  }
  const staticRoutes = routes.map((route, index) => ({
    url: `${siteUrl}/${route}`,
    lastModified: new Date(`${staticRouteLastModified[route]}T00:00:00.000Z`),
    changeFrequency: 'monthly' as const,
    priority: index === 0 ? 1 : 0.7,
  }))
  const locationRoutes = getIndexableLocationPageSlugs().map(slug => ({
    url: `${siteUrl}/${slug}`,
    lastModified: new Date(`${locationPages[slug].lastModified}T00:00:00.000Z`),
    changeFrequency: 'monthly' as const,
    priority: slug === 'web-design-south-africa' ? 0.9 : 0.7,
  }))

  const publishedInsights = getPublishedInsights()
  const insightsLastModified = publishedInsights.reduce(
    (latest, insight) => {
      const updated = new Date(insight.updated)
      return updated > latest ? updated : latest
    },
    new Date('2026-12-11T00:00:00.000Z'),
  )

  return [
    ...staticRoutes,
    ...locationRoutes,
    {
      url: `${siteUrl}/insights`,
      lastModified: insightsLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...publishedInsights.map(insight => ({
      url: `${siteUrl}/insights/${insight.slug}`,
      lastModified: new Date(insight.updated),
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