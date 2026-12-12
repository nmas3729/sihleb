import { existsSync } from 'node:fs'
import { join } from 'node:path'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { clientProjects, type ClientProject } from '@/lib/client-projects'
import { getPublishedCaseStudyBySlug } from '@/lib/case-studies'

function publicImageExists(path: string | undefined): path is string {
  if (!path?.startsWith('/images/work/')) return false
  return existsSync(join(process.cwd(), 'public', path.slice(1)))
}

export function ClientProjectList({ projects = clientProjects }: { projects?: readonly ClientProject[] }) {
  return (
    <div className="client-project-list">
      {projects.map((project, index) => {
        const imageExists = publicImageExists(project.image)
        const mobileImageExists = publicImageExists(project.mobileImage)

        return (
          <article className={`client-project-card${index < 3 ? ' client-project-card-featured' : ''}`} key={project.name}>
            {imageExists && project.image ? (
              <div className="client-project-image">
                <picture>
                  {mobileImageExists && (
                    <source media="(max-width: 700px)" srcSet={project.mobileImage} type="image/webp" />
                  )}
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? `${project.name} website screenshot`}
                    fill
                    sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1500px) 50vw, 700px"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </picture>
              </div>
            ) : (
              <div className="client-project-image client-project-image-fallback" aria-hidden="true">
                <span>{project.name}</span>
                <small>PROJECT PREVIEW</small>
              </div>
            )}
            <div className="client-project-content">
              {project.hostedBySihleB && (
                <span className="client-project-hosting-badge">Hosted by SihleB</span>
              )}
              <span className="client-project-industry">{project.industry}</span>
              <h3>{project.name}</h3>
              {project.detail && <p className="client-project-detail">{project.detail}</p>}
              {project.services && project.services.length > 0 && (
                <ul className="client-project-services" aria-label={`${project.name} services`}>
                  {project.services.map(service => <li key={service}>{service}</li>)}
                </ul>
              )}
              {project.outcome && <p className="client-project-outcome">{project.outcome}</p>}
              {project.url && (
                <a
                  className="client-project-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View live site <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {project.caseStudySlug && getPublishedCaseStudyBySlug(project.caseStudySlug) && (
                <a className="client-project-case-study-link" href={`/work/${project.caseStudySlug}`}>
                  View case study <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}
