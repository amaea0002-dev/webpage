import Link from "@/components/SiteLink";
import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Amaea for SharePoint | Compliance software for IFAs", "Your client files stay in SharePoint. Amaea matches them to your clients and shows you what’s missing, for every client in the firm.", "/integrations/sharepoint");

/* Says no more about the connection than the Features and Pricing pages do. Keep the three in step. */
export default function Page() {
  return <>
    <section className="page-intro shell">
      <span className="eyebrow">INTEGRATIONS</span><h1>Amaea for SharePoint</h1>
      <p>The evidence is usually there. It’s in a folder, inside another folder, with a name someone chose four years ago. Amaea helps you find it.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="how">
      <h2 id="how">How it works</h2>
      <p>Amaea reads your client files straight from your SharePoint library, with permissions we agree with you at setup.</p>
      <p>Once your firm approves it, Amaea AI reads the documents, from suitability reports to fact finds, and matches each one to a client. Your team checks the match.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="see">
      <h2 id="see">What you can see</h2>
      <ul className="compare-points">
        <li>Which clients have documents missing</li>
        <li>Which client agreements have no signature on record</li>
        <li>The document behind an answer or a finding</li>
      </ul>
      <p>It’s the evidence side of whole-book FCA compliance and Consumer Duty oversight: every client, not a sample.</p>
    </section>
    <section className="ask-section shell" aria-labelledby="set-up">
      <h2 id="set-up">Setting it up</h2>
      <p>We set the connection up with you as part of onboarding, and it’s included in both plans. If you use Intelliflo Office, we can bring your clients across from there.</p>
      <p className="compare-links"><Link href="/integrations/intelliflo-office">Amaea for Intelliflo Office</Link><Link href="/pricing#availability">Where each connection stands</Link><Link href="/security">How we look after your clients’ data</Link></p>
    </section>
    <p className="ask-note shell">Amaea provides decision support; regulated advice and final compliance judgements remain with the firm’s authorised persons. SharePoint is a Microsoft trade mark, and Amaea isn’t endorsed by Microsoft.</p>
    <ReferenceInteractions />
  </>;
}
