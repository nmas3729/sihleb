import type { MetadataRoute } from 'next'

const privatePaths = [
  '/admin/',
  '/api/',
  '/dashboard/',
  '/private/',
  '/auth/',
  '/login/',
  '/account/',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: privatePaths,
      },
      {
        userAgent: ['GPTBot', 'ClaudeBot', 'Google-Extended'],
        disallow: '/',
      },
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'OAI-SearchBot',
          'PerplexityBot',
          'ChatGPT-User',
          'Claude-SearchBot',
          'Claude-User',
          'Perplexity-User',
        ],
        allow: '/',
        disallow: privatePaths,
      },
    ],
    sitemap: 'https://sihleb.co.za/sitemap.xml',
  }
}