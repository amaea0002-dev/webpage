import ProductScreenshot from "./ProductScreenshot";
/* Approved 30 September mockup, adapted to React. */

export default function FeatureChapters() {
  return (
    <section
      className="feature-chapters"
      id="features"
      aria-label="Seven ways Amaea supports your firm"
    >
      <p className="product-preview-note shell">Screenshots show the current app with fictional records.</p>
      <article className="chapter shell" id="chapter-1">
        <div className="chapter-copy">
          <span className="chapter-number">{"01 /"}</span>
          <h2>{"See every client's journey"}</h2>
          <p>
            {
              "Start with each piece of work you do for your client. Amaea brings documents, reviews and recorded evidence into one client journey. See outstanding work, follow the source and record your team’s judgement, with regulatory references for qualified review."
            }
          </p>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="journey" />
          <figcaption>Client journey · staged work and source review</figcaption>
        </figure>
      </article>
      <article className="chapter shell" id="chapter-2">
        <div className="chapter-copy">
          <span className="chapter-number">{"02 /"}</span>
          <h2>{"All your clients, at a glance"}</h2>
          <p>
            {
              "Now zoom out. See your firm’s recorded health score, overdue reviews, document gaps and vulnerability indicators in one place. Open the supporting records and work through the attention queue. The score measures evidence recorded in Amaea; your team remains responsible for checking its completeness."
            }
          </p>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="dashboard" />
          <figcaption>Firm overview · attention queue and recorded totals</figcaption>
        </figure>
      </article>
      <article className="chapter shell" id="chapter-3">
        <div className="chapter-copy">
          <span className="chapter-number">{"03 /"}</span>
          <h2>{"Know exactly what to fix first"}</h2>
          <p>
            {
              "Amaea groups recorded findings by severity and names the client behind each one. Follow the evidence, check any regulatory reference and record how the issue was addressed. Critical and high findings come first; a finding is a prompt for qualified review, rather than a determination of a breach."
            }
          </p>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="insights" />
          <figcaption>Insights · findings ordered by recorded severity</figcaption>
        </figure>
      </article>
      <article className="chapter shell" id="chapter-4">
        <div className="chapter-copy">
          <span className="chapter-number">{"04 /"}</span>
          <h2>{"Ask Amaea about your firm"}</h2>
          <p>
            {
              "Ask plain-English questions about recorded clients, reviews, document gaps and your health score. Supported records questions return current totals and source links; regulatory questions use selected evidence and show limitations. Amaea asks for clarification when it cannot identify the records you mean, and your team reviews any compliance conclusion."
            }
          </p>
          <p className="liability">
            {
              "Amaea AI is decision support for qualified compliance staff, not regulated advice. Verify before acting."
            }
          </p>
          <a className="underlined" href="/ask-amaea">See what you can ask</a>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="assistant" />
          <figcaption>Amaea AI · current records and visible source scope</figcaption>
        </figure>
      </article>
      <article className="chapter shell" id="chapter-5">
        <div className="chapter-copy">
          <span className="chapter-number">{"05 /"}</span>
          <h2>{"Keep track of FCA publications"}</h2>
          <p>
            {
              "Amaea checks the FCA publication feed weekly and records the latest successful check. Review publications alongside your firm’s confirmed calendar dates. The feed helps your team assess changes; it does not guarantee complete coverage or decide which obligations apply to your firm."
            }
          </p>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="governance" />
          <figcaption>Governance · deadlines, publications and feed status</figcaption>
        </figure>
      </article>
      <article className="chapter shell" id="chapter-6">
        <div className="chapter-copy">
          <span className="chapter-number">{"06 /"}</span>
          <h2>{"Your reports, drafted in one click"}</h2>
          <p>
            {
              "Prepare Consumer Duty, vulnerability and board-report drafts from recorded evidence and your notes, then review and sign off the saved version. RMAR tools produce working drafts for a qualified reviewer to check; calculations and submission formats need acceptance before filing. Your team controls the evidence and final judgement."
            }
          </p>
          <a className="underlined" href="/pricing#plan-comparison">Compare standard drafts and custom report packs</a>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="reports" />
          <figcaption>Reports · scope, evidence drafts and human review</figcaption>
        </figure>
      </article>
      <article className="chapter shell" id="chapter-7">
        <div className="chapter-copy">
          <span className="chapter-number">{"07 /"}</span>
          <h2>{"It runs on what you already use"}</h2>
          <p>
            {
              "Start with verified client and annual-review CSV imports. SharePoint connection setup is available for agreed onboarding, with document processing subject to approved permissions and data-handling arrangements. Intelliflo access and live integration acceptance are still being arranged. The document workflow supports 19 configured types; extraction and client matches remain drafts for your team to verify."
            }
          </p>
          <a className="underlined" href="/pricing#availability">See where each connection stands</a>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="integrations" />
          <figcaption>Integrations · availability and processing readiness</figcaption>
        </figure>
      </article>
    </section>
  );
}
