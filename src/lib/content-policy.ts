type Environment = Record<string, string | undefined>

const CALENDLY = 'https://assets.calendly.com/assets/external'
const TURNSTILE = 'https://challenges.cloudflare.com'

/**
 * A document's CSP survives Next.js client-side navigation, so every page gets
 * the same policy. Calendly and Turnstile are the only outside scripts, and
 * Turnstile is allowed only when its site key is set. Its script redirects
 * within /turnstile/v0/, so the folder is allowed rather than the one file.
 */
export function contentSecurityPolicy(env: Environment = process.env): string {
  const turnstile = Boolean(env.NEXT_PUBLIC_TURNSTILE_SITE_KEY)
  return [
    `default-src 'self'`,
    `script-src 'self' ${CALENDLY}/widget.js${turnstile ? ` ${TURNSTILE}/turnstile/v0/` : ''} 'unsafe-inline'${env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}`,
    `style-src 'self' ${CALENDLY}/widget.css 'unsafe-inline'`,
    `img-src 'self' data:`,
    `font-src 'self'`,
    `connect-src 'self'`,
    `form-action 'self'`,
    `frame-src https://calendly.com${turnstile ? ` ${TURNSTILE}` : ''}`,
    `frame-ancestors 'none'`,
    `object-src 'none'`,
    `base-uri 'self'`,
  ].join('; ')
}
