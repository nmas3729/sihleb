import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Schema } from '@/components/Schema'
import { CaseStudyContent } from '@/components/CaseStudyContent'
import { Header } from '@/components/home/Header'
import { Footer } from '@/components/home/Footer'
import { getPublishedCaseStudies, getPublishedCaseStudyBySlug } from '@/lib/case-studies'
import { breadcrumbSchema, organizationSchema, siteName, siteUrl } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return getPublishedCaseStudies().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const caseStudy = getPublishedCaseStudyBySlug(slug)
  if (!caseStudy) notFound()

  const descriptionText = caseStudy.summary.replace(/\s+/g, ' ').trim()
  const description = descriptionText.length > 160
    ? `${descriptionText.slice(0, 157).trimEnd()}...`
    : descriptionText
  const title = `${caseStudy.title} | SihleB Case Study`
  const canonical = `/work/${slug}`
  const imageUrl = `${siteUrl}/opengraph-image`

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${siteUrl}${canonical}`,
      siteName,
      locale: 'en_ZA',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: siteName }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const caseStudy = getPublishedCaseStudyBySlug(slug)

  if (!caseStudy) notFound()

  return (
    <>
      <Header contactHref="/#contact" workHref="/work" />
      <main id="top" tabIndex={-1} className="landing-page dark-section case-study-page">
        <Schema data={[
          organizationSchema,
          breadcrumbSchema([
            { name: 'SihleB', path: '/' },
            { name: 'Work', path: '/work' },
            { name: caseStudy.title, path: `/work/${slug}` },
          ]),
        ]} />
        <CaseStudyContent caseStudy={caseStudy} />
      </main>
      <Footer />
    </>
  )
}
