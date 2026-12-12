import { ProtectedEmailLink } from '@/components/ProtectedEmailLink'
import { WhatsAppLink } from '@/components/home/Header'

export function FormContactOptions() {
  return (
    <div className="form-contact-options">
      <p>Or contact us directly</p>
      <div>
        <ProtectedEmailLink variant="contact" />
        <WhatsAppLink
          className="button button-outline"
          ariaLabel="Chat with SihleB on WhatsApp"
        >
          CHAT ON WHATSAPP
        </WhatsAppLink>
      </div>
    </div>
  )
}
