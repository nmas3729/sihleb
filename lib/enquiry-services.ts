import { Resend } from 'resend'
import {
  enquiryProtection,
  getTrustedClientIp,
  type EnquiryProtection,
} from './rate-limit.ts'
import { leadStore, type LeadStore } from './lead-store.ts'
import { verifyTurnstileToken, type TurnstileVerifier } from './turnstile.ts'

export type EmailPayload = Parameters<Resend['emails']['send']>[0]
export type EmailSendResult = Awaited<ReturnType<Resend['emails']['send']>>

export type EnquiryDependencies = {
  getClientIp(request: Request): string | null
  protection: EnquiryProtection
  leadStore: LeadStore
  verifyTurnstile: TurnstileVerifier
  sendEmail(apiKey: string, payload: EmailPayload, idempotencyKey: string): Promise<EmailSendResult>
}

export const defaultEnquiryDependencies: EnquiryDependencies = {
  getClientIp: getTrustedClientIp,
  protection: enquiryProtection,
  leadStore,
  verifyTurnstile: verifyTurnstileToken,
  async sendEmail(apiKey, payload, idempotencyKey) {
    return new Resend(apiKey).emails.send(payload, { idempotencyKey })
  },
}

export function isValidResendSender(value: string) {
  if (!value || /[\x00-\x1f\x7f]/.test(value)) return false

  const trimmed = value.trim()
  const hasAngleBracket = trimmed.includes('<') || trimmed.includes('>')
  const email = hasAngleBracket
    ? trimmed.match(/^[^<>]*<([^<>]+)>$/)?.[1].trim()
    : trimmed
  if (!email) return false

  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)
}
