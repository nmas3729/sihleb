'use client'

import { useEffect } from 'react'

export function SpotlightCards() {
  useEffect(() => {
    let frame = 0
    let target: HTMLElement | null = null
    let x = 0
    let y = 0

    const update = () => {
      if (target) {
        target.style.setProperty('--spotlight-x', `${x}px`)
        target.style.setProperty('--spotlight-y', `${y}px`)
      }
      frame = 0
    }

    const onPointerMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest<HTMLElement>('.glass-panel')
      if (!card) return
      const rect = card.getBoundingClientRect()
      target = card
      x = event.clientX - rect.left
      y = event.clientY - rect.top
      if (!frame) frame = requestAnimationFrame(update)
    }

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onPointerMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return null
}
