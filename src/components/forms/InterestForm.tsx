'use client'

import { useCallback, useEffect, useRef, type ReactNode } from 'react'
import Link from '@/components/SiteLink'
import LoadingMark from '@/components/LoadingMark'
import { CLIENT_BANDS, CRMS, HEARD_FROM, LIMITS, MARKETING_CONSENT, NEEDS, START_TIMES, type EnquirySource } from '@/lib/forms/validate'
import { FieldError, FormStatus, errorProps } from './FormStatus'
import TurnstileCheck, { type TurnstileHandle } from './TurnstileCheck'
import { honeypotProps, useEnquirySubmit } from './useEnquirySubmit'

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

export type Registered = { reference: string; welcome: boolean; name: string; email: string }

/** The registration form, and its shorter invite-only version. */
export default function InterestForm({ source, button, note, fallback, onSent }: {
  source: EnquirySource
  button: string
  note?: ReactNode
  /** Offered when we could not take the details, so nobody is left stuck. */
  fallback?: ReactNode
  onSent: (registered: Registered) => void
}) {
  const waitlist = source === 'waitlist'
  const siteKey = waitlist ? SITE_KEY : undefined
  const check = useRef<TurnstileHandle>(null)
  const guard = useCallback(() => !siteKey || check.current?.ready() ? '' : 'Please wait for the security check to finish, then try again. If it does not appear, email hello@amaea.co.uk and we will help.', [siteKey])
  const onRefused = useCallback(() => check.current?.reset(), [])
  const { state, message, fieldErrors, receipt, undelivered, submit, clearFieldError } = useEnquirySubmit('application', { source, guard, onRefused })
  useEffect(() => { if (state === 'sent' && receipt) onSent(receipt) }, [state, receipt, onSent])

  const text = (name: string, label: ReactNode, props: React.ComponentProps<'input'> = {}, className = '') => (
    <div className={`field ${className}`}>
      <label htmlFor={`interest-${name}`}>{label} {props.required && <span>(required)</span>}</label>
      <input id={`interest-${name}`} name={name} type="text" maxLength={LIMITS.short} {...props} {...errorProps(name, fieldErrors)} />
      <FieldError id={`${name}-error`} error={fieldErrors[name]} />
    </div>
  )
  const choice = (name: string, label: string, options: readonly string[]) => (
    <div className="field">
      <label htmlFor={`interest-${name}`}>{label}</label>
      <select id={`interest-${name}`} name={name} defaultValue="" {...errorProps(name, fieldErrors)}>
        <option value="">Please choose</option>
        {options.map(option => <option key={option} value={option}>{option}</option>)}
      </select>
      <FieldError id={`${name}-error`} error={fieldErrors[name]} />
    </div>
  )
  const [consent, privacy] = MARKETING_CONSENT.split('privacy notice')

  return (
    <form className="interest-form" method="post" action="/api/enquiries" onSubmit={submit} onInput={clearFieldError} noValidate aria-busy={state === 'sending'}>
      <input type="hidden" name="kind" value="application" />
      <input type="hidden" name="source" value={source} />
      <div className="form-row">
        {text('name', 'Your name', { required: true, autoComplete: 'name', placeholder: 'e.g. David Sterling' })}
        {text('role', 'Your role', { autoComplete: 'organization-title', placeholder: 'e.g. Compliance Officer' })}
      </div>
      <div className="form-row">
        {text('firm', 'Firm name', { required: true, autoComplete: 'organization', placeholder: 'e.g. Sterling Wealth Management' })}
        {text('email', 'Work email', { required: true, type: 'email', autoComplete: 'email', maxLength: LIMITS.email, placeholder: 'david@yourfirm.co.uk' })}
      </div>
      <div className="form-row">
        {choice('clients', 'Number of clients', CLIENT_BANDS)}
        {choice('crm', 'Your CRM', CRMS)}
      </div>
      {text('crmOther', 'If other, which CRM do you use?', {}, 'field-other field-other-crm')}
      {waitlist && <>
        <div className="form-row">
          {choice('start', 'When are you looking to start?', START_TIMES)}
          {choice('heard', 'Where did you hear about us?', HEARD_FROM)}
        </div>
        {text('heardOther', 'If other, where did you hear about us?', {}, 'field-other field-other-heard')}
        {text('heardFirm', <>Which firm recommended us? <span>(optional)</span></>, { autoComplete: 'off' }, 'field-other field-other-firm')}
      </>}
      <fieldset aria-describedby="needs-help">
        <legend>What would help you most?</legend>
        <p className="foot" id="needs-help">Tick as many as you like.</p>
        <div className="tick-grid">
          {NEEDS.map(need => <label className="tick" key={need}><input type="checkbox" name="needs" value={need} /><span>{need}</span></label>)}
        </div>
        <FieldError id="needs-error" error={fieldErrors.needs} />
      </fieldset>
      <div className="field">
        <label htmlFor="interest-message">Anything else? <span>(optional)</span></label>
        <textarea id="interest-message" name="message" maxLength={LIMITS.message} placeholder="What’s taking up your time, and how could we help? Tell us in your own words." {...errorProps('message', fieldErrors)} aria-describedby={fieldErrors.message ? 'message-error message-help' : 'message-help'} />
        <p id="message-help" className="foot">Please don’t include client names, documents or sensitive information.</p>
        <FieldError id="message-error" error={fieldErrors.message} />
      </div>
      {waitlist && <label className="tick interest-consent">
        <input type="checkbox" name="marketing" value="yes" />
        <span>{consent}<Link href="/privacy">privacy notice</Link>{privacy}</span>
      </label>}
      {siteKey && <TurnstileCheck siteKey={siteKey} ref={check} />}
      <input {...honeypotProps} />
      <FormStatus state={state === 'sending' ? 'idle' : state} message={message} sent="" />
      {undelivered && state === 'error' && fallback}
      <button type="submit" className="button" disabled={state === 'sending'}>{state === 'sending' ? <><LoadingMark small />Sending…</> : button}</button>
      {note}
    </form>
  )
}
