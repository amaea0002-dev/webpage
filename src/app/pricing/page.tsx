import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Amaea pricing | A plan for your firm", "Compare Amaea plans, client allowances and integrations. Professional starts at £1,599 per month.", "/pricing");

const plans = [
  { name: "Professional", label: "Growing practices · Most popular", price: 1599,
    description: "Bring your client evidence, compliance questions and report drafts together. A fuller workspace for the typical financial advice firm.",
    features: ["Up to 600 active individuals", "Client journeys, reviews and document evidence", "Amaea AI, with links to its sources", "Consumer Duty and vulnerability assessments", "Configurable board-report drafts", "RMAR working drafts and CSV exports", "Unlimited report drafts"] },
  { name: "Scale", label: "Established firms", price: 2199,
    description: "For a growing client book and a compliance team that needs flexible reporting. Reuse your templates and bring more evidence into each pack.",
    features: ["Up to 1,000 active individuals", "Everything in Professional", "Configurable board and evidence packs", "Reusable custom report templates", "Choose the evidence sections your report needs", "Onboarding and training planned with your firm"] },
  { name: "Enterprise", label: "Networks + groups", price: null,
    description: "Built around your network, policies and systems. Each firm chooses what it shares with the group or principal.",
    features: ["Unlimited active individuals, with capacity agreed at onboarding", "Everything in Scale", "Shared overview of participating firms, with their permission", "AI using your approved firm policies", "Scoped API access", "Bespoke integrations and reports, quoted separately", "Custom contracts and volume pricing"] },
];
const comparison = [
  ["Active individuals", "600", "1,000", "Unlimited", "300"],
  ["Logins", "Unlimited", "Unlimited", "Unlimited", "Unlimited"],
  ["Client journeys, reviews and document evidence", "Included", "Included", "Included", "Included"],
  ["Health dashboard and in-app alerts", "Included", "Included", "Included", "Included"],
  ["Standard evidence exports", "Included", "Included", "Included", "Included"],
  ["Amaea AI, Consumer Duty and vulnerability assessments", "Included", "Included", "Included", "Not included"],
  ["RMAR working drafts", "Included", "Included", "Included", "Not included"],
  ["Report drafts", "Unlimited", "Unlimited", "Unlimited", "Standard reports"],
  ["Configurable board-report drafts", "Included", "Included", "Included", "Not included"],
  ["Reusable custom report templates", "Not included", "Included", "Included", "Not included"],
  ["Firm-policy context, shared group overview and scoped API", "Not included", "Not included", "Agreed scope", "Not included"],
];
const questions = [
  ["How does client-based pricing work?", "Your allowance counts active individuals, not households. A couple counts as two clients, even when their evidence is held together. Archived, inactive and erased clients do not count. We’ll go through your numbers with you during onboarding."],
  ["What is the difference between Professional and Scale reports?", "With Professional and above you can shape each board report: pick the sections and the period, add your own notes and sign it off. Scale lets you save your layouts as templates and use them again, with larger client and AI allowances."],
  ["What does unlimited reporting include?", "With Professional and above you can create as many reports as you like each month. AI questions and document reading have their own monthly allowances."],
  ["What are the AI and document-processing allowances?", "Professional includes 1,500 AI questions and 1,500 documents read a month. Scale includes 3,500 of each. Essentials has no AI assistant and includes 500 documents read a month. Enterprise is agreed in your contract."],
  ["Can I submit the RMAR export directly to the regulator?", "No. Amaea gives you a working draft and a CSV export to check, and you submit the return yourself."],
  ["What is the shared group overview?", "For a network, Appointed Representative group or group of firms, it brings summaries from each firm into one view. Each firm chooses what to share, such as client counts, overdue reviews or health scores. It doesn’t open up individual client files."],
  ["How does Enterprise AI use our policies?", "Amaea AI reads the policies you’ve approved alongside its FCA sources, so answers take your own rules into account. We don’t train a separate AI model on your data to do it."],
  ["What can administrators and advisers see?", "Administrators and compliance officers oversee the firm. Advisers see their own clients and their own work. We’ll set up the logins with you."],
  ["Are reminders sent by email?", "Not yet. Alerts and deadlines show inside Amaea."],
  ["Can I change plans as my firm grows?", "Yes. Tell us when you’re ready and we’ll agree a start date with you."],
  ["How long does onboarding take?", "It depends on your client data, your team and the systems you use. We’ll look at those with you and agree a timetable before you start."],
  ["What does the health score measure?", "It brings your documents, reviews and findings into one number, so you can see where to look first. It’s a guide for your team, not a compliance certificate."],
  ["Do you offer discounts for networks or AR firms?", "Yes, we can put together volume pricing for your network or Appointed Representative group."],
];

