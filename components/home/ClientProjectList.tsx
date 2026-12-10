import { ArrowUpRight } from 'lucide-react'
import { clientProjects } from '@/lib/client-projects'

type ClientProjectListProps = {
  variant?: 'cards' | 'rows'
}

export function ClientProjectList({ variant = 'cards' }: ClientProjectListProps) {
  const rows = variant === 'rows'

  return (
    <div className={`client-project-list${rows ? ' client-project-list-rows' : ''}`}>
      {clientProjects.map((project, index) => {
        const cardContent = (
          <>
            <div className="client-project-index">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <span>{project.industry}</span>
            </div>
            <div className="client-project-body">
              <h3>{project.name}</h3>
              {project.detail && <p>{project.detail}</p>}
            </div>
            {project.url && (
              <span className="client-project-link">
                VIEW LIVE WEBSITE <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            )}
          </>
        )

        const rowContent = (
          <>
            <span className="client-project-number">{String(index + 1).padStart(2, '0')}</span>
            <div className="client-project-body">
              <h3>{project.name}</h3>
              <span className="client-project-category">{project.industry}</span>
              {project.detail && <p>{project.detail}</p>}
            </div>
            {project.url && (
              <span className="client-project-link">
                <ArrowUpRight size={19} aria-hidden="true" />
              </span>
            )}
          </>
        )

        const content = rows ? rowContent : cardContent

        return project.url ? (
          <a
            className="client-project"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} website in a new tab`}
            key={project.name}
          >
            {content}
          </a>
        ) : (
          <div className="client-project client-project-static" key={project.name}>
            {content}
          </div>
        )
      })}
    </div>
  )
}
