'use client'

import { useEffect, useRef, useState } from 'react'
import InterestForm, { type Registered } from '@/components/forms/InterestForm'
import Link from '@/components/SiteLink'
import BrandMark from './BrandMark'
import CalendlyCalendar from './CalendlyCalendar'

function BookingLink({ href, children }: { href: string; children: string }) {
  return <a className="underlined" href={href} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens in a new tab)</span></a>
}

export default function InviteOnly({ bookingUrl, embeds }: { bookingUrl: string; embeds: boolean }) {
  const [registered, setRegistered] = useState<Registered | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (!registered) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
  }, [registered])

  if (registered) return (
    <section className="interest interest-calendar">
      <div className="interest-head">
        <BrandMark className="interest-mark" />
        <h1 ref={heading} tabIndex={-1}>Pick a time that suits you</h1>
        {embeds && <p>Your name and email are already filled in.</p>}
      </div>
      {embeds && <CalendlyCalendar url={bookingUrl} name={registered.name} email={registered.email} />}
      <div className="interest-actions">
        <BookingLink href={bookingUrl}>{embeds ? 'Open the calendar on Calendly instead' : 'Choose a time on Calendly'}</BookingLink>
        {registered.reference && <p className="interest-reference">Your reference: <strong>{registered.reference}</strong></p>}
        <Link href="/" className="button secondary">Back to Amaea</Link>
      </div>
    </section>
  )
  return (
    <section className="interest">
      <div className="interest-head">
        <BrandMark className="interest-mark" />
        <h1>So you’ve met Hasna and she thought you were amazing <em>(I promise)</em>.</h1>
        <p>We want to help bring that peace of mind to your firm’s compliance.</p>
        <p><strong>Because you were so fantastic, you get to skip the waitlist entirely.</strong></p>
        <p>Fill in your details below to book a direct chat with Hasna and see how Amaea can help you.</p>
      </div>
      <div className="founding-places">
        <span className="eyebrow">10 founding places</span>
        <h2>You could be one of our founding firms</h2>
        <p>If Amaea feels right for your firm after your chat, Hasna may offer you one of our 10 founding places. Founding firms get:</p>
        <ul>
          <li>35% off your first year</li>
          <li>60 days to try it from your start date</li>
          <li>Direct access to Hasna</li>
          <li>A real say in what we build next</li>
        </ul>
        <p>Booking a chat commits you to nothing.</p>
      </div>
      <InterestForm
        source="invite-only"
        button="Skip Queue & View Calendar"
        onSent={setRegistered}
        fallback={<p className="interest-note">You can still book your chat: <BookingLink href={bookingUrl}>choose a time on Calendly</BookingLink></p>}
        note={<p className="interest-note">The calendar is provided by Calendly, which receives your name and email and may use cookies. Read <a href="https://calendly.com/privacy" target="_blank" rel="noopener noreferrer">Calendly’s privacy notice<span className="sr-only"> (opens in a new tab)</span></a> and <Link href="/privacy">ours</Link>.</p>}
      />
    </section>
  )
}
