import Link from "@/components/SiteLink";
import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Amaea pricing | Core and Pro plans", "Two plans, Core and Pro. Amaea is priced by the number of clients your firm looks after, with unlimited logins and no implementation fee.", "/pricing");

const included = [
  ["No implementation fee.", "Setting your firm up is part of the price."],
  ["Priced by firm.", "You pay by the number of clients you look after, not by the number of logins."],
  ["One tool.", "Clients, reviews, documents, findings and report drafts sit in one place."],
];
const plans = [
  { name: "Core", description: "Everything your team needs to see where each client stands and what to do next.", lead: "Core includes",
    features: ["Dashboards and a health score", "Client journeys", "Document reading and filing, set up with your firm during onboarding", "Findings, with the most serious first", "Standard report drafts for RMAR, Consumer Duty and vulnerability, with a monthly allowance", "Amaea AI, with a monthly allowance", "In-app alerts and a firm calendar", "FCA updates", "An audit trail", "Unlimited logins"] },
  { name: "Pro", description: "For firms that want reports built their own way, and an assistant that knows their policies.", lead: "Everything in Core, plus",
    features: ["Custom board reports: choose the sections, the dates and your own notes", "Unlimited report drafts", "Reusable report templates", "A larger monthly allowance for Amaea AI", "Your firm’s own policies used in Amaea AI answers", "Custom integrations, by agreement"] },
];
const comparison = [
  ["Logins", "Unlimited", "Unlimited"],
  ["Dashboards and health score", "Included", "Included"],
  ["Client journeys", "Included", "Included"],
  ["Document reading and filing", "Included", "Included"],
  ["Findings, most serious first", "Included", "Included"],
  ["In-app alerts and firm calendar", "Included", "Included"],
  ["FCA updates", "Included", "Included"],
  ["Audit trail", "Included", "Included"],
  ["RMAR, Consumer Duty and vulnerability report drafts", "Monthly allowance", "Unlimited"],
  ["Amaea AI", "Monthly allowance", "Larger monthly allowance"],
  ["Custom board reports", "Not included", "Included"],
  ["Reusable report templates", "Not included", "Included"],
  ["Your firm’s policies in Amaea AI", "Not included", "Included"],
  ["Custom integrations", "Not included", "By agreement"],
];
const questions: [string, React.ReactNode][] = [
  ["How is the price set?", "It depends on how many clients your firm looks after and whether you choose Core or Pro. We share your price in the walkthrough. Paying annually costs 20% less than paying monthly."],
  ["Who counts as a client?", "We count people, not households, so a couple is two clients. Archived, inactive and erased clients don’t count."],
  ["How do you keep our data secure?", <>Access checks and database rules keep each firm’s records separate, and each person sees what their role allows. Our <Link href="/security">security page</Link> explains this, along with the providers we use and how to report a concern.</>],
  ["What are custom reports on Pro?", "You choose which sections go into a board report, set the dates and add your own notes. You can save the layout as a template and use it again. The sections come from a set list, and every report is a draft for your team to review."],
  ["How much AI and document reading is included?", "Each plan has a monthly allowance, and Pro’s Amaea AI allowance is larger. We’ll confirm the numbers for your firm in the walkthrough."],
  ["What can administrators and advisers see?", "Administrators and compliance officers see the whole firm. Advisers see the clients assigned to them."],
  ["Do you send email reminders?", "Not at the moment. Alerts appear inside Amaea."],
  ["Can we change plans?", "Yes. Tell us what has changed and we’ll agree the new plan and a start date with you."],
  ["How long is the contract?", "Monthly, with 30 days’ notice and no multi-year lock-in. Your agreement sets out the full terms."],
  ["How long does onboarding take?", "It depends on your records, your team and the systems you use. We’ll agree a timetable with you before you start."],
  ["What does the health score mean?", "It brings together your recorded documents, reviews and open findings to show where to look first. It’s a guide, not a certificate of compliance."],
  ["Does Amaea submit our RMAR?", "No. Amaea prepares a working draft. Your team checks it and submits the return through RegData."],
  ["Do you work with networks and AR firms?", <>Yes. Every group is set up differently, so <Link href="/contact">talk to us</Link> about which firms would use Amaea and what each should be able to see.</>],
];

