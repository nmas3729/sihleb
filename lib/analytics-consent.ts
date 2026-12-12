export const ANALYTICS_CONSENT_KEY = 'sihleb-consent'
export type AnalyticsConsent = 'accepted' | 'declined'

type AnalyticsConsentWindow = Window & {
  __sihlebAnalyticsConsent?: AnalyticsConsent
}

let memoryChoice: AnalyticsConsent | null = null

export function getAnalyticsConsent(): AnalyticsConsent | null {
  if (typeof window === 'undefined') return null

  const analyticsWindow = window as AnalyticsConsentWindow
  try {
    const stored = window.localStorage.getItem(ANALYTICS_CONSENT_KEY)
    if (stored === 'accepted' || stored === 'declined') {
      memoryChoice = stored
      analyticsWindow.__sihlebAnalyticsConsent = stored
      return stored
    }
  } catch {
    // Local storage can be unavailable; the in-memory choice remains usable for this page.
  }

  if (memoryChoice) analyticsWindow.__sihlebAnalyticsConsent = memoryChoice
  return memoryChoice
}

export function setAnalyticsConsent(choice: AnalyticsConsent) {
  memoryChoice = choice
  if (typeof window === 'undefined') return

  const analyticsWindow = window as AnalyticsConsentWindow
  analyticsWindow.__sihlebAnalyticsConsent = choice
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, choice)
  } catch {
    // The in-memory choice still gates analytics for the current page.
  }
  window.dispatchEvent(new Event('sihleb-consent-change'))
}

export function hasAnalyticsConsent() {
  return getAnalyticsConsent() === 'accepted'
}

export function openCookieSettings() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('sihleb-open-cookie-settings'))
  }
}
