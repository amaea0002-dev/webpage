import Link from "@/components/SiteLink";
import ProductScreenshot from "@/components/reference/ProductScreenshot";
import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Ask Amaea | Ask a question of the whole firm", "Ask which fees don’t match, which agreements are unsigned or who is overdue a review, and get the answer with the evidence behind it.", "/ask-amaea");

// Each question works word for word in the app today. Check the app before adding one.
const questions = [
  ["Which clients have a fee mismatch?", "See the signed fee next to the fee on record, client by client. Part of Pro."],
  ["Which client agreements are unsigned?", "Find the agreements with no signature on record, before anyone else does."],
  ["Where is our Consumer Duty evidence?", "See which clients have evidence for each outcome and where the gaps are, from your completed assessments."],
  ["Which clients have overdue reviews?", "The full list, for the whole firm or just one adviser."],
  ["Show reviews due this month", "Everything due this month, done or still to do."],
  ["Which clients have missing documents?", "Every client checked against the same seven key documents."],
  ["Which clients are vulnerable?", "Everyone your team has marked as vulnerable, in one list."],
  ["What should we work on first?", "The clients who need attention most, in order."],
  ["What is our health score?", "Your firm’s score, and what makes it up."],
  ["How many active clients do we have?", "The number, or every name behind it."],
];

export default function Page() {
  return <>
    <section className="page-intro shell">
      <span className="eyebrow">ASK AMAEA</span><h1>Ask a question of the whole firm.</h1>
      <p>Most compliance questions are really questions about every client at once. Whose fee doesn’t match their agreement? Who is overdue a review? Today, answering them means opening files one by one.</p>
      <p>With Amaea, you just ask. You get the answer for every client, with the evidence behind it.</p>
    </section>
    <figure className="ask-proof shell"><ProductScreenshot screen="ask" sizes="(max-width: 1280px) 92vw, 1280px" /><figcaption>A real answer in Amaea, with made-up clients</figcaption></figure>
    <section className="ask-section shell" aria-labelledby="ask-questions">
      <h2 id="ask-questions">Questions your team can ask</h2>
      <p>Ask in plain English, the way you’d ask a colleague. Your compliance team sees the whole firm, and advisers see their own clients.</p>
      <dl className="ask-questions">{questions.map(([question, note]) => <div key={question}><dt>{question}</dt><dd>{note}</dd></div>)}</dl>
    </section>
    <section className="ask-section shell" aria-labelledby="ask-source">
      <h2 id="ask-source">When the system isn’t the source</h2>
      <p>Back-office systems hold what someone typed in. The client file holds what was agreed. When the two differ, a regulator may ask which one is right.</p>
      <p>Amaea puts the fee in each client’s latest signed agreement next to the fee in the client list you last imported, so you find the gaps first. If some clients can’t be compared, it tells you how many and why. Your team confirms anything Amaea isn’t sure of, and every fee read from a scan. We set up document reading with you during onboarding.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="ask-working">
      <h2 id="ask-working">Every answer shows its working</h2>
      <p>Each result links to the client or document it came from. For fees, signatures and Consumer Duty, there’s a link to the page of the PDF too, where Amaea knows it. Your team checks the source and decides what to do.</p>
      <p>Ask about the rules, and you’ll see the FCA sources behind the answer.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="ask-export">
      <h2 id="ask-export">Export the full list</h2>
      <p>Take the whole list with you, ready for your own review or a board pack. Fee, signature and Consumer Duty answers download as Excel files. Clients, reviews, missing documents and your priority list download as a CSV, which opens in Excel too.</p>
    </section>
    <p className="ask-note shell">Amaea provides decision support; regulated advice and final compliance judgements remain with the firm’s authorised persons. <Link href="/security">How we handle your data</Link></p>
    <ReferenceInteractions />
  </>;
}
