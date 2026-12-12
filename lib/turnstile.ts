export type TurnstileVerification =
  | { status: 'verified' }
  | { status: 'invalid' }
  | { status: 'unavailable' }

export type TurnstileVerifier = (
  token: string,
  clientIp: string,
) => Promise<TurnstileVerification>

type TurnstileResponse = {
  success?: boolean
}

export function createTurnstileVerifier(fetchImpl: typeof fetch = fetch): TurnstileVerifier {
  return async (token, clientIp) => {
    const secret = process.env.TURNSTILE_SECRET_KEY?.trim()
    if (!token || !secret) return { status: 'unavailable' }

    try {
      const body = new URLSearchParams({
        secret,
        response: token,
        remoteip: clientIp,
      })
      const response = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
        signal: AbortSignal.timeout(5_000),
      })

      if (!response.ok) return { status: 'unavailable' }
      const result = await response.json() as TurnstileResponse
      return result.success === true
        ? { status: 'verified' }
        : { status: 'invalid' }
    } catch {
      return { status: 'unavailable' }
    }
  }
}

export const verifyTurnstileToken = createTurnstileVerifier()
