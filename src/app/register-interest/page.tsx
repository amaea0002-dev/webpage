import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
import { pageMetadata } from '@/lib/metadata'
import { WaitlistForm } from '@/components/forms/WaitlistForm'

export const metadata = pageMetadata('Register your interest · Amaea', 'Register your UK financial planning firm’s interest in Amaea. We’ll let you know when Amaea is ready for your firm, with no commitment at registration.', '/register-interest')

export default function RegisterInterestPage() {
  return (
    <>
      <section className="section">
        <div className="container-wide">
          <h1 className="hero-display" style={{ maxWidth: '20ch', marginBottom: 32 }}>
            Register your <em>interest in Amaea.</em>
          </h1>
          <p className="lede" style={{ maxWidth: '40rem' }}>
            Join the waitlist and we’ll let you know when Amaea is ready for your firm.
            Registering commits you to nothing.
          </p>
        </div>
      </section>

      <section className="section application-section">
        <div className="container-wide application-layout">
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Register your interest</div>
            <h2 className="h-section" style={{ marginBottom: 32 }}>Start with your firm and email.</h2>
            <WaitlistForm programme={false} />
          </div>
        </div>
      </section>
      <ReferenceInteractions />
    </>
  )
}