export default function Page() {
  return <>
    <section className="page-intro shell">
      <span className="eyebrow">PRICING</span><h1>Plans and pricing</h1>
      <h2 className="pricing-included-title">What’s included</h2>
      <ul className="pricing-included">{included.map(([title, text]) => <li key={title}><strong>{title}</strong> {text}</li>)}</ul>
    </section>
    <section className="plan-grid shell" aria-label="Core and Pro plans">
      {plans.map(plan => <article key={plan.name} className="plan">
        <h2>{plan.name}</h2><p>{plan.description}</p><h3>{plan.lead}</h3>
        <ul>{plan.features.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
      </article>)}
    </section>
    <p className="pricing-scope-note shell">Amaea provides decision support; regulated advice and final compliance judgements remain with the firm’s authorised persons.</p>
    <section className="price-panel shell" aria-labelledby="price-panel-title"><div>
      <h2 id="price-panel-title">What will it cost?</h2>
      <p>The price depends on the size of your firm and whether you choose Core or Pro. We’ll share it with you in the walkthrough. It’s 20% less if you pay annually.</p>
    </div><Link className="button" href="/register-interest">Register your interest</Link></section>
    <section className="perspective work-cost shell">
      <span className="eyebrow">YOUR TIME HAS A COST.</span><h2>The work behind the spreadsheet.</h2>
      <div className="work-cost-grid">
        <article><h3>The jobs that repeat</h3><p>Every piece of work ends with a check. Then the same details get typed into a second or third place, because the systems don’t talk to each other.</p></article>
        <article><h3>The questions that don’t</h3><p>Which clients have overdue reviews? Who has documents missing? The answer is in there somewhere, and finding it means opening files one by one.</p></article>
      </div><p className="ask-amaea">With Amaea, you just ask.</p>
    </section>
    <section className="comparison shell pricing-overview" id="plan-comparison">
      <span className="eyebrow">FIND YOUR FIT</span><h2>Core and Pro, side by side.</h2>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Plan comparison"><table><caption className="sr-only">What Core and Pro include</caption><thead><tr>{["Feature", "Core", "Pro"].map(name => <th key={name} scope="col">{name}</th>)}</tr></thead><tbody>{comparison.map(([feature, ...cells]) => <tr key={feature}><th scope="row">{feature}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div>
    </section>
    <section className="integration-availability shell" id="availability" aria-labelledby="availability-title">
      <div className="availability-intro"><span className="eyebrow">YOUR EXISTING SYSTEMS</span><h2 id="availability-title">Where each connection stands.</h2><p>You can start by importing your clients and annual reviews from a CSV file. We’ll talk through any connections your firm needs in the walkthrough.</p></div>
      <div className="availability-grid">
        <article className="availability-card"><span className="availability-status">Setup by agreement</span><h3>SharePoint</h3><p>We agree the library, the permissions and how documents are handled with your firm, then test the connection before any documents are read.</p></article>
        <article className="availability-card"><span className="availability-status">Awaiting provider access</span><h3>Intelliflo</h3><p>We’re still arranging access with Intelliflo and checking how client details match up, so we can’t offer a live connection yet.</p></article>
      </div>
      <div className="availability-roadmap" aria-label="Planned connections">{["Salesforce", "Curo", "Assureweb"].map(name => <div key={name}><strong>{name}</strong><span>Planned, with no confirmed date</span></div>)}</div>
      <div className="price-panel availability-ask"><div><h3>Don’t see your system?</h3><p>Tell us what your firm uses and we’ll let you know what’s possible.</p></div><Link className="button secondary" href="/contact">Contact us</Link></div>
    </section>
    <section className="faq shell"><span className="eyebrow">COMMON QUESTIONS</span><h2>A little more clarity.</h2>{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <ReferenceInteractions />
  </>;
}
