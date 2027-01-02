// Validation for the public forms (registration and invite, contact, newsletter).
//
// Pure functions, no dependencies: the same rules run in the browser for
// immediate feedback and again in the route handler, which is the one that
// counts. Anything a visitor types is untrusted.

export type EnquiryKind = 'application' | 'contact' | 'newsletter'

/** Which page an application came from. */
export const ENQUIRY_SOURCES = ['waitlist', 'invite-only'] as const
export type EnquirySource = typeof ENQUIRY_SOURCES[number]

/** Every value is text. Several ticked options are joined with SEPARATOR. */
export type EnquiryFields = Record<string, string>

export type ValidationResult =
  | { ok: true;  kind: EnquiryKind; fields: EnquiryFields }
  | { ok: false; errors: Record<string, string> }

// Field limits. Generous for humans, bounded so a submission can't be used to
// post a payload at us.
export const LIMITS = {
  email:   254,   // RFC 5321
  short:   200,   // names, firm, role, subject
  message: 4000,
} as const

// Deliberately simple: something@something.something, no spaces. Anything
// stricter rejects real addresses; the real test is whether a reply arrives.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type FieldSpec = {
  name:      string
  label:     string
  required?: boolean
  max:       number
  email?:    boolean
  oneOf?:    readonly string[]
  /** Tick as many as you like, from this list only. */
  anyOf?:    readonly string[]
  /** A single tick box. Only the value "yes" counts as ticked. */
  tick?:     boolean
  /** Free text kept only while this other field is "Other" or unanswered. */
  otherFor?: string
  /** With otherFor: keep the text only beside exactly this answer instead. */
  otherValue?: string
}

export const SEPARATOR = ', '

export const CLIENT_BANDS = ['Under 100', '100–249', '250–499', '500–999', '1,000+'] as const
export const CRMS = ['Intelliflo', 'Iress Xplan', 'Curo', 'Plannr', 'Advisa Centa', 'Salesforce', 'Other'] as const
export const START_TIMES = ['As soon as possible', 'In the next six months', 'Just exploring for now'] as const
export const RECOMMENDED = 'Recommended by another firm'
export const HEARD_FROM = ['LinkedIn', RECOMMENDED, 'An event', 'Search engine', 'Other'] as const
export const NEEDS = ['Overdue suitability reviews', 'Missing client documents', 'Consumer Duty board reports', 'Vulnerable client evidence', 'RMAR reporting', 'Getting ready for an FCA visit'] as const
export const CONTACT_SUBJECTS = ['Demo request', 'Founders programme', 'Integration', 'Press', 'Something else'] as const

/** The exact wording beside the marketing tick box. It is recorded with each
 * answer, so change it here and nowhere else. */
export const MARKETING_CONSENT = 'I’d like to receive occasional emails from Amaea, including news and ideas for advice firms. You can unsubscribe at any time. See our privacy notice.'

const INVITE_FIELDS: FieldSpec[] = [
  { name: 'name',       label: 'Your name',     required: true, max: LIMITS.short },
  { name: 'role',       label: 'Your role',                     max: LIMITS.short },
  { name: 'firm',       label: 'Firm name',     required: true, max: LIMITS.short },
  { name: 'email',      label: 'Work email',    required: true, max: LIMITS.email, email: true },
  { name: 'clients',    label: 'Number of clients',             max: LIMITS.short, oneOf: CLIENT_BANDS },
  { name: 'crm',        label: 'Your CRM',                      max: LIMITS.short, oneOf: CRMS },
  { name: 'crmOther',   label: 'If other, which CRM do you use?', max: LIMITS.short, otherFor: 'crm' },
  { name: 'needs',      label: 'What would help you most?',     max: LIMITS.short, anyOf: NEEDS },
  { name: 'message',    label: 'Anything else?',                max: LIMITS.message },
]
const WAITLIST_ONLY_FIELDS: FieldSpec[] = [
  { name: 'start',      label: 'When are you looking to start?', max: LIMITS.short, oneOf: START_TIMES },
  { name: 'heard',      label: 'Where did you hear about us?',   max: LIMITS.short, oneOf: HEARD_FROM },
  { name: 'heardOther', label: 'If other, where did you hear about us?', max: LIMITS.short, otherFor: 'heard' },
  { name: 'heardFirm',  label: 'Which firm recommended us?',     max: LIMITS.short, otherFor: 'heard', otherValue: RECOMMENDED },
]
const WAITLIST_FIELDS: FieldSpec[] = [
  ...INVITE_FIELDS.slice(0, 7),
  ...WAITLIST_ONLY_FIELDS,
  ...INVITE_FIELDS.slice(7),
  { name: 'marketing',  label: 'Marketing emails',              max: LIMITS.short, tick: true },
]

