'use client'

import Image from 'next/image'
import Link from 'next/link'
import { trackEvent } from '@/lib/analytics'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { whatsappUrl } from '@/lib/site-data'

const logoUrl = '/SihleB-Logo.jpeg'

function handleWhatsAppClick() {
  trackEvent('whatsapp_click')
}

type HeaderProps = {
  contactHref?: string
  workHref?: string
}

export function Header({ contactHref = '#contact', workHref = '#work' }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const restoreMenuFocus = useRef(true)

  const closeMenu = useCallback((shouldRestoreFocus = true) => {
    restoreMenuFocus.current = shouldRestoreFocus
    setMenuOpen(false)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    const menuToggle = menuToggleRef.current
    document.body.style.overflow = 'hidden'

    const menu = mobileMenuRef.current
    const focusableElements = menu
      ? Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(element => element.getClientRects().length > 0)
      : []
    focusableElements[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu()
        return
      }

      if (event.key !== 'Tab') return
      const first = focusableElements[0]
      const last = focusableElements[focusableElements.length - 1]
      if (!first || !last) {
        event.preventDefault()
        return
      }

      const focusIsOutsideMenu = !menu?.contains(document.activeElement)
      if (event.shiftKey && (document.activeElement === first || focusIsOutsideMenu)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || focusIsOutsideMenu)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      if (restoreMenuFocus.current) menuToggle?.focus()
      restoreMenuFocus.current = true
    }
  }, [closeMenu, menuOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <>
    <Link
      href="#top"
      className="skip-link"
      onClick={event => {
        const target = document.getElementById('top')
        if (!target) return

        event.preventDefault()
        window.history.replaceState(null, '', '#top')
        target.focus({ preventScroll: true })
        target.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        })
      }}
    >
      Skip to main content
    </Link>
    <nav className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`} aria-label="Primary navigation">
      <Link href="/" className="brand-lockup" aria-label="SihleB home">
        <Image src={logoUrl} width={52} height={52} alt="SihleB Digital Studio logo" />
      </Link>
      <div className="nav-links">
        <Link href="/web-design-south-africa">Services</Link>
        <Link href={workHref}>Work</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/about">About</Link>
      </div>
      <div className="nav-end">
        <Link className="nav-cta" href={contactHref}>Get your website <ArrowUpRight size={15} /></Link>
      </div>
      <button
        ref={menuToggleRef}
        type="button"
        className="menu-toggle"
        onClick={() => menuOpen ? closeMenu() : setMenuOpen(true)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="home-mobile-navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
    {menuOpen && (
      <div ref={mobileMenuRef} id="home-mobile-navigation" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
        <Link href="/web-design-south-africa" onClick={() => closeMenu(false)}>Services</Link>
        <Link href={workHref} onClick={() => closeMenu(false)}>Work</Link>
        <Link href="/pricing" onClick={() => closeMenu(false)}>Pricing</Link>
        <Link href="/about" onClick={() => closeMenu(false)}>About</Link>
        <Link className="button button-blue" href={contactHref} onClick={() => closeMenu(false)}>
          Get your website <ArrowUpRight size={15} />
        </Link>
      </div>
    )}
  </>
}

export function WhatsAppLink({ className, ariaLabel, children }: { className?: string; ariaLabel?: string; children: React.ReactNode }) {
  return <a className={className} href={whatsappUrl} target="_blank" rel="noreferrer" onClick={handleWhatsAppClick} aria-label={ariaLabel}>{children}</a>
}

export { logoUrl, whatsappUrl }
