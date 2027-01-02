import { createHash } from 'node:crypto'
import { deliverySettings } from './delivery.ts'
import { sharedRateLimited } from './rate-limit.ts'
import { BodyTooLarge, readLimitedBody } from './read-body.ts'
import { nativeResponse } from './native-response.ts'
import { isSameSiteSubmission, rateLimitIdentity } from './request-security.ts'
import { recordInTracker } from './tracker.ts'
import { checkTurnstile, TURNSTILE_FIELD } from './turnstile.ts'
import { fieldsFor, isEnquiryKind, isEnquirySource, looksAutomated, MARKETING_CONSENT, textValue, validateEnquiry, type EnquiryFields, type EnquirySource } from './validate.ts'
import { sendWelcomeEmail } from './welcome-email.ts'

const SOURCE_LABELS: Record<EnquirySource, string> = { waitlist: 'Waitlist', 'invite-only': 'Invite-only' }

const WINDOW = 10 * 60_000
const recent = new Map<string, number[]>()
function localRateLimited(key: string, now: number): boolean {
  for (const [entry, hits] of recent) if (hits.every(time => now - time >= WINDOW)) recent.delete(entry)
  if (!recent.has(key) && recent.size >= 5_000) return true
  const hits = (recent.get(key) ?? []).filter(time => now - time < WINDOW)
  if (hits.length >= 5) return true
  recent.set(key, [...hits, now])
  return false
}
type Dependencies = {
  env?: Record<string, string | undefined>
  send?: typeof fetch
  now?: () => number
  limited?: (key: string) => Promise<boolean>
  log?: (event: Record<string, string | number>) => void
  /** Run work after the visitor has their answer. Without it, the work is awaited. */
  defer?: (task: () => Promise<void>) => void
}

/** Every question on the form the visitor saw, answered or not. */
function describe(source: EnquirySource, fields: EnquiryFields, submittedAt: string): string[] {
  const lines = fieldsFor('application', source).filter(field => !field.tick).map(field => `${field.label.replace(/\?$/, '')}: ${fields[field.name] || 'Not given'}`)
  if (source === 'invite-only') return [...lines, 'Marketing emails: Not asked on this form']
  return [...lines, fields.marketing ? `Marketing emails: Yes, agreed at ${submittedAt}` : 'Marketing emails: No', `Wording shown: “${MARKETING_CONSENT}”`]
}
const withOther = (choice = '', other = '') => other ? `Other: ${other}` : choice
const heardFrom = ({ heard, heardOther, heardFirm }: EnquiryFields) => heardFirm ? `${heard}: ${heardFirm}` : withOther(heard, heardOther)

