import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { WhatsAppLink } from '@/components/home/Header'
import type { CaseStudy } from '@/lib/case-studies'

const screenshotSlugs: Record<string, string> = {
  'eclipse-power-energy': 'eclipse-power-energy',
  'lollys-nail-bar': 'lolly-beauty-bar',
}

export function CaseStudyContent({ caseStudy }: { caseStudy: CaseStudy }) {
  const screenshotSlug = screenshotSlugs[caseStudy.slug] ?? caseStudy.slug

  return (
    <article className="case-study-content">
      <header className="case-study-hero">
        <div className="section-kicker">[ CASE STUDY / {caseStudy.industry} ]</div>
        <h1>{caseStudy.title}</h1>
        <p>{caseStudy.summary}</p>
        <a className="button button-blue" href={caseStudy.liveUrl} target="_blank" rel="noopener noreferrer">
          View live site <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </header>

      <section className="case-study-screenshots" aria-label={`${caseStudy.title} screenshots`}>
        <div>
          <Image
            src={`/images/work/${screenshotSlug}-desktop.webp`}
            alt={`Homepage of ${caseStudy.title} on desktop`}
            width={1440}
            height={900}
            sizes="(max-width: 700px) calc(100vw - 40px), 900px"
          />
        </div>
        <div>
          <Image
            src={`/images/work/${screenshotSlug}-mobile.webp`}
            alt={`Homepage of ${caseStudy.title} on mobile`}
            width={390}
            height={844}
            sizes="(max-width: 700px) calc(100vw - 40px), 390px"
          />
        </div>
      </section>

      <section className="case-study-section">
        <div className="section-kicker">[ OVERVIEW ]</div>
        <h2>About the project</h2>
        <p>{caseStudy.overview}</p>
      </section>

      <section className="case-study-section">
        <div className="section-kicker">[ WHAT WE DELIVERED ]</div>
        <h2>What we delivered</h2>
        <ul className="case-study-delivered">
          {caseStudy.delivered.map(item => <li key={item}>{item}</li>)}
        </ul>
      </section>

      {caseStudy.problem && (
        <section className="case-study-section">
          <div className="section-kicker">[ THE CHALLENGE ]</div>
          <h2>The challenge</h2>
          <p>{caseStudy.problem}</p>
        </section>
      )}

      {caseStudy.solution && (
        <section className="case-study-section">
          <div className="section-kicker">[ THE SOLUTION ]</div>
          <h2>The solution</h2>
          <p>{caseStudy.solution}</p>
        </section>
      )}

      {caseStudy.results && caseStudy.results.length > 0 && (
        <section className="case-study-section">
          <div className="section-kicker">[ RESULTS ]</div>
          <h2>Results</h2>
          <div className="case-study-results">
            {caseStudy.results.map(result => (
              <article key={`${result.label}-${result.period}`}>
                <strong>{result.value}</strong>
                <h3>{result.label}</h3>
                <p>{result.period}</p>
                <small>Source: {result.source}</small>
              </article>
            ))}
          </div>
        </section>
      )}

      {caseStudy.testimonial?.approved && (
        <section className="case-study-section case-study-testimonial">
          <div className="section-kicker">[ TESTIMONIAL ]</div>
          <blockquote>{caseStudy.testimonial.quote}</blockquote>
          <p>{caseStudy.testimonial.name} — {caseStudy.testimonial.role}</p>
        </section>
      )}

      {caseStudy.hostedBySihleB && (
        <p className="case-study-hosting">Hosted and supported by SihleB Digital Studio</p>
      )}

      <section className="case-study-cta" aria-label="Discuss a similar project">
        <h2>Ready to discuss a project?</h2>
        <div>
          <Link className="button button-blue" href="/#contact">Talk to SihleB <ArrowUpRight size={16} /></Link>
          <WhatsAppLink className="button whatsapp-button" ariaLabel="Chat with SihleB on WhatsApp">WHATSAPP</WhatsAppLink>
        </div>
      </section>
    </article>
  )
}
