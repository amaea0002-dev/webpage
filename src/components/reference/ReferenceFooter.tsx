import Link from "next/link";
import { COMPARISONS } from "@/lib/comparisons";
import BrandMark from "./BrandMark";
/* Approved 30 September mockup, adapted to React. */

export default function ReferenceFooter() {
  return (
    <footer>
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-identity">
            <Link href="/" aria-label="Amaea home">
              <BrandMark className="footer-mark" />
            </Link>
            <p>
              {"Your peace of mind."}
              <br />
              {"Every client. Every review. Every document."}
            </p>
          </div>
          <div>
            <h2>{"Integrations"}</h2>
            <Link href="/features#chapter-7">{"Intelliflo"}</Link>
            <Link href="/features#chapter-7">{"SharePoint"}</Link>
            <Link href="/features#chapter-7">{"Import documents"}</Link>
          </div>
          <div>
            <h2>{"Compliance capabilities"}</h2>
            <Link href="/features#chapter-1">{"Client journeys"}</Link>
            <Link href="/features#suitability-reviews">{"Suitability Reviews"}</Link>
            <Link href="/features#chapter-4">{"Consumer Duty"}</Link>
            <Link href="/features#chapter-6">{"RMAR & reports"}</Link>
          </div>
          <div>
            <h2>{"Trust & Security"}</h2>
            <Link href="/security">{"Security & encryption"}</Link>
            <Link href="/privacy">{"GDPR & data protection"}</Link>
            <Link href="/sub-processors">{"Sub-processors"}</Link>
            <Link href="/security#hosting">{"Hosting & data residency"}</Link>
          </div>
          <div>
            <h2>{"Company & legal"}</h2>
            <Link href="/about">{"Our story"}</Link>
            <Link href="/contact">{"Contact"}</Link>
            <Link href="/register-interest">{"Register your interest"}</Link>
            <Link href="/privacy">{"Privacy"}</Link>
            <Link href="/terms">{"Terms of service"}</Link>
            <Link href="/cookies">{"Cookies"}</Link>
            <Link href="/cookies#cookie-settings">{"Cookie settings"}</Link>
          </div>
        </div>
        <nav className="footer-compare" aria-label="Compare">
          <h2>{"Compare"}</h2>
          <Link href="/open-book-compliance">{"Open-book compliance"}</Link>
          {COMPARISONS.map(({ slug, name }) => <Link key={slug} href={`/compare/${slug}`}>{`Amaea vs ${name}`}</Link>)}
          <Link href="/integrations/intelliflo-office">{"Amaea for Intelliflo Office"}</Link>
          <Link href="/integrations/sharepoint">{"Amaea for SharePoint"}</Link>
        </nav>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Amaea</span>
        </div>
      </div>
    </footer>
  );
}
