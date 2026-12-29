import { APPROVED_BOOKING_URL, bookingUrl } from '../booking.ts'
import { escapeHtml } from './escape-html.ts'
import { TURNSTILE_ACTION, turnstileConfigured } from './turnstile.ts'
import { fieldsFor, MARKETING_CONSENT, SEPARATOR, type EnquiryFields, type EnquirySource } from './validate.ts'

type NativeResponse = {
  status: number
  message: string
  source: EnquirySource
  fields?: EnquiryFields
  errors?: Record<string, string>
  reference?: string
  welcome?: boolean
  env?: Record<string, string | undefined>
}

/** Complete POST fallback: never put enquiry details into a redirect URL. */
export function nativeResponse({ status, message, source, fields = {}, errors = {}, reference, welcome = false, env = {} }: NativeResponse): Response {
  const success = status >= 200 && status < 300
  const invite = source === 'invite-only'
  const firstError = Object.keys(errors)[0]
  const controls = fieldsFor('application', source).map(spec => {
    const id = `application-${spec.name}`
    const value = fields[spec.name] ?? ''
    const error = errors[spec.name] ? `<p class="error" id="${id}-error">${escapeHtml(errors[spec.name])}</p>` : ''
    if (spec.tick) return `<div class="field"><label class="tick"><input type="checkbox" name="${spec.name}" value="yes"${value === 'yes' ? ' checked' : ''}><span>${escapeHtml(MARKETING_CONSENT)}</span></label></div>`
    if (spec.anyOf) {
      const ticked = value.split(SEPARATOR)
      return `<fieldset class="field"><legend>${escapeHtml(spec.label)} Tick as many as you like. (optional)</legend>${spec.anyOf.map(option => `<label class="tick"><input type="checkbox" name="${spec.name}" value="${escapeHtml(option)}"${ticked.includes(option) ? ' checked' : ''}><span>${escapeHtml(option)}</span></label>`).join('')}${error}</fieldset>`
    }
    const attrs = `id="${id}" name="${spec.name}" ${spec.required ? 'required' : ''} ${spec.name === firstError ? 'autofocus' : ''} ${error ? `aria-invalid="true" aria-describedby="${id}-error"` : ''}`
    const control = spec.oneOf
      ? `<select ${attrs}><option value="">Prefer not to say</option>${spec.oneOf.map(option => `<option${value === option ? ' selected' : ''}>${escapeHtml(option)}</option>`).join('')}</select>`
      : spec.name === 'message'
        ? `<textarea ${attrs} maxlength="${spec.max}">${escapeHtml(value)}</textarea>`
        : `<input ${attrs} type="${spec.email ? 'email' : 'text'}" maxlength="${spec.max}" value="${escapeHtml(value)}" autocomplete="${spec.email ? 'email' : spec.name === 'firm' ? 'organization' : spec.name === 'name' ? 'name' : 'off'}">`
    return `<div class="field"><label for="${id}">${escapeHtml(spec.label)}${spec.required ? ' (required)' : ' (optional)'}</label>${control}${error}</div>`
  }).join('')
  // Shown when somebody submits before the page has finished loading. Without
  // JavaScript the check cannot run, so the page says to email instead.
  const siteKey = !invite && turnstileConfigured(env) ? env.NEXT_PUBLIC_TURNSTILE_SITE_KEY! : ''
  const challenge = siteKey ? `<div class="cf-turnstile" data-sitekey="${escapeHtml(siteKey)}" data-action="${TURNSTILE_ACTION}" data-size="flexible"></div><noscript><p class="notice">The security check needs JavaScript. Please turn it on and try again, or email your details to <a href="mailto:hello@amaea.co.uk">hello@amaea.co.uk</a>.</p></noscript><script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>` : ''
  // An invited visitor can always book, even if we could not take their details.
  const booking = invite && (success || status >= 429) ? `<p><a href="${escapeHtml(bookingUrl(env.NEXT_PUBLIC_BOOKING_URL || APPROVED_BOOKING_URL))}" rel="noreferrer">Choose a time with Hasna on Calendly</a></p>` : ''
  const title = success ? (invite ? 'Pick a time that suits you.' : 'Thank you for registering your interest.') : 'Let’s check your details.'
  const confirmation = `${invite ? '<p>We’ve got your details. The last step is to choose a time for your chat.</p>' : `<p>We’ve got your details, and we’ll look at them properly.</p><p>We’ll be in touch by email about how we can best help your firm.</p>${welcome ? '<p>In the meantime, keep an eye on your inbox for a short welcome email from Hasna.</p>' : ''}`}${booking}${reference ? `<p>Your reference: <strong>${escapeHtml(reference)}</strong></p>` : ''}<p><a href="/">Back to Amaea</a></p>`
  const form = `<p class="notice" role="status">${escapeHtml(message)}</p>${booking}<form method="post" action="/api/enquiries"><input type="hidden" name="kind" value="application"><input type="hidden" name="source" value="${source}">${controls}${challenge}<div class="trap" aria-hidden="true"><input name="company" tabindex="-1" autocomplete="off"></div><button type="submit">${invite ? 'Skip Queue &amp; View Calendar' : 'Register my interest'}</button></form>`
  const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title.replace(/\.$/, '')} · Amaea</title><link rel="icon" href="/icon.png"><style>
  :root{color-scheme:light dark;--bg:#EDEAED;--surface:#fff;--ink:#241c22;--plum:#371936;--border:#776b79;--error:#8f2d2d}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 system-ui,sans-serif}main{max-width:680px;margin:auto;padding:48px 24px}a{color:var(--plum);text-underline-offset:4px}h1{font-size:2.2rem;line-height:1.15}.field{display:grid;gap:6px;margin:22px 0;border:0;padding:0;min-width:0}input,textarea,select,button{font:inherit;padding:12px;border:1px solid var(--border);border-radius:8px;max-width:100%;width:100%;background:var(--surface);color:var(--ink)}textarea{min-height:130px}.tick{display:flex;gap:12px;align-items:flex-start;padding:6px 0}.tick input{width:20px;height:20px;flex:none;margin:4px 0 0;accent-color:var(--plum)}button{width:auto;margin-top:22px;background:var(--plum);color:var(--bg);cursor:pointer}.error{color:var(--error);margin:0}*:focus-visible{outline:3px solid var(--plum);outline-offset:4px}.notice{padding:16px;border:1px solid var(--border);border-radius:8px}.trap{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
  @media(prefers-color-scheme:dark){:root{--bg:#26122a;--surface:#371936;--ink:#fbf4f9;--plum:#e9d6e7;--border:#a18da3;--error:#ffb4b4}}
  </style></head><body><main><a href="/">Amaea · Your peace of mind.</a><h1>${title}</h1>${success ? confirmation : form}<p>Need a hand? <a href="mailto:hello@amaea.co.uk">hello@amaea.co.uk</a></p><p><a href="/privacy">Privacy notice</a></p></main></body></html>`
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', ...(status === 429 ? { 'Retry-After': '600' } : {}) } })
}
