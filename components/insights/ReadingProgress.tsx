'use client'

import { useEffect, useRef } from 'react'

export function ReadingProgress() {
  const progressRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let animationFrame = 0

    const updateProgress = () => {
      cancelAnimationFrame(animationFrame)
      animationFrame = requestAnimationFrame(() => {
        const article = document.getElementById('insight-article')
        const progressBar = progressRef.current
        if (!article || !progressBar) return

        const articleBounds = article.getBoundingClientRect()
        const articleTop = window.scrollY + articleBounds.top
        const scrollableDistance = articleBounds.height - window.innerHeight
        const progress = scrollableDistance > 0
          ? (window.scrollY - articleTop) / scrollableDistance
          : 0

        progressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`
      })
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    updateProgress()

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <div className="insight-reading-progress" aria-hidden="true">
      <span ref={progressRef} />
    </div>
  )
}
