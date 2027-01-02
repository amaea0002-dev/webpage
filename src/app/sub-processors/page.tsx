import Link from 'next/link'
import LegalPage from '@/components/LegalPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('Sub-processors · Amaea', 'The companies that help us run Amaea, what they do, the data they handle and where.', '/sub-processors')

type Provider = { name: string; does: string; data: string; where: string }

// Checked 29 December 2026 against the app's code, the hosting region the live
// sites report, and each provider's own terms. Update both when either changes.
const APP: Provider[] = [
  { name: 'Supabase', does: 'Database, sign-in and document storage', data: 'Your firm’s client records and documents, and your users’ accounts', where: 'Ireland' },
  { name: 'Vercel', does: 'Runs the app', data: 'Client data while the app is handling it', where: 'Ireland. Sign-in checks and content delivery run on its worldwide network' },
  { name: 'Anthropic', does: 'AI answers, report drafts and document reading', data: 'The questions, records and documents sent for AI processing', where: 'United States and other countries where Anthropic operates' },
  { name: 'Voyage AI', does: 'Makes records and FCA sources searchable for Amaea AI', data: 'Text from your firm’s records, and the questions you ask', where: 'United States' },
  { name: 'Google Workspace', does: 'Stores our encrypted backups', data: 'Backup copies of the app, encrypted before they reach Google', where: 'Countries where Google operates' },
  { name: 'Sentry', does: 'Tells us when something breaks', data: 'Technical error reports, with client details removed', where: 'European Union' },
]
const WEBSITE: Provider[] = [
  { name: 'Vercel', does: 'Hosts this website and handles its forms', data: 'Website enquiries and technical request information', where: 'United States' },
  { name: 'Resend', does: 'Sends your enquiry to our team, and our emails to you', data: 'Website enquiries', where: 'United States' },
  { name: 'Google Workspace', does: 'Email and our list of enquiries', data: 'Correspondence and website enquiries', where: 'Countries where Google operates' },
  { name: 'Cloudflare', does: 'Checks that our registration form is used by people, not bots', data: 'Technical information such as your IP address', where: 'Countries where Cloudflare operates' },
  { name: 'Calendly', does: 'Booking calendar on our invitation page', data: 'Your name, email address and booking details', where: 'United States' },
]

function Providers({ caption, rows }: { caption: string; rows: Provider[] }) {
  return (
    <table className="provider-table">
      <caption className="sr-only">{caption}</caption>
      <thead><tr><th scope="col">Company</th><th scope="col">What it does for us</th><th scope="col">Data it handles</th><th scope="col">Where</th></tr></thead>
      <tbody>
        {rows.map(row => (
          <tr key={row.name}>
            <th scope="row">{row.name}</th>
            <td data-label="What it does">{row.does}</td>
            <td data-label="Data">{row.data}</td>
            <td data-label="Where">{row.where}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function SubProcessorsPage() {
  return (
    <LegalPage title="Sub-processors." eyebrow="Trust and security" lastUpdated="1 January 2027">
      <p className="body-large">These are the companies that help us run Amaea, what each one does and the data it handles.</p>

      <h2>In the Amaea app</h2>
      <p>These companies may handle your firm’s client data on our behalf.</p>
      <Providers caption="Sub-processors for the Amaea app" rows={APP} />

      <h2>On this website</h2>
      <p>These companies handle website enquiries and our emails with you. They have no access to your firm’s client data through this website.</p>
      <Providers caption="Providers for the Amaea website" rows={WEBSITE} />

      <p>“Where” is the main place each company stores or processes the data. Their support teams and systems may be in other countries too. Our <Link href="/privacy#providers">privacy notice</Link> explains how website information is protected when it leaves the UK.</p>

      <h2>If this list changes</h2>
      <p>We’ll give customers at least 30 days’ notice before we add or replace a company that handles their client data.</p>

      <h2>Questions?</h2>
      <p>Email <a href="mailto:privacy@amaea.co.uk">privacy@amaea.co.uk</a>. You can also read <Link href="/security">how we keep your clients’ data safe</Link>.</p>
    </LegalPage>
  )
}