export default function Page() {
  return <>
    <section className="page-intro shell">
      <span className="eyebrow">PRICING</span><h1>What it costs.</h1>
      <p><strong>Professional is £1,599 a month, for up to 600 active individuals.</strong><br />No setup fee. Unlimited logins. Choose the plan that fits your firm and we’ll help you get set up.</p>
      <div className="billing-toggle" aria-label="Billing period"><button data-billing="monthly" className="selected" aria-pressed="true">Monthly</button><button data-billing="annual" aria-pressed="false">Annual <span>2 months free</span></button></div>
    </section>
    <section className="plan-grid primary-plans shell pricing-public-plans" aria-label="Professional, Scale and Enterprise plans">
      {plans.map(plan => <article key={plan.name} className={`plan ${plan.name === "Professional" ? "popular" : ""}`}>
        <span className="eyebrow">{plan.label}</span><h2>{plan.name}</h2>
        <div className="plan-price">{plan.price ? <><span className="price-number" data-monthly={plan.price}>£{plan.price.toLocaleString("en-GB")}</span><span className="price-unit"> / month, </span><small className="billing-note">billed monthly</small></> : <><span className="price-number custom">Custom pricing</span><small>tailored to your network</small></>}</div>
        <p>{plan.description}</p><ul>{plan.features.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
        <a className={`button ${plan.name === "Professional" ? "" : "secondary"}`} href={plan.name === "Enterprise" ? "/contact" : "/register-interest"}>{plan.name === "Enterprise" ? "Discuss your firm" : "Register your interest"}</a>
      </article>)}
    </section>
    <p className="pricing-scope-note shell">Amaea AI is decision support for qualified compliance staff, not regulated advice. Verify before acting. <a href="#availability">See which systems connect to Amaea</a>.</p>
    <section className="essentials-option shell" aria-label="A core compliance option"><details><summary>Need core compliance only? Explore Essentials.</summary><article className="plan">
      <span className="eyebrow">Solo + small firms</span><h2>Essentials</h2>
      <div className="plan-price"><span className="price-number" data-monthly="699">£699</span><span className="price-unit"> / month, </span><small className="billing-note">billed monthly</small></div>
      <p>A clearer record of your clients, reviews and documents, with the evidence together and outstanding work easy to find.</p>
      <ul>{["Up to 300 active individuals", "Client journeys and milestone document checklists", "Annual-review tracking and overdue work", "Health dashboard and in-app alerts", "Audit trail and agreed retention policy", "Evidence exports, printable to PDF"].map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}<li className="excluded"><span aria-hidden="true">✕</span>AI assistant, Consumer Duty assessments and RMAR drafts</li></ul>
      <a className="underlined" href="#plan-comparison">Compare the plans</a>
    </article></details></section>
    <section className="perspective work-cost shell">
      <span className="eyebrow">YOUR TIME HAS A COST.</span><h2>The work behind the spreadsheet.</h2>
      <div className="work-cost-grid">
        <article><h3>The jobs that repeat</h3><p>Every piece of work ends with a check. Was the fee logged? Was the ATR recorded? Does the file match the CRM? Then the same details get typed into a second or third place, because the systems don&apos;t talk to each other. One small log takes 1.5 hours a week. A firm has several of them, and someone has to remember they exist.</p></article>
        <article><h3>The questions that don&apos;t</h3><p>Then someone asks a real, valid, business question. How many agreements were signed this month? Who are our high earners and what is their FUM? The answer is in there somewhere, usually inside a scanned fact find, in a folder, under a name spelled two different ways. Finding it means opening files one by one. Days, not minutes.</p></article>
      </div><p className="ask-amaea">With Amaea, you just ask.</p>
    </section>
    <section className="comparison shell pricing-overview" id="plan-comparison">
      <span className="eyebrow">FIND YOUR FIT</span><h2>The differences that matter.</h2><p className="micro">Every plan includes an audit trail and retention controls.</p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Scrollable plan comparison"><table><caption className="sr-only">Amaea plan comparison</caption><thead><tr>{["Feature", "Professional", "Scale", "Enterprise", "Essentials"].map(name => <th key={name} scope="col">{name}</th>)}</tr><tr><td></td><td data-table-price="1599">£1,599/mo</td><td data-table-price="2199">£2,199/mo</td><td>Custom</td><td data-table-price="699">£699/mo</td></tr></thead><tbody>{comparison.map(([feature,...cells]) => <tr key={feature}><th scope="row">{feature}</th>{cells.map((cell,index) => <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div>
      <p className="pricing-overview-note">Not sure which plan fits? Tell us about your firm and we’ll help you choose.</p>
    </section>
    <section className="integration-availability shell" id="availability" aria-labelledby="availability-title">
      <div className="availability-intro"><span className="eyebrow">YOUR EXISTING SYSTEMS</span><h2 id="availability-title">Where each connection stands.</h2><p>Tell us what your firm uses and we’ll plan the setup with you.</p></div>
      <div className="availability-grid">
        <article className="availability-card"><span className="availability-status">Set up with you</span><h3>SharePoint</h3><p>For Professional and above. You choose the folders Amaea uses, and we set up and test the connection with you during onboarding.</p></article>
        <article className="availability-card"><span className="availability-status">Coming next</span><h3>Intelliflo</h3><p>For Professional and above. We’re arranging access with Intelliflo now.</p></article>
      </div>
      <div className="availability-roadmap" aria-label="Planned connections"><div><strong>Salesforce</strong><span>Planned · Professional and above</span></div><div><strong>Curo</strong><span>Planned · Professional and above</span></div><div><strong>Assureweb</strong><span>Planned · Professional and above</span></div></div>
      <p className="micro">No connection? Import your clients and annual reviews from a spreadsheet.</p>
    </section>
    <section className="faq shell"><span className="eyebrow">COMMON QUESTIONS</span><h2>A little more clarity.</h2>{questions.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <ReferenceInteractions />
  </>;
}
