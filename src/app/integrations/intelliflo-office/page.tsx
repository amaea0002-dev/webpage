import Link from "@/components/SiteLink";
import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Amaea for Intelliflo Office | Compliance software for IFAs", "Bring your clients across from Intelliflo Office and see every review, document and gap in one place. Whole-book compliance for UK IFAs.", "/integrations/intelliflo-office");

/* Says no more about the connection than the Features and Pricing pages do. Keep the three in step. */
export default function Page() {
  return <>
    <section className="page-intro shell">
      <span className="eyebrow">INTEGRATIONS</span><h1>Amaea for Intelliflo Office</h1>
      <p>Intelliflo Office runs your back office. Amaea works alongside it, and shows you where each client stands on compliance.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="comes-across">
      <h2 id="comes-across">What comes across</h2>
      <p>Your clients come straight across from Intelliflo Office, each with their adviser and status. There’s no second client list to type up.</p>
      <p>Amaea then puts their reviews, documents and findings in one place, for whole-book FCA compliance and Consumer Duty oversight.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="see">
      <h2 id="see">What you can see</h2>
      <ul className="compare-points">
        <li>Who is due a review, and who is overdue</li>
        <li>Which clients have documents missing</li>
        <li>Which findings to fix first, and the evidence behind each one</li>
        <li>Where the fee in your records doesn’t match the signed agreement, on the Pro plan</li>
      </ul>
    </section>
    <section className="ask-section shell" aria-labelledby="set-up">
      <h2 id="set-up">Setting it up</h2>
      <p>We set the connection up with you as part of onboarding, and it’s included in both plans. If your documents live in SharePoint, we connect that too.</p>
      <p className="compare-links"><Link href="/integrations/sharepoint">Amaea for SharePoint</Link><Link href="/pricing#availability">Where each connection stands</Link><Link href="/compare/amaea-vs-intelliflo-iq">Amaea and intelliflo IQ</Link></p>
    </section>
    <p className="ask-note shell">Amaea provides decision support; regulated advice and final compliance judgements remain with the firm’s authorised persons. Intelliflo is its owner’s trade mark, and Amaea isn’t endorsed by it.</p>
    <ReferenceInteractions />
  </>;
}
