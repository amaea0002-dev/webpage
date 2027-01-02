import ReferenceInteractions from '@/components/reference/ReferenceInteractions'
import SuccessCheck from '@/components/forms/SuccessCheck'
import Link from '@/components/SiteLink'
import { readUnsubscribeToken } from '@/lib/forms/unsubscribe-link'
import { pageMetadata } from '@/lib/metadata'

// Reached from our emails: published, but kept out of search, the sitemap, header and footer.
export const metadata = {
  ...pageMetadata('Unsubscribe · Amaea', 'Stop marketing emails from Amaea.', '/unsubscribe'),
  robots: { index: false, follow: false },
}

const email = <a className="underlined" href="mailto:privacy@amaea.co.uk">privacy@amaea.co.uk</a>

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { t, done, problem } = await searchParams
  const valid = typeof t === 'string' && readUnsubscribeToken(t, process.env) !== null
  return (
    <>
      <section className="interest">
        <div className="interest-head">
          {done ? <>
            <SuccessCheck />
            <h1>You’ve unsubscribed</h1>
            <p>We won’t send you any more news or ideas by email. We’ll send you one last email to confirm.</p>
            <p>If you’ve asked us about Amaea, we’ll still reply to you about that.</p>
            <Link href="/" className="button">Back to Amaea</Link>
          </> : valid ? <>
            <h1>Unsubscribe from our emails?</h1>
            {problem
              ? <p role="alert">Something went wrong and you’re still subscribed. Please try again, or email {email} and we’ll do it for you.</p>
              : <p>We’ll stop sending you news and ideas from Amaea.</p>}
            <form method="post" action="/api/unsubscribe">
              <input type="hidden" name="t" value={t} />
              <button type="submit" className="button">Unsubscribe</button>
            </form>
          </> : <>
            <h1>This link isn’t working</h1>
            <p>Please open the unsubscribe link in your email again. Or email {email} from the address you’d like us to remove, and we’ll do it for you.</p>
          </>}
        </div>
      </section>
      <ReferenceInteractions />
    </>
  )
}
