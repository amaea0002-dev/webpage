import type { ReactNode } from "react";
import Link from "@/components/SiteLink";
import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Amaea plans and pricing | Compliance software for IFAs", "Two plans, Core and Pro. Amaea is priced by the size of your firm, with unlimited logins and no implementation fee.", "/pricing");

/* Plans and wording come from Hasna's approved mock-up, "Amaea plans page"; the look follows the rest of the site. Where the mock-up isn't true of the app yet, the line here says what is. */
const included = [
  ["No implementation fee.", "Set-up, system connections and onboarding are all included in your plan, whether you pay monthly or annually."],
  ["Priced by firm.", "You pay according to the number of clients you look after, not the number of people who log in. Add advisers, paraplanners or compliance staff without the bill creeping up."],
  ["One tool.", "Suitability-review tracking, your Consumer Duty evidence and firm-wide document questions sit in one place."],
];
const core = [
  "SharePoint and Intelliflo Office connections",
  "Firm health score, plus dashboards for clients, journeys and reviews",
  "Journey builder",
  "Document upload, read and matched to a client for you to confirm",
  "Insights: every finding across the firm, highest severity first",
  "Standard report drafts, including RMAR, Consumer Duty and vulnerability, with a monthly allowance",
  "Amaea AI, with a monthly allowance",
  "In-app overdue alerts, and FCA governance updates",
  "Audit trail, with holds to keep records for longer",
];
const pro = [
  "Mismatches between your records and your files, such as a fee that doesn’t match",
  "Custom versions of reports, including configurable board reports",
  "Unlimited report drafts and reusable templates",
  "A generous monthly Amaea AI allowance",
  "Firm policy documents, so Amaea works to your own policies",
  "A custom calendar for your firm",
  "Custom integrations",
];
const comparison: [string, true | string, true | string][] = [
  ["SharePoint and Intelliflo Office connections", true, true],
  ["Standard integrations, as they launch", true, true],
  ["Unlimited logins", true, true],
  ["Firm, client, journey and review dashboards", true, true],
  ["Firm health score", true, true],
  ["Journey builder", true, true],
  ["Document reading and matching", true, true],
  ["Insights and findings", true, true],
  ["In-app overdue alerts", true, true],
  ["FCA governance updates", true, true],
  ["Audit trail and retention holds", true, true],
  ["Standard report drafts (RMAR, Consumer Duty, vulnerability)", "Monthly allowance", "Unlimited"],
  ["Amaea AI", "Monthly allowance", "Generous monthly allowance"],
  ["Mismatches between your records and your files", "", true],
  ["Custom report versions and board reports", "", true],
  ["Reusable custom report templates", "", true],
  ["Firm policy documents", "", true],
  ["Custom calendar", "", true],
  ["Custom integrations", "", true],
];
const connections = [
  ["Intelliflo Office", "Live", "Your clients come straight across, each with their adviser and status."],
  ["SharePoint", "Live", "Your client files are read straight from your SharePoint library, with permissions agreed at setup."],
  ["Salesforce, Curo, Assureweb", "Planned", "On our list. We’ll confirm timing in your walkthrough."],
];
const questions: [string, ReactNode][] = [
  ["How is my price set?", "We want Amaea to be worth every pound you spend on it, so your firm’s price is set for you. It reflects the size of your firm, counted by active clients (archived and inactive clients don’t count), and whether Core or Pro has the features that will benefit you. We’ll talk it through and share your price in your walkthrough."],
  ["Who counts as a client?", "Every active individual client in Amaea, so a couple counts as two. Archived, inactive and erased clients aren’t counted, so you only pay for the clients you actively look after."],
  ["How is Amaea different from AI suitability report checkers?", <>A report checker looks at one piece of advice and tells you whether it stands up. Amaea looks at every client on your books, all year: who is due a review, which documents are missing and what to fix first. Many firms will want both. <Link href="/open-book-compliance">See the difference</Link>.</>],
  ["How do you keep our data secure?", <>Your clients trust you with some of the most personal information they have, and we hold ourselves to the same standard. Everything is encrypted, in transit and at rest. Your firm’s data is walled off from every other firm’s, and only Amaea’s two founders can reach it. If a data breach ever affected your firm, you would hear from us within 48 hours. Full details are on our <Link href="/security">security page</Link>.</>],
  ["How do custom reports work on Pro?", "We build them with you. We’ll guide you through creating custom reports for your firm, choosing the sections, dates and notes you need. Once set up, they’re saved as reusable templates for your team, and every report stays a draft for your team to review."],
  ["What are the AI and document allowances?", "Your allowances depend on how many clients your firm has and on whether you choose Core or Pro. We confirm them in your walkthrough."],
  ["What can administrators and advisers see?", "Administrators and compliance officers see the whole firm’s work. Advisers see the clients assigned to them."],
  ["Are reminders sent by email?", "Not yet. On both plans, alerts for overdue work show inside Amaea."],
  ["Can I change plans as my firm grows?", "Yes. You can move between Core and Pro, and we review your price as your firm grows, agreed through your contract with a clear start date."],
  ["Am I tied into a long contract?", "No. There’s no multi-year lock-in. You pay monthly and can leave with 30 days’ notice. If you’d prefer, you can pay annually instead and save 20%."],
  ["What does onboarding look like?", "We go at the pace that suits your firm. First, we look at your records, team and systems together, then agree a timetable that gets everything set up properly, from your system connections to your client journeys. We’re with you throughout, so your team feels confident from day one."],
  ["What does the health score show?", "A quick, bird’s-eye view of how your firm is doing, whenever you want it. It brings your documents, reviews and findings together in one place, so you can see where things stand and where to look first. It’s there to guide your team, and your judgement always has the final say."],
  ["How does Amaea help with the RMAR?", "Amaea drafts your RMAR from your firm’s own data and gives you a CSV export. Because the return should represent your firm exactly, someone at your firm, whether that’s your compliance lead or another senior person, checks the draft before it’s submitted through RegData."],
  ["Do you work with networks and AR firms?", "Yes. We agree a tailored contract covering participating firms, permissions and services before onboarding."],
];

