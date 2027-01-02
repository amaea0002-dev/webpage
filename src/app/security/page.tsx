import Link from 'next/link'
import LegalPage from '@/components/LegalPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('Security and data protection | Amaea compliance software', 'How Amaea keeps your clients’ data safe: firm separation, encryption, sign-in, AI, hosting and backups.', '/security')

export default function SecurityPage() {
  return (
    <LegalPage title="How we keep your clients’ data safe." eyebrow="Trust and security" lastUpdated="2 January 2027">
      <p className="body-large">Your clients trust you with their details, and you’re trusting us. Here’s how we look after them.</p>

      <h2>Your data stays yours</h2>
      <p>We use your firm’s data to run Amaea for your firm. We never sell it. Your administrator can download your firm’s records from Settings at any time. Document files are separate from that download.</p>

      <h2>Each firm is kept separate</h2>
      <p>Every client record is tied to your firm, and the database itself blocks one firm from seeing another’s data. Automated tests check this.</p>

      <h2>Encryption</h2>
      <p>Connections to Amaea are encrypted. Your records and documents are encrypted where they’re stored, using AES-256. The keys that connect Amaea to your other systems get a second layer of AES-256 encryption before we save them.</p>

      <h2>Who can see what</h2>
      <p>Everyone at your firm has their own login. Administrators and compliance officers see the whole firm. Advisers see the clients assigned to them.</p>
      <p>Anyone can add two-factor sign-in with an authenticator app. Once it’s on, Amaea asks for the code when they sign in. Inviting or removing people always needs it.</p>
      <p>Only Amaea’s two founders can access client data, and only to run the service, support your firm or recover it in an emergency.</p>

      <h2>How we use AI</h2>
      <p>Documents are only sent for AI reading once your firm has approved it. We keep a log of every AI request, so there’s a trail of when AI was used and which model answered.</p>
      <p>The AI companies we use, Anthropic and Voyage AI, don’t train their models on your firm’s data. Anthropic’s terms rule it out, and we’ve opted out with Voyage AI.</p>
      <p>Amaea AI is decision support for qualified compliance staff, not regulated advice. Verify before acting.</p>

      <h2 id="hosting">Where your data is</h2>
      <p>Our app servers and database are in Ireland, and that’s where your firm’s records and documents are stored. Some of the companies we use, including our AI providers, also process data outside the UK, and our hosting provider checks sign-ins through its worldwide network. Our <Link href="/sub-processors">sub-processors page</Link> lists every one, what it does and where.</p>

      <h2>Backups</h2>
      <p>We back up the app’s database and documents. Each backup is encrypted before it’s stored, and kept separately from the live app.</p>

      <h2>If something goes wrong</h2>
      <p>If a data breach affects your firm, we’ll tell you without undue delay, and within 48 hours of becoming aware of it, along with what we know and what we’re doing about it.</p>

      <h2>This website</h2>
      <p>The website is separate from the app and can’t see your firm’s client records. Our forms are protected against spam and abuse. Please don’t send client details or documents through them. Our <Link href="/privacy">privacy notice</Link> covers what we do with your enquiry.</p>

      <h2>Checking us out</h2>
      <p>We’re happy to answer your security questionnaire in full. We don’t yet hold an independent certification such as Cyber Essentials, ISO 27001 or SOC 2. Email <a href="mailto:security@amaea.co.uk">security@amaea.co.uk</a> and we’ll go through whatever your firm needs.</p>

      <h2>Report a security concern</h2>
      <p>Email <a href="mailto:security@amaea.co.uk">security@amaea.co.uk</a> with the page address, what you saw and how to repeat it. Please leave out real client information and passwords, and don’t open anyone else’s records. If you need to send us something sensitive, email first and we’ll agree a safe way to do it.</p>
    </LegalPage>
  )
}
