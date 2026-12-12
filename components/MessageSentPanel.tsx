'use client'

import { useEffect, useRef } from 'react'
import { WhatsAppLink } from '@/components/home/Header'

type MessageSentPanelProps = {
  onSendAnother(): void
}

export function MessageSentPanel({ onSendAnother }: MessageSentPanelProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <div className="message-sent-panel" role="status" aria-live="polite">
      <svg className="message-sent-icon" viewBox="0 0 64 64" aria-hidden="true">
        <circle className="message-sent-circle" cx="32" cy="32" r="28" />
        <path className="message-sent-check" d="M19 33l8 8 18-20" />
      </svg>
      <h3 ref={headingRef} tabIndex={-1}>Message sent</h3>
      <p>Thank you. We&apos;ve received your message and will be in touch.</p>
      <div className="message-sent-actions">
        <WhatsAppLink className="button button-outline" ariaLabel="Chat on WhatsApp">
          CHAT ON WHATSAPP
        </WhatsAppLink>
        <button className="button button-blue" type="button" onClick={onSendAnother}>
          SEND ANOTHER MESSAGE
        </button>
      </div>
    </div>
  )
}
