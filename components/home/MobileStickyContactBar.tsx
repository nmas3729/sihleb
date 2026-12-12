'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { trackEvent } from '@/lib/analytics'
import { whatsappUrl } from '@/lib/site-data'
import { WhatsAppIcon } from '@/components/home/Header'

export function MobileStickyContactBar() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const footer = document.querySelector('.site-footer')
    const primaryActions = [...document.querySelectorAll<HTMLElement>(
      '.landing-actions, .hero-actions, .audit-hero .button, .final-cta .button',
    )]
    let footerVisible = false
    let formFocused = false
    const visiblePrimaryActions = new Set<Element>()
    const updateVisibility = () => setHidden(
      footerVisible || visiblePrimaryActions.size > 0 || formFocused,
    )
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === footer) footerVisible = entry.isIntersecting
        if (entry.target instanceof HTMLElement && primaryActions.includes(entry.target)) {
          if (entry.isIntersecting) visiblePrimaryActions.add(entry.target)
          else visiblePrimaryActions.delete(entry.target)
        }
      }
      updateVisibility()
    })
    if (footer) observer.observe(footer)
    for (const action of primaryActions) observer.observe(action)

    const onFocusIn = (event: FocusEvent) => {
      formFocused = event.target instanceof Element && Boolean(event.target.closest('.project-form'))
      updateVisibility()
    }
    const onFocusOut = () => {
      window.requestAnimationFrame(() => {
        const activeElement = document.activeElement
        formFocused = activeElement instanceof Element && Boolean(activeElement.closest('.project-form'))
        updateVisibility()
      })
    }

    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('focusout', onFocusOut)
    return () => {
      observer?.disconnect()
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('focusout', onFocusOut)
    }
  }, [])

  return (
    <nav className={`mobile-sticky-bar${hidden ? ' is-hidden' : ''}`} aria-label="Quick contact">
      <Link href="#contact" className="button button-blue">Get your website</Link>
      <a
        className="mobile-sticky-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent('whatsapp_click')}
      >
        <WhatsAppIcon size={17} />
        WhatsApp
      </a>
    </nav>
  )
}