function Tick({ label }: { label?: string }) {
  return (
    <svg className="pp-tick" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth={label ? 2.6 : 2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
  );
}
const cell = (value: true | string) => value === true ? <Tick label="Included" />
  : value || <><span className="pp-none" aria-hidden="true" /><span className="sr-only">Not included</span></>;

export default function Page() {
  return (
    <div className="pp shell">
      <section className="page-intro"><span className="eyebrow">Pricing</span><h1>Plans and pricing</h1></section>
      <section className="pp-section" aria-labelledby="pp-included">
        <h2 className="eyebrow" id="pp-included">What’s included</h2>
        <div className="pp-included">{included.map(([title, text], index) => <div key={title}><span className="chapter-number">{`0${index + 1} /`}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
      </section>
      <div className="pp-plans">
        {[{ name: "Core", lead: "Whole-book tracking, reviews and evidence", features: core }, { name: "Pro", lead: "Everything in Core, plus", features: pro }].map(plan => (
          <section key={plan.name} className="pp-plan">
            <div className="pp-plan-heading"><h2>{plan.name}</h2><p>{plan.lead}</p></div>
            <ul>{plan.features.map(feature => <li key={feature}><Tick /><span>{feature}</span></li>)}</ul>
            <p className="pp-plan-foot">Priced to the size of your firm. Save 20% when you pay annually.</p>
          </section>
        ))}
      </div>
      <p className="pp-support">Amaea provides decision support; regulated advice and final compliance judgements remain with the firm’s authorised persons.</p>
      <div className="pp-section pp-price">
        <p>We want every firm to pay a price that’s fair for them. Your price is based on the size of your firm and on whether you choose Core or Pro, and we’ll share it with you in your walkthrough. Pay annually and you’ll save 20%.</p>
        <Link className="button" href="/register-interest">Register your interest</Link>
      </div>
      <section className="pp-section">
        <div className="pp-heading"><p className="eyebrow">Your time has a cost</p><h2>The work behind the spreadsheet</h2></div>
        <div className="pp-work">
          <div><h3>The jobs that repeat</h3><p>Logging fees, recording ATRs, matching files to the CRM. The same details get typed into several systems, and one small log can take about 1.5 hours a week.</p></div>
          <div><h3>The questions that don’t</h3><p>Which clients have documents missing? Questions like this can take days, because the answers sit in scanned files and folders.</p></div>
        </div>
        <p className="pp-ask">With Amaea, you just ask.</p>
      </section>
      <section className="pp-section" id="plan-comparison">
        <div className="pp-heading"><p className="eyebrow">Find your fit</p><h2>The differences that matter</h2></div>
        <div className="pp-table" tabIndex={0} role="region" aria-label="Plan comparison"><table>
          <caption className="sr-only">What Core and Pro include</caption>
          <thead><tr>{["Feature", "Core", "Pro"].map(name => <th key={name} scope="col">{name}</th>)}</tr></thead>
          <tbody>{comparison.map(([feature, ...cells]) => <tr key={feature}><th scope="row">{feature}</th>{cells.map((value, index) => <td key={index}>{cell(value)}</td>)}</tr>)}</tbody>
        </table></div>
      </section>
      <section className="pp-section" id="availability">
        <div className="pp-heading"><p className="eyebrow">Your existing systems</p><h2>Where each connection stands</h2></div>
        <div className="pp-connections">{connections.map(([name, status, text]) => <div key={name}><div><h3>{name}</h3><span>{status}</span></div><p>{text}</p></div>)}</div>
        <p className="pp-note">Verified client and suitability-review CSV imports can also support your setup.</p>
        <div className="pp-system">
          <div><h3>Don’t see your system?</h3><p>We want to connect to as many systems as we can, and your feedback decides what comes next. Please let us know which ones you use.</p></div>
          <Link className="button secondary" href="/contact">Tell us your system</Link>
        </div>
      </section>
      <section className="pp-section pp-faq">
        <div className="pp-heading"><p className="eyebrow">Common questions</p><h2>A little more clarity</h2></div>
        <div className="pp-questions">{questions.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}</div>
      </section>
      <ReferenceInteractions />
    </div>
  );
}
