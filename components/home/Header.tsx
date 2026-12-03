'use client'

import Image from 'next/image'
import Link from 'next/link'
import { trackEvent } from '@/lib/analytics'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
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

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <>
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
        <Link className="nav-cta" href={contactHref}>Get a quote <ArrowUpRight size={15} /></Link>
      </div>
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen(open => !open)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="home-mobile-navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
    {menuOpen && (
      <div id="home-mobile-navigation" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
        <Link href="/web-design-south-africa" onClick={() => setMenuOpen(false)}>Services</Link>
        <Link href={workHref} onClick={() => setMenuOpen(false)}>Work</Link>
        <Link href="/pricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
        <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
        <Link className="button button-blue" href={contactHref} onClick={() => setMenuOpen(false)}>
          Get a quote <ArrowUpRight size={15} />
        </Link>
      </div>
    )}
  </>
}

export function WhatsAppLink({ className, ariaLabel, children }: { className?: string; ariaLabel?: string; children: React.ReactNode }) {
  return <a className={className} href={whatsappUrl} target="_blank" rel="noreferrer" onClick={handleWhatsAppClick} aria-label={ariaLabel}>{children}</a>
}

export { logoUrl, whatsappUrl }