export async function handleEnquiry(request: Request, dependencies: Dependencies = {}): Promise<Response> {
  const env = dependencies.env ?? process.env
  const send = dependencies.send ?? fetch
  const now = dependencies.now ?? Date.now
  const log = dependencies.log ?? (event => console.info(JSON.stringify(event)))
  const type = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
  const native = type === 'application/x-www-form-urlencoded'
  let values: EnquiryFields = {}
  let source: EnquirySource = 'waitlist'
  const reply = (status: number, error: string, fields: Record<string, string> = {}, reference?: string, welcome = false) => {
    if (native) return nativeResponse({ status, message: error, source, fields: values, errors: fields, reference, welcome, env })
    return Response.json(status < 300 ? { ok: true, reference, welcome } : { error, ...(Object.keys(fields).length ? { fields } : {}) }, {
      status, headers: { 'Cache-Control': 'no-store', ...(status === 429 ? { 'Retry-After': '600' } : {}) },
    })
  }
  if (!native && type !== 'application/json') return reply(415, 'This form could not be read. Please return to the registration page.')
  if (!isSameSiteSubmission(request, native)) return reply(403, 'Please send the form from this website.')
  let body: Record<string, unknown>
  try {
    const text = await readLimitedBody(request)
    const parsed: unknown = native ? readNativeForm(text) : JSON.parse(text)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return reply(400, 'We could not read that submission.')
    body = parsed as Record<string, unknown>
  } catch (error) {
    return error instanceof BodyTooLarge
      ? reply(413, 'That message is too long. Please keep your answer under 4,000 characters.')
      : reply(400, 'We could not read that submission. Please try again.')
  }
  const kind = body.kind
  if (!isEnquiryKind(kind) || (kind !== 'application' && env.NEXT_PUBLIC_SITE_MODE !== 'full')) return reply(400, 'That form is not available.')
  if (kind === 'application') {
    if (!isEnquirySource(body.source)) return reply(400, 'This form has been updated. Please reload the page and try again.')
    source = body.source
  }
  values = Object.fromEntries(fieldsFor(kind, source).map(field => [field.name, textValue(field, body)] as const).filter(([, value]) => value))
  if (looksAutomated(body)) return reply(200, 'Thank you for registering your interest.')
  const result = validateEnquiry(kind, body, source)
  if (!result.ok) return reply(400, 'Please check the highlighted fields. Your details have been kept below.', result.errors)
  const ip = rateLimitIdentity(request, env)
  const key = `website-enquiries:${createHash('sha256').update(ip).digest('hex')}`
  const isLimited = dependencies.limited ? await dependencies.limited(key) : (await sharedRateLimited(key, 5, WINDOW, env, send)) ?? localRateLimited(key, now())
  if (isLimited) return reply(429, 'You have sent several messages recently. Please try again in ten minutes, or email hello@amaea.co.uk.')
  const { apiKey, from, inbox } = deliverySettings(kind, env)
  if (!apiKey || !from || !inbox) {
    log({ event: 'enquiry.unavailable', reason: 'configuration' })
    return reply(503, 'The form is temporarily unavailable. Your details have been kept. Please try again later or email hello@amaea.co.uk.')
  }
  // The invite page has no widget: it is shared by hand, never sends a welcome
  // email, and keeps the honeypot and rate limits.
  const turnstile = kind === 'application' && source === 'waitlist'
    ? await checkTurnstile(body[TURNSTILE_FIELD], new URL(request.url).hostname, env, send)
    : 'off'
  if (turnstile !== 'off' && turnstile !== 'passed') {
    log({ event: 'enquiry.turnstile_refused', reason: turnstile })
    if (turnstile === 'missing' && native) return reply(403, 'We need one quick security check before we can send this. Your details are kept below. If the check does not appear, please email hello@amaea.co.uk instead.')
    return reply(403, 'We could not complete the security check. Your details have been kept. Please try again, or email hello@amaea.co.uk and we will help.')
  }
  // Identical retries use the same key throughout Resend’s 24-hour retention window, including midnight.
  const identity = kind === 'application' ? [kind, source, result.fields] : [kind, result.fields]
  const fingerprint = createHash('sha256').update(JSON.stringify(identity)).digest('hex')
  const reference = `AM-${fingerprint.slice(0, 12).toUpperCase()}`
  const submittedAt = new Date(now()).toISOString()
  const label = { application: `${SOURCE_LABELS[source]} interest`, contact: 'Contact form', newsletter: 'Newsletter signup' }[kind]
  const details = kind === 'application' ? describe(source, result.fields, submittedAt) : Object.entries(result.fields).map(([name, value]) => `${name}: ${value}`)
  try {
    const response = await send('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': `website/${fingerprint}` },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({ from, to: inbox.split(',').map(address => address.trim()).filter(Boolean), subject: `${label}: ${result.fields.firm ?? result.fields.email}`,
        text: [`${label}, amaea.co.uk`, `Reference: ${reference}`, '', ...details].join('\n'), reply_to: result.fields.email }),
    })
    const delivery = await response.json().catch(() => ({})) as { id?: unknown; name?: unknown }
    // The key covers every answer, so only the consent time can differ on a
    // retry. Resend then says the first copy was already sent.
    const alreadySent = response.status === 409 && delivery.name === 'invalid_idempotent_request'
    if (!response.ok && !alreadySent) {
      log({ event: 'enquiry.delivery_failed', status: response.status, reference })
      return reply(502, 'We could not send your details just now. They have been kept. Please try again or email hello@amaea.co.uk.')
    }
    if (!alreadySent && (typeof delivery.id !== 'string' || !delivery.id)) throw new Error('MissingDeliveryId')
    // Never log the message, email, firm, IP, user agent or provider error body.
    log(alreadySent ? { event: 'enquiry.already_accepted', reference } : { event: 'enquiry.accepted', reference, providerId: String(delivery.id) })
  } catch {
    log({ event: 'enquiry.delivery_uncertain', reference })
    return reply(502, 'We could not confirm delivery. Your details have been kept. Retrying is safe, or you can email hello@amaea.co.uk.')
  }
  if (kind !== 'application') return reply(200, 'Thank you. We have your message.', {}, reference)

  // The team has the details now. Nothing below may turn that into a failure.
  const { fields } = result
  const track = async () => {
    const outcome = await recordInTracker({
      date: submittedAt, source: SOURCE_LABELS[source], name: fields.name, role: fields.role ?? '', firm: fields.firm, email: fields.email,
      clients: fields.clients ?? '', crm: withOther(fields.crm, fields.crmOther), start: fields.start ?? '', heard: heardFrom(fields),
      needs: fields.needs ?? '', message: fields.message ?? '', consent: source === 'invite-only' ? 'Not asked' : fields.marketing ? 'Yes' : 'No', reference, status: 'New',
    }, env, send)
    if (outcome === 'failed' || outcome === 'misconfigured') log({ event: `enquiry.tracker_${outcome}`, reference })
  }
  if (dependencies.defer) dependencies.defer(track)
  else await track()

  const welcome = source === 'waitlist' && turnstile === 'passed' && fields.marketing ? await sendWelcomeEmail({ name: fields.name, email: fields.email }, env, send) : 'off'
  if (welcome === 'failed') log({ event: 'enquiry.welcome_failed', reference })
  return reply(200, 'Thank you for registering your interest.', {}, reference, welcome === 'sent')
}

/** A plain form post repeats a name once per ticked box. */
function readNativeForm(text: string): Record<string, unknown> {
  const form = new URLSearchParams(text)
  return { ...Object.fromEntries(form), needs: form.getAll('needs') }
}
