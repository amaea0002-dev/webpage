'use client'

import { useEffect, useRef, useState } from 'react'
import InterestForm, { type Registered } from '@/components/forms/InterestForm'
import SuccessCheck from '@/components/forms/SuccessCheck'
import Link from '@/components/SiteLink'
import BrandMark from './BrandMark'

export default function RegisterInterest() {
  const [registered, setRegistered] = useState<Registered | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (!registered) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
  }, [registered])

  if (registered) return (
    <section className="interest">
      <div className="interest-head">
        <SuccessCheck />
        <h1 ref={heading} tabIndex={-1}>Thank you for registering your interest</h1>
        <p>We’ve got your details, and we’ll look at them properly.</p>
        <p>We’ll be in touch by email about how we can best help your firm.</p>
        {registered.welcome && <p>In the meantime, keep an eye on your inbox for a short welcome email from Hasna.</p>}
        {registered.reference && <p className="interest-reference">Your reference: <strong>{registered.reference}</strong></p>}
        <Link href="/" className="button">Back to Amaea</Link>
      </div>
    </section>
  )
  return (
    <section className="interest">
      <div className="interest-head">
        <BrandMark className="interest-mark" />
        <h1>Register your interest</h1>
        <p>Amaea was created to give firms real peace of mind with their compliance.</p>
        <p>We want to make sure we make a real difference to yours.</p>
        <p>By registering your interest and sharing a few details about your firm, we can see how best to help you.</p>
      </div>
      <InterestForm source="waitlist" button="Register my interest" onSent={setRegistered} />
    </section>
  )
}
