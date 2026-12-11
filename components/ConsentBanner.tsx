'use client'

import Script from 'next/script'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  getAnalyticsConsent,
  openCookieSettings,
  setAnalyticsConsent,
  type AnalyticsConsent,
} from '@/lib/analytics-consent'

type ConsentBannerProps = {
  nonce?: string
}

export function CookieSettingsButton() {
  return (
    <button type="button" className="cookie-settings-button" onClick={openCookieSettings}>
      Cookie settings
    </button>
  )
}

export function ConsentBanner({ nonce }: ConsentBannerProps) {
  const [choice, setChoice] = useState<AnalyticsConsent | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const openSettings = () => setVisible(true)
    let active = true
    queueMicrotask(() => {
      if (!active) return
      const storedChoice = getAnalyticsConsent()
      setChoice(storedChoice)
      setVisible(storedChoice === null)
    })
    window.addEventListener('sihleb-open-cookie-settings', openSettings)
    return () => {
      active = false
      window.removeEventListener('sihleb-open-cookie-settings', openSettings)
    }
  }, [])

  const updateChoice = (nextChoice: AnalyticsConsent) => {
    setAnalyticsConsent(nextChoice)
    setChoice(nextChoice)
    setVisible(false)
  }

  return (
    <>
      {choice === 'accepted' && (
        <Script
          src="/analytics-init.js"
          strategy="afterInteractive"
          nonce={nonce}
        />
      )}
      {visible && (
        <aside className="consent-banner" aria-label="Cookie consent" aria-live="polite">
          <p>We use cookies to understand how visitors use our site. Analytics only runs if you accept.</p>
          <div className="consent-actions">
            <button type="button" onClick={() => updateChoice('accepted')}>Accept</button>
            <button type="button" onClick={() => updateChoice('declined')}>Decline</button>
            <Link href="/cookie-policy">Cookie policy</Link>
          </div>
        </aside>
      )}
    </>
  )
}
