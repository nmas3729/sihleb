import { ArrowUpRight } from 'lucide-react'
import { clientProjects } from '@/lib/client-projects'

export function ClientProjectList() {
  return (
    <div className="client-project-list">
      {clientProjects.map((project, index) => {
        const content = (
          <>
            <span className="service-num">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{project.name}</h3>
              <p>{project.industry}</p>
              {project.detail && <small>{project.detail}</small>}
            </div>
            {project.url && <ArrowUpRight className="row-arrow" size={22} aria-hidden="true" />}
          </>
        )

        return project.url ? (
          <a
            className="client-project"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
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
