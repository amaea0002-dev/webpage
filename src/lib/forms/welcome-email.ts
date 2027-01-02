import { createHash } from 'node:crypto'
import { escapeHtml } from './escape-html.ts'
import { unsubscribeLinks } from './unsubscribe-link.ts'

type Environment = Record<string, string | undefined>

const SUBJECT = 'Thank you for registering your interest in Amaea'
const REPLY_TO = 'hello@amaea.co.uk'
const FEATURES = 'https://amaea.co.uk/features'
const TITLES = new Set(['mr', 'mrs', 'ms', 'miss', 'mx', 'dr', 'prof', 'sir', 'dame'])
// Stricter than the form: one plain address, with no display name or list.
const PLAIN_ADDRESS = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/

/** The name is a stranger's free text going to an address they typed, so only
 * a plain word gets through: letters, with hyphens or apostrophes inside. */
export function firstName(name: string): string | null {
  const word = name.trim().split(/\s+/)[0] ?? ''
  if (word.length > 30 || !/^\p{L}[\p{L}\p{M}]*(?:['’-]\p{L}[\p{L}\p{M}]*)*$/u.test(word)) return null
  return TITLES.has(word.toLowerCase()) ? null : word
}

const BEFORE = [
  'Thank you for registering your interest in Amaea. It’s lovely to hear from you.',
  'My name is Hasna, and I created Amaea after years inside an advice firm, watching good work get lost in folders and systems. Now every client, review and document sits together, just one click away.',
  'Amaea’s mission is to bring peace of mind to compliance. But peace of mind shouldn’t stop there. So, as a little thank you, here are five small habits to remind you to look after yours.',
]
const HABITS_TITLE = 'Five small habits for peace of mind'
const HABITS = [
  ['1. Somewhere for your worries to go', 'Some mornings your head can feel scrambled. Writing down what’s on your mind can help. Once it’s on paper, you don’t have to carry it.'],
  ['2. Time to reset', 'When life moves fast, a little time to reset can make all the difference, whether that’s a walk, some calm music, or whatever works for you.'],
  ['3. Time for something you love', 'A hobby, a favourite place, or the people who make you smile.'],
  ['4. A gentle wind-down', 'Putting your phone away before bed can give your mind time to settle.'],
  ['5. A moment of gratitude', 'Thinking of three things you’re grateful for at the end of the day, however small, can be a lovely way to close it.'],
]
const FEATURES_BEFORE = 'And if you’d like to see how Amaea could help you, our '
const FEATURES_AFTER = ' shows exactly what it looks like, using an example firm.'
const WHY = 'You’re getting this email because you ticked the box to hear from us when you registered your interest.'
const PS = 'P.S. Any questions at all, you can always reply to this email.'

export function welcomeEmail(name: string, unsubscribe: string): { subject: string; html: string; text: string } {
  const greeting = `Hi ${firstName(name) ?? 'there'},`
  const text = [
    greeting, ...BEFORE, HABITS_TITLE, ...HABITS.map(([title, body]) => `${title}\n${body}`),
    `${FEATURES_BEFORE}features page (${FEATURES})${FEATURES_AFTER}`, PS, 'Kind regards,\nHasna', `${WHY} Unsubscribe (${unsubscribe})`,
  ].join('\n\n')

  const font = 'font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.65;color:#2a2229;'
  const p = (html: string, margin = '0 0 18px') => `<p style="margin:${margin};${font}">${html}</p>`
  const box = (html: string) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px;"><tr><td bgcolor="#f4eef3" style="background-color:#f4eef3;border-radius:10px;padding:24px;">${html}</td></tr></table>`
  const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${SUBJECT}</title></head><body style="margin:0;padding:0;background-color:#ffffff;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:24px 16px;"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;"><tr><td align="left">${[
    p(escapeHtml(greeting)),
    ...BEFORE.map(line => p(line)),
    box(`<h1 style="margin:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:22px;line-height:1.3;font-weight:normal;color:#371936;">${HABITS_TITLE}</h1>${HABITS.map(([title, body], index) => p(`<strong>${title}</strong><br>${body}`, index === HABITS.length - 1 ? '0' : '0 0 16px')).join('')}`),
    p(`${FEATURES_BEFORE}<a href="${FEATURES}" style="color:#371936;text-decoration:underline;">features page</a>${FEATURES_AFTER}`, '0 0 24px'),
    box(p(PS, '0')),
    p('Kind regards,<br>Hasna', '0 0 28px'),
    `<p style="margin:0;padding-top:16px;border-top:1px solid #e3d9e1;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#6b5d69;">${WHY} <a href="${escapeHtml(unsubscribe)}" style="color:#371936;text-decoration:underline;">Unsubscribe</a></p>`,
  ].join('')}</td></tr></table></td></tr></table></body></html>`
  return { subject: SUBJECT, html, text }
}

export type WelcomeResult = 'off' | 'sent' | 'failed'

/** Only for people who ticked the marketing box. Without a working unsubscribe
 * link it stays off. Best effort: the registration already stands, whatever happens here. */
export async function sendWelcomeEmail(contact: { name: string; email: string }, env: Environment, send: typeof fetch): Promise<WelcomeResult> {
  if (env.WELCOME_EMAIL_ENABLED !== 'true' || !env.RESEND_API_KEY) return 'off'
  if (!PLAIN_ADDRESS.test(contact.email)) return 'failed'
  const links = unsubscribeLinks(contact.email, env)
  if (!links) return 'failed'
  // One per address in Resend's 24-hour window, however often the form is sent.
  const key = createHash('sha256').update(contact.email.toLowerCase()).digest('hex')
  try {
    const response = await send('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': `website-welcome/${key}` },
      signal: AbortSignal.timeout(5_000),
      body: JSON.stringify({ from: env.WELCOME_EMAIL_FROM || 'Hasna at Amaea <hello@amaea.co.uk>', to: [contact.email], reply_to: REPLY_TO, ...welcomeEmail(contact.name, links.page),
        headers: { 'List-Unsubscribe': `<${links.oneClick}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } }),
    })
    if (!response.ok) return 'failed'
    const { id } = await response.json() as { id?: unknown }
    return typeof id === 'string' && id ? 'sent' : 'failed'
  } catch {
    return 'failed'
  }
}
