type Environment = Record<string, string | undefined>

/** Must match the action the widget is rendered with. */
export const TURNSTILE_ACTION = 'register-interest'
export const TURNSTILE_FIELD = 'cf-turnstile-response'
const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

// Cloudflare's published test secrets answer for example.com with no action.
// They are honoured everywhere except production.
const TEST_SECRET = /^[123]x0{31}AA$/

export type TurnstileResult = 'off' | 'passed' | 'missing' | 'failed' | 'unavailable'

/** Both halves are needed: one key alone would either lock everybody out or check nothing. */
export function turnstileConfigured(env: Environment): boolean {
  return Boolean(env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY)
}

/** Once configured, anything short of a verified pass is a refusal. */
export async function checkTurnstile(token: unknown, hostname: string, env: Environment, send: typeof fetch): Promise<TurnstileResult> {
  if (!turnstileConfigured(env)) return 'off'
  if (typeof token !== 'string' || !token) return 'missing'
  if (token.length > 2048) return 'failed'
  const secret = env.TURNSTILE_SECRET_KEY!
  try {
    const response = await send(VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(4_000),
      body: JSON.stringify({ secret, response: token }),
    })
    const result = await response.json() as { success?: unknown; hostname?: unknown; action?: unknown; 'error-codes'?: unknown }
    if (result.success !== true) {
      const codes = Array.isArray(result['error-codes']) ? result['error-codes'] : []
      return codes.some(code => ['internal-error', 'missing-input-secret', 'invalid-input-secret'].includes(String(code))) || !response.ok ? 'unavailable' : 'failed'
    }
    if (TEST_SECRET.test(secret) && env.VERCEL_ENV !== 'production') return 'passed'
    return result.hostname === hostname && result.action === TURNSTILE_ACTION ? 'passed' : 'failed'
  } catch {
    return 'unavailable'
  }
}