const SPECS: Record<Exclude<EnquiryKind, 'application'>, FieldSpec[]> = {
  contact: [
    { name: 'name',    label: 'Your name', required: true, max: LIMITS.short },
    { name: 'email',   label: 'Email',     required: true, max: LIMITS.email, email: true },
    { name: 'firm',    label: 'Firm',                      max: LIMITS.short },
    { name: 'subject', label: 'Subject',   required: true, max: LIMITS.short, oneOf: CONTACT_SUBJECTS },
    { name: 'message', label: 'Message',   required: true, max: LIMITS.message },
  ],
  newsletter: [
    { name: 'email', label: 'Email', required: true, max: LIMITS.email, email: true },
  ],
}

export function fieldsFor(kind: EnquiryKind, source: EnquirySource = 'waitlist'): FieldSpec[] {
  if (kind === 'application') return source === 'invite-only' ? INVITE_FIELDS : WAITLIST_FIELDS
  return SPECS[kind]
}

export function isEnquirySource(value: unknown): value is EnquirySource {
  return (ENQUIRY_SOURCES as readonly unknown[]).includes(value)
}

/** One field as text, whether it arrived as a string or as several ticked values. */
export function textValue(spec: FieldSpec, raw: Record<string, unknown>): string {
  const value = raw[spec.name]
  if (spec.anyOf && Array.isArray(value)) return value.filter(item => typeof item === 'string').join(SEPARATOR)
  return typeof value === 'string' ? value : ''
}

export function isEnquiryKind(value: unknown): value is EnquiryKind {
  return value === 'application' || value === 'contact' || value === 'newsletter'
}

/**
 * Validate one submission. Returns the trimmed fields, or a message per
 * invalid field, addressed to the person filling the form, so it says what
 * to do, not what the parser disliked.
 */
export function validateEnquiry(kind: EnquiryKind, input: unknown, source: EnquirySource = 'waitlist'): ValidationResult {
  const errors: Record<string, string> = {}
  const fields: EnquiryFields = {}
  const raw = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>

  for (const spec of fieldsFor(kind, source)) {
    if (spec.anyOf) {
      const given = Array.isArray(raw[spec.name]) ? raw[spec.name] as unknown[] : [raw[spec.name]].filter(Boolean)
      if (given.some(item => !(spec.anyOf as readonly unknown[]).includes(item))) errors[spec.name] = 'Choose from the options listed.'
      else if (given.length) fields[spec.name] = spec.anyOf.filter(option => given.includes(option)).join(SEPARATOR)
      continue
    }
    const value = textValue(spec, raw).trim()

    if (spec.tick) {
      if (value === 'yes') fields[spec.name] = 'yes'
      continue
    }
    if (spec.otherFor) {
      const choice = fields[spec.otherFor]
      // Where every box is showing, "If other" may be filled before "Other" is
      // chosen, so keep it unless a listed option was picked instead.
      if (spec.otherValue ? choice !== spec.otherValue : choice && choice !== 'Other') continue
    }

    if (!value) {
      if (spec.required) errors[spec.name] = `${spec.label} is required.`
      continue
    }
    if (value.length > spec.max) {
      errors[spec.name] = `${spec.label} is too long (${spec.max} characters maximum).`
      continue
    }
    if (spec.email && !EMAIL.test(value)) {
      errors[spec.name] = 'That email address does not look right. Check it and try again.'
      continue
    }
    if (spec.oneOf && !spec.oneOf.includes(value)) {
      errors[spec.name] = `Choose one of the ${spec.label.toLowerCase()} options.`
      continue
    }
    // Header injection: a newline in a single-line field could add headers if
    // a value ever reaches an email header. Strip rather than reject.
    fields[spec.name] = spec.max === LIMITS.message ? value : value.replace(/[\r\n]+/g, ' ')
  }

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, kind, fields }
}

/**
 * The honeypot: `company` is hidden in the page, so a person never fills it.
 * Not a security control, it just keeps the inbox usable, alongside the rate
 * limit in the route.
 *
 * There is deliberately no "submitted too quickly" rule. It fires on fast
 * people (password-manager autofill, a quick typist), and since a suspected
 * bot is answered with a plain success, a false positive means silently
 * dropping a real message. A browser check caught exactly that.
 */
export function looksAutomated(body: Record<string, unknown>): boolean {
  return typeof body.company === 'string' && body.company.trim() !== ''
}
