'use client'

import Script from 'next/script'
import { useCallback, useEffect, useRef, useState } from 'react'

type TurnstileWindow = Window & {
  turnstile?: {
    render(container: HTMLElement, options: {
      sitekey: string
      callback: (token: string) => void
      'expired-callback': () => void
      'error-callback': () => void
    }): string
    remove(widgetId: string): void
    reset(widgetId: string): void
  }
}

type TurnstileWidgetProps = {
  nonce?: string
  resetKey: number
  onTokenChange(token: string): void
}

export function TurnstileWidget({ nonce, resetKey, onTokenChange }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<string | null>(null)
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim()
  const [error, setError] = useState(!siteKey)

  const renderWidget = useCallback(() => {
    const turnstile = (window as TurnstileWindow).turnstile
    if (!containerRef.current || !turnstile || !siteKey) return

    if (widgetIdRef.current) turnstile.remove(widgetIdRef.current)
    widgetIdRef.current = turnstile.render(containerRef.current, {
      sitekey: siteKey,
      callback: token => {
        setError(false)
        onTokenChange(token)
      },
      'expired-callback': () => onTokenChange(''),
      'error-callback': () => {
        onTokenChange('')
        setError(true)
      },
    })
  }, [onTokenChange, siteKey])

  useEffect(() => {
    onTokenChange('')
    if ((window as TurnstileWindow).turnstile) renderWidget()
    return () => {
      const turnstile = (window as TurnstileWindow).turnstile
      if (turnstile && widgetIdRef.current) {
        turnstile.remove(widgetIdRef.current)
        widgetIdRef.current = null
      }
    }
  }, [onTokenChange, renderWidget, resetKey, siteKey])

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        nonce={nonce}
        onLoad={renderWidget}
        onError={() => {
          onTokenChange('')
          setError(true)
        }}
      />
      <div className="turnstile-widget" role="group" aria-label="Security check">
        <div ref={containerRef} />
        {error && (
          <p className="turnstile-error" role="alert">
            The security check could not load. Refresh the page and try again.
          </p>
        )}
      </div>
    </>
  )
}
