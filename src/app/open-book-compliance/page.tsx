import Link from "@/components/SiteLink";
import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
import { COMPARISONS } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Open-book vs point-in-time compliance for IFAs | Amaea", "Point-in-time tools check a piece of advice. Open-book compliance looks at every client, all year. What each one does, and when you need both.", "/open-book-compliance");

const differences = [
  ["The question it answers", "Is this advice sound, and is this file complete?", "Which of our clients need something from us?"],
  ["What it looks at", "One case at a time, even when it checks every case", "Every client on your books, including those with no new advice"],
  ["When it helps most", "Before or just after advice goes out", "All year, between one piece of advice and the next"],
  ["What it finds", "Missing reasons, unclear wording, documents that disagree", "Overdue reviews, missing documents, unsigned agreements, fees that don’t match"],
  ["What you get", "A result for that case", "A view of the whole firm, and the reports that come from it"],
];

// Each line comes from the company's own pages, read on 2 January 2027. See docs/COMPARISON-SOURCES.md.
const tools: [string, string, string?][] = [
  ["Amaea", "Clients, reviews, documents and reports across the firm"],
  ["AdvisoryAI (Colin)", "Meeting notes, suitability reports and file checks", "amaea-vs-advisoryai"],
  ["Aveni", "Checks whole advice cases and customer conversations", "amaea-vs-aveni"],
  ["Model Office", "Scores the firm against FCA rules, and reviews files", "amaea-vs-model-office"],
  ["intelliflo IQ", "AI assistants inside the intelliflo office back office", "amaea-vs-intelliflo-iq"],
  ["Fintel (Simplybiz and threesixty)", "Compliance support, file reviews and an online compliance hub", "amaea-vs-fintel"],
  ["Templi", "Writes and checks suitability reports"],
  ["Saturn", "Meeting notes, reports and workflows"],
];
const linked = new Set(COMPARISONS.map(({ slug }) => slug));

export default function Page() {
  return <>
    <section className="page-intro shell">
      <span className="eyebrow">COMPLIANCE, EXPLAINED</span><h1>Open-book and point-in-time compliance</h1>
      <p>Some compliance tools check a piece of advice. Others look after the whole client book. Both are useful, and they answer different questions.</p>
      <p>Amaea is the second kind: whole-book FCA compliance and Consumer Duty oversight for UK IFAs.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="point-in-time">
      <h2 id="point-in-time">What is a point-in-time check?</h2>
      <p>It looks at one piece of advice and asks whether it stands up. Is the reason for the recommendation clear? Does the fact find match the report? Is anything missing?</p>
      <p>AI has made these checks much faster, and some tools now check every case instead of a sample. But each result is still about that case, on the day it was checked.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="open-book">
      <h2 id="open-book">What is open-book compliance?</h2>
      <p>It keeps the whole client book open. A report can be perfect on the day it’s sent, and a year later the review is overdue, the agreement was never signed or the fee in your records no longer matches the one the client agreed.</p>
      <p>Nobody gave bad advice. The gap opened afterwards, and checking the report again wouldn’t find it. You have to look at the client.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="differences">
      <h2 id="differences">The differences that matter</h2>
      <table className="provider-table compare-table">
        <caption className="sr-only">Point-in-time checks compared with open-book compliance</caption>
        <thead><tr><td /><th scope="col">Point-in-time check</th><th scope="col">Open-book compliance</th></tr></thead>
        <tbody>{differences.map(([question, point, open]) => <tr key={question}><th scope="row">{question}</th><td data-label="Point-in-time check">{point}</td><td data-label="Open-book compliance">{open}</td></tr>)}</tbody>
      </table>
    </section>
    <section className="ask-section shell" aria-labelledby="how-amaea">
      <h2 id="how-amaea">How Amaea keeps the book open</h2>
      <p>Amaea brings your clients across from your CRM and their documents from SharePoint. Then it shows you, for the whole firm:</p>
      <ul className="compare-points">
        <li>which reviews are due or overdue</li>
        <li>which clients have documents missing</li>
        <li>which clients your team has marked as vulnerable</li>
        <li>which fees don’t match the signed agreement, on the Pro plan</li>
        <li>what to fix first, with the evidence behind it</li>
      </ul>
      <p>It also drafts your RMAR, Consumer Duty and board reports from the same records. Your team checks everything and signs it off.</p>
      <p className="compare-links"><Link href="/features">See how Amaea works</Link><Link href="/integrations/intelliflo-office">Amaea for Intelliflo Office</Link><Link href="/integrations/sharepoint">Amaea for SharePoint</Link></p>
    </section>
    <section className="ask-section shell" aria-labelledby="both">
      <h2 id="both">Do you need both?</h2>
      <p>Many firms will. A checker helps you send good advice. Open-book compliance helps you keep the promises that come with it, for every client, for as long as they’re with you.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="tools">
      <h2 id="tools">Who does what</h2>
      <p>A quick guide to some of the tools UK advice firms look at. Each description comes from the company’s own website, read on 2 January 2027.</p>
      <table className="provider-table compare-table">
        <caption className="sr-only">Compliance and advice tools and their main job</caption>
        <thead><tr><th scope="col">Name</th><th scope="col">Main job</th></tr></thead>
        <tbody>{tools.map(([name, job, slug]) => <tr key={name}><th scope="row">{slug && linked.has(slug) ? <Link href={`/compare/${slug}`}>{name}</Link> : name}</th><td data-label="Main job">{job}</td></tr>)}</tbody>
      </table>
    </section>
    <p className="ask-note shell">Amaea provides decision support; regulated advice and final compliance judgements remain with the firm’s authorised persons. Other names are their owners’ trade marks, and Amaea isn’t endorsed by them.</p>
    <ReferenceInteractions />
  </>;
}
