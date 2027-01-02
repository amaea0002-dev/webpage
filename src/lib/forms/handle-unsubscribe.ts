import { createHash } from 'node:crypto'
import { deliverySettings } from './delivery.ts'
import { escapeHtml } from './escape-html.ts'
import { readLimitedBody } from './read-body.ts'
import { unsubscribeInTracker } from './tracker.ts'
import { readUnsubscribeToken } from './unsubscribe-link.ts'

type Dependencies = {
  env?: Record<string, string | undefined>
  send?: typeof fetch
  log?: (event: Record<string, string | number>) => void
}

const SUBJECT = 'You’ve unsubscribed from Amaea emails'
const LINES = [
  'Hello,',
  'This is to confirm that you’ve unsubscribed, so we won’t send you any more news or ideas by email.',
  'If you’ve asked us about Amaea, we’ll still reply to you about that.',
  'If this was a mistake, just reply to this email and let us know.',
]

/**
 * Takes the button on /unsubscribe, and the one-click request an email app
 * sends (RFC 8058). The sealed token is the permission, so there is no origin
 * check: an email app has no origin to give. Opening the link only shows the
 * page, because mail scanners open every link they see.
 */
export async function handleUnsubscribe(request: Request, dependencies: Dependencies = {}): Promise<Response> {
  const env = dependencies.env ?? process.env
  const send = dependencies.send ?? fetch
  const log = dependencies.log ?? (event => console.info(JSON.stringify(event)))
  let form: URLSearchParams
  try { form = new URLSearchParams(await readLimitedBody(request)) } catch { form = new URLSearchParams() }
  const oneClick = form.get('List-Unsubscribe') === 'One-Click'
  const token = form.get('t') ?? new URL(request.url).searchParams.get('t')
  const reply = (status: number, query: string) => oneClick
    ? new Response(null, { status, headers: { 'Cache-Control': 'no-store' } })
    : new Response(null, { status: 303, headers: { Location: `/unsubscribe${query}`, 'Cache-Control': 'no-store' } })

  const email = readUnsubscribeToken(token, env)
  if (!email) return reply(400, '')

  const person = createHash('sha256').update(email).digest('hex')
  const { apiKey, from, inbox } = deliverySettings('application', env)
  const mail = async (use: string, message: Record<string, unknown>): Promise<boolean> => {
    if (!apiKey) return false
    try {
      const response = await send('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': `website-unsubscribe/${use}/${person}` },
        signal: AbortSignal.timeout(8_000),
        body: JSON.stringify(message),
      })
      if (!response.ok) return false
      const { id } = await response.json() as { id?: unknown }
      return typeof id === 'string' && Boolean(id)
    } catch { return false }
  }

  const marked = await unsubscribeInTracker(email, env, send) === 'recorded'
  const told = await mail(marked ? 'team-marked' : 'team', {
    from, to: inbox.split(',').map(address => address.trim()).filter(Boolean), subject: `Unsubscribed: ${email}`,
    text: [
      `${email} has unsubscribed. Please don’t send them any more marketing emails.`,
      marked ? 'The sign-ups sheet now says “Unsubscribed” beside them. There’s nothing else to do.' : 'We couldn’t mark this in the sign-ups sheet, so please change “Marketing consent” to “Unsubscribed” beside them.',
    ].join('\n\n'),
  })
  // Either record is enough for the team to act on. With neither, never say it worked.
  if (!marked && !told) {
    log({ event: 'unsubscribe.failed' })
    return reply(502, `?t=${token}&problem=1`)
  }
  if (!marked || !told) log({ event: 'unsubscribe.partly_recorded', missing: marked ? 'email' : 'tracker' })

  const confirmed = await mail('confirmation', {
    from: env.WELCOME_EMAIL_FROM || 'Hasna at Amaea <hello@amaea.co.uk>', to: [email], reply_to: 'hello@amaea.co.uk', subject: SUBJECT,
    text: [...LINES, 'Kind regards,\nAmaea'].join('\n\n'),
    html: `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${SUBJECT}</title></head><body style="margin:0;padding:24px 16px;background-color:#ffffff;">${[...LINES.map(escapeHtml), 'Kind regards,<br>Amaea'].map(line => `<p style="max-width:600px;margin:0 auto 18px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.65;color:#2a2229;">${line}</p>`).join('')}</body></html>`,
  })
  if (!confirmed) log({ event: 'unsubscribe.confirmation_failed' })
  return reply(200, '?done=1')
}
