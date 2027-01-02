import Link from 'next/link'
import { pageMetadata } from '@/lib/metadata'
import LegalPage from '@/components/LegalPage'
import WebsiteOperator from '@/components/WebsiteOperator'

export const metadata = pageMetadata('Privacy notice · Amaea', 'What personal information Amaea collects, why, who we share it with, how long we keep it and your rights.', '/privacy')

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy notice." eyebrow="Privacy" lastUpdated="2 January 2027">
      <p className="body-large">This notice explains how we use your personal information when you visit amaea.co.uk, get in touch with us, hear from us, or work at a firm that uses Amaea.</p>
      <p className="body-large"><strong>We do not sell your information.</strong></p>
      <p className="body-large">It doesn’t cover the client information a firm keeps in the Amaea app. For that, we act on the firm’s behalf under our data processing agreement with them. If you’re a client of a firm that uses Amaea, please contact your firm. Please don’t put client names, documents or sensitive information in our website forms.</p>

      <h2>1. Who we are</h2>
      <WebsiteOperator />
      <p>For anything about your personal information, email <a href="mailto:privacy@amaea.co.uk">privacy@amaea.co.uk</a>.</p>

      <h2>2. What we collect</h2>
      <h3>When you register your interest or reply to an invitation</h3>
      <ul>
        <li>Your name, firm’s name and work email address.</li>
        <li>Anything else you choose to tell us: your role, number of clients, CRM, what would help you most, when you’re looking to start, where you heard about us and, if another firm recommended us, its name.</li>
        <li>Whether you ticked the box for marketing emails, with the wording you saw and the time you agreed.</li>
        <li>A reference number and delivery details, so we can trace an enquiry that goes missing. We don’t put your message or contact details in our website logs.</li>
      </ul>
      <p>We need the fields marked as required to reply to you. The rest are up to you.</p>
      <h3>When you email us</h3>
      <p>Your name, contact details and what you write.</p>
      <h3>When you visit the website</h3>
      <ul>
        <li>Technical information used to run and protect the site, such as your IP address, browser, the page you asked for and the time.</li>
        <li>A short-lived identifier based on your network address, which stops the forms being submitted over and over. It works in ten-minute windows and is held only in temporary memory.</li>
      </ul>
      <p>We don’t use advertising pixels or visitor analytics. Our <Link href="/cookies">cookie notice</Link> explains the little we do store, and how to change it.</p>

      <h2>3. When we get your details from somewhere else</h2>
      <p>We may also have your name, firm, role and work contact details because you gave us a business card, someone referred you to us, or we found them on the FCA Register or LinkedIn. We keep a note of where they came from and tell you when we first get in touch.</p>

      <h2>4. If your firm uses Amaea</h2>
      <p>If you’re a compliance officer, adviser, billing contact or anyone else we deal with at a customer’s firm, we use your name, role, contact details, login details and messages to us, along with your firm’s contract and payment records. We may use DocuSign to sign contracts and Stripe to take payments. They would handle the details needed for that.</p>

      <h2>5. Why we use it</h2>
      <ul>
        <li><strong>To reply to you and talk about whether Amaea suits your firm.</strong> We rely on our legitimate interest in answering a request you made.</li>
        <li><strong>To contact people at firms we think Amaea could help.</strong> We rely on our legitimate interest in growing our business. You can tell us to stop at any time.</li>
        <li><strong>To send you marketing emails, such as a welcome email, news and ideas for advice firms.</strong> Only if you’ve agreed, for example by ticking the box when you register. We rely on your consent. Every email has a way to unsubscribe, and we’ll email you once to confirm when you do. You can also email <a href="mailto:privacy@amaea.co.uk">privacy@amaea.co.uk</a>. Withdrawing your consent doesn’t affect emails we’ve already sent.</li>
        <li><strong>To provide Amaea to your firm.</strong> We rely on our legitimate interest in running our contract with your firm, and on our legal obligations for things like tax records.</li>
        <li><strong>To keep the website working and safe.</strong> We rely on our legitimate interest in preventing abuse and fixing problems.</li>
      </ul>
      <p>Registering your interest doesn’t commit you to buying anything. We don’t use this website to make automated decisions that have legal or similarly significant effects on you.</p>

      <h2 id="providers">6. Who we share it with</h2>
      <p>These companies process information for us. Some of them do it outside the UK, mostly in the United States, so each one’s terms include a safeguard that UK law recognises:</p>
      <ul>
        <li><strong>Vercel</strong> hosts the website and handles the forms. Safeguard: Standard Contractual Clauses with the UK Addendum (<a href="https://vercel.com/legal/dpa" rel="noreferrer">Vercel’s terms</a>).</li>
        <li><strong>Resend</strong> sends your enquiry to our team and our marketing and unsubscribe emails to you. Safeguard: Standard Contractual Clauses with the UK Addendum (<a href="https://resend.com/security/gdpr" rel="noreferrer">Resend’s terms</a>).</li>
        <li><strong>Google Workspace</strong> runs our email and the list of enquiries we follow up. Safeguard: the UK Extension to the EU-US Data Privacy Framework (<a href="https://cloud.google.com/terms/alternative-transfer-solution" rel="noreferrer">Google’s terms</a>).</li>
        <li><strong>Cloudflare Turnstile</strong> may check that the registration form is being used by a person. When the check appears, your browser connects to Cloudflare, which processes technical information such as your IP address and browser details. Cloudflare says it doesn’t read what you type. Safeguard: the UK Extension to the EU-US Data Privacy Framework, or Standard Contractual Clauses with the UK Addendum (<a href="https://www.cloudflare.com/cloudflare-customer-dpa/" rel="noreferrer">Cloudflare’s terms</a> and <a href="https://www.cloudflare.com/turnstile-privacy-policy/" rel="noreferrer">Turnstile privacy addendum</a>).</li>
        <li><strong>Calendly</strong> provides the calendar on our invitation page. It loads only after you choose “Skip Queue & View Calendar”. We then pass it your name and email address so they’re filled in for you, and it receives anything else you enter. It has its own cookie controls; if you can’t see them, use the link under the calendar to open Calendly itself. Safeguard: Standard Contractual Clauses with the UK Addendum (<a href="https://calendly.com/dpa" rel="noreferrer">Calendly’s terms</a> and <a href="https://calendly.com/privacy" rel="noreferrer">privacy notice</a>).</li>
      </ul>
      <p>Our <Link href="/sub-processors">sub-processors page</Link> lists these alongside the companies that help us run the app.</p>
      <p>We may also share information with:</p>
      <ul>
        <li>our lawyers, accountants and other professional advisers, when we need their help;</li>
        <li>regulators, the police, courts and other authorities, when the law requires it;</li>
        <li>a buyer or investor, if we sell or restructure the business. They would have to protect it in line with this notice.</li>
      </ul>

      <h2>7. How long we keep it</h2>
      <ul>
        <li><strong>Enquiries, emails and contact details we found elsewhere:</strong> until our conversation has ended, and never more than 12 months after we were last in contact, unless your firm becomes a customer.</li>
        <li><strong>Marketing emails:</strong> until you unsubscribe. We then keep only what we need to make sure we don’t email you again.</li>
        <li><strong>If your firm is a customer:</strong> while your firm uses Amaea, then for as long as the law requires us to keep contract and tax records.</li>
        <li><strong>Website logs:</strong> our hosting provider keeps the site’s activity logs for up to one day.</li>
        <li><strong>Email delivery records:</strong> Resend sets how long it keeps these, and <a href="https://resend.com/security/gdpr" rel="noreferrer">publishes the current period</a>.</li>
        <li><strong>Your theme choice:</strong> stays in your browser until you turn it off or clear it.</li>
      </ul>
      <p>We’ll delete your information sooner if you ask and there’s no legal reason to keep it.</p>

      <h2>8. How we protect it</h2>
      <p>The website uses encrypted connections, and only our team can open the inbox your enquiry goes to. Read more on our <Link href="/security">security page</Link>.</p>

      <h2>9. Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>give you a copy of your information;</li>
        <li>correct it or delete it;</li>
        <li>limit how we use it;</li>
        <li>pass it to you or someone else in a portable format, where that right applies;</li>
        <li>stop using it for marketing. You can withdraw your consent at any time, and we’ll always stop.</li>
      </ul>
      <p><strong>You also have the right to object</strong> whenever we rely on legitimate interests, including when we contact you about Amaea. Reply to our email or write to <a href="mailto:privacy@amaea.co.uk">privacy@amaea.co.uk</a>.</p>
      <p>We’ll respond within one month. If your request is complex, the law lets us take up to two months more, and we’ll tell you why within the first month. We may need to check who you are first.</p>

      <h2>10. If you’re unhappy</h2>
      <p>Email <a href="mailto:privacy@amaea.co.uk">privacy@amaea.co.uk</a> and tell us what’s gone wrong. We’ll acknowledge your complaint within 30 days, look into it without undue delay and tell you the outcome. You can also complain to the <a href="https://ico.org.uk/make-a-complaint/" rel="noreferrer">Information Commissioner’s Office</a>.</p>

      <h2>11. Changes to this notice</h2>
      <p>When we change this notice, we’ll update the date at the top. If a change makes a real difference to how we use your information, we’ll do our best to tell you directly.</p>
    </LegalPage>
  )
}
