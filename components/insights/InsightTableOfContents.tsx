import type { InsightHeading } from './heading-ids'

type HeadingGroup = {
  heading: InsightHeading
  children: InsightHeading[]
}

function groupHeadings(headings: InsightHeading[]): HeadingGroup[] {
  const groups: HeadingGroup[] = []
  let currentGroup: HeadingGroup | undefined

  for (const heading of headings) {
    if (heading.level === 2) {
      currentGroup = { heading, children: [] }
      groups.push(currentGroup)
    } else if (currentGroup) {
      currentGroup.children.push(heading)
    } else {
      groups.push({ heading, children: [] })
    }
  }

  return groups
}

export function InsightTableOfContents({ headings }: { headings: InsightHeading[] }) {
  if (headings.length === 0) return null

  return (
    <aside className="insight-toc" aria-label="Article navigation">
      <details open>
        <summary>On this page</summary>
        <nav aria-label="Table of contents">
          <ol>
            {groupHeadings(headings).map(({ heading, children }) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`}>{heading.text}</a>
                {children.length > 0 && (
                  <ol>
                    {children.map(child => (
                      <li key={child.id}>
                        <a href={`#${child.id}`}>{child.text}</a>
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </details>
    </aside>
  )
}
