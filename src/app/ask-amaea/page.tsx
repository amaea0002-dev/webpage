import Link from "@/components/SiteLink";
import ProductScreenshot from "@/components/reference/ProductScreenshot";
import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Ask Amaea | Ask a question of the whole firm", "Ask which clients have overdue reviews, missing documents or need attention first, and get the full list with a link to each record.", "/ask-amaea");

// Each question works word for word in the app today. Check the app before adding one.
const questions = [
  ["Which clients have overdue reviews?", "You can narrow it to one adviser or a range of dates."],
  ["Show reviews due this month", "Every review due this month, including any your team has already done."],
  ["Which clients have missing documents?", "Checked against a standard list of seven documents, once your firm’s documents are in Amaea."],
  ["Which clients have a fee mismatch?", "Compares the fee in each client’s latest signed agreement with the fee in the client file you last imported. It also tells you how many clients couldn’t be compared, and why."],
  ["Which client agreements are unsigned?", "The ones your team has confirmed are unsigned, plus any with no signature details. It can’t tell if a signature page is missing from the file."],
  ["Where is our Consumer Duty evidence?", "Shows which clients have evidence in each outcome area and where the gaps are, from the outcome assessments your team has completed."],
  ["Which clients are vulnerable?", "The clients your team has recorded as vulnerable. Amaea doesn’t make that decision for you."],
  ["What is our health score?", "For administrators and compliance officers. It shows what makes up the score, too."],
  ["How many active clients do we have?", "Ask for the number or the full list."],
  ["What should we work on first?", "The clients who need attention, in order of priority."],
];
const columns = ["Client reference", "First name", "Last name", "Household", "Adviser", "Client record status", "Status", "Open flags", "Overdue reviews", "Next review due", "Matching records in answer"];

export default function Page() {
  return <>
    <section className="page-intro shell">
      <span className="eyebrow">ASK AMAEA</span><h1>Ask a question of the whole firm.</h1>
      <p>Most compliance questions are really questions about every client at once. Today, answering them means opening files one by one.</p>
      <p>With Amaea, you type the question. It looks across the records your firm keeps in Amaea and gives you the current number, or the full list of clients. If it isn’t sure which records you mean, it asks.</p>
    </section>
    <figure className="ask-proof shell"><ProductScreenshot screen="assistant" sizes="(max-width: 1280px) 92vw, 1280px" /><figcaption>A question and its answer in Amaea, using made-up clients</figcaption></figure>
    <section className="ask-section shell" aria-labelledby="ask-questions">
      <h2 id="ask-questions">Questions your team can ask</h2>
      <p>Administrators and compliance officers get answers about the whole firm. Advisers get answers about the clients assigned to them.</p>
      <dl className="ask-questions">{questions.map(([question, note]) => <div key={question}><dt>{question}</dt><dd>{note}</dd></div>)}</dl>
    </section>
    <section className="ask-section shell" aria-labelledby="ask-source">
      <h2 id="ask-source">When the system isn’t the source</h2>
      <p>A back-office system holds what someone typed in. The client file holds what was agreed. When the two don’t match, it’s the file you need to see.</p>
      <p>Amaea compares the fee in the signed agreement with the fee in your client file, and shows you both where they differ. We set up document reading with your firm during onboarding. Your team checks any details Amaea isn’t sure of, and every fee read from a scan.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="ask-working">
      <h2 id="ask-working">Every answer shows its working</h2>
      <p>Answers about your firm come from your records and show when they were checked. Each client or document in a list links to its own record. In the fee, signature and Consumer Duty lists, there’s also a link to the page of the PDF where Amaea knows it. Answers about the rules link to the FCA sources they use.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="ask-export">
      <h2 id="ask-export">Export the full list</h2>
      <p>Download a list of clients as a CSV file and open it in your spreadsheet. You get one row per client, for everyone in the answer, not just the page you’re looking at. It works for active clients, reviews, missing documents and the clients to work on first.</p>
      <p>Fee mismatches, unsigned agreements and Consumer Duty evidence download as an Excel file.</p>
      <h3>What’s in the CSV file</h3>
      <ul className="ask-columns">{columns.map(column => <li key={column}>{column}</li>)}</ul>
    </section>
    <p className="ask-note shell">Amaea provides decision support; regulated advice and final compliance judgements remain with the firm’s authorised persons. <Link href="/security">How we handle your data</Link></p>
    <ReferenceInteractions />
  </>;
}
