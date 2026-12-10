import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { notFound } from 'next/navigation'
import { Header } from '@/components/home/Header'
import { Footer } from '@/components/home/Footer'

type CaseStudy = {
  title: string
  slug: string
  client: string
  problem: string
  solution: string
  result: string
  consent: boolean
}

const caseStudiesDirectory = path.join(process.cwd(), 'content/case-studies')

function getPublishedCaseStudies(): CaseStudy[] {
  return readdirSync(caseStudiesDirectory)
    .filter(file => file.endsWith('.json'))
    .map(file => JSON.parse(readFileSync(path.join(caseStudiesDirectory, file), 'utf8')) as CaseStudy)
    .filter(
      caseStudy =>
        caseStudy.consent &&
        typeof caseStudy.result === 'string' &&
        caseStudy.result.trim().length > 0,
    )
}

export function generateStaticParams() {
  return getPublishedCaseStudies().map(({ slug }) => ({ slug }))
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const caseStudy = getPublishedCaseStudies().find(item => item.slug === slug)

  if (!caseStudy) notFound()

  return (
    <main id="top" className="landing-page dark-section">
      <Header contactHref="/#contact" workHref="/work" />
      <article>
        <header className="landing-hero">
          <div className="section-kicker">[ CASE STUDY / {caseStudy.client} ]</div>
          <h1>{caseStudy.title}</h1>
        </header>
        <div className="landing-content">
          <section>
            <div className="section-kicker">[ THE CHALLENGE ]</div>
            <p>{caseStudy.problem}</p>
          </section>
          <section>
            <div className="section-kicker">[ THE SOLUTION ]</div>
            <p>{caseStudy.solution}</p>
          </section>
          <section>
            <div className="section-kicker">[ THE RESULT ]</div>
            <p>{caseStudy.result}</p>
          </section>
        </div>
      </article>
      <Footer />
    </main>
  )
}
