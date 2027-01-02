import Link from "next/link";
import ProductScreenshot from "./ProductScreenshot";
/* Approved 30 September mockup, adapted to React. */

/* Beside AI features only. The rest is said once, in "You stay in control". */
function DecisionSupport() {
  return (
    <p className="liability">
      Amaea AI is decision support for qualified compliance staff, not regulated advice. Verify before acting.
    </p>
  );
}

export default function FeatureChapters() {
  return (
    <section
      className="feature-chapters"
      id="features"
      aria-label="Seven ways Amaea supports your firm"
    >
      <p className="product-preview-note shell">Real screens from the app, with made-up clients.</p>
      <article className="chapter shell" id="chapter-1">
        <div className="chapter-copy">
          <span className="chapter-number">{"01 /"}</span>
          <h2>{"See every client's journey"}</h2>
          <p>
            {
              "Every piece of work you do for a client, in one place. Documents, reviews and evidence sit together in a single client journey, so you can see what’s done, what’s outstanding and which file proves it."
            }
          </p>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="journey" />
          <figcaption>One client’s journey, stage by stage.</figcaption>
        </figure>
      </article>
      <article className="chapter shell" id="chapter-2">
        <div className="chapter-copy">
          <span className="chapter-number">{"02 /"}</span>
          <h2>{"All your clients, at a glance"}</h2>
          <p>
            {
              "Now zoom out. Your firm’s health score, overdue reviews, missing documents and vulnerable clients are on one screen. Open the records behind them and work through what needs attention."
            }
          </p>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="dashboard" />
          <figcaption>Your whole firm on one screen.</figcaption>
        </figure>
      </article>
      <div className="stay-in-control review-note shell" id="suitability-reviews">
        <h2>Suitability Reviews (including annual reviews)</h2>
        <p>
          From 2 June 2027, the FCA is removing the fixed annual suitability review. Your firm will decide how often
          to review each client, and you’ll need to be able to show why.
        </p>
        <p>
          With Amaea, you set your firm’s usual timeframe, change it for any client who needs something different, and
          record your reason alongside it. So when the rules change, you’re ready.
        </p>
        <a className="underlined" href="https://www.fca.org.uk/publications/policy-statements/ps26-27-simplifying-pensions-and-investment-advice-rules" target="_blank" rel="noopener noreferrer">Read the FCA’s policy statement, PS26/27<span className="sr-only"> (opens in a new tab)</span></a>
      </div>
      <article className="chapter shell" id="chapter-3">
        <div className="chapter-copy">
          <span className="chapter-number">{"03 /"}</span>
          <h2>{"Know exactly what to fix first"}</h2>
          <p>
            {
              "Amaea puts the most serious findings at the top and names the client behind each one. Open a finding to see the evidence, fix it, and keep a note of what you did."
            }
          </p>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="insights" />
          <figcaption>The most serious findings come first.</figcaption>
        </figure>
      </article>
      <article className="chapter shell" id="chapter-4">
        <div className="chapter-copy">
          <span className="chapter-number">{"04 /"}</span>
          <h2>{"Ask Amaea about your firm"}</h2>
          <p>
            {
              "Ask in plain English about your clients, reviews, missing documents or health score, and get an answer with links to the records behind it. Ask about the rules and Amaea shows you the sources it used. If it isn’t sure which client you mean, it asks."
            }
          </p>
          <a className="underlined" href="/ask-amaea">See what you can ask</a>
          <DecisionSupport />
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="assistant" />
          <figcaption>Ask a question, get the answer and where it came from.</figcaption>
        </figure>
      </article>
      <article className="chapter shell" id="chapter-5">
        <div className="chapter-copy">
          <span className="chapter-number">{"05 /"}</span>
          <h2>{"Keep track of FCA publications"}</h2>
          <p>
            {
              "Amaea checks the FCA’s publications every week and lists what’s new next to your firm’s own deadlines, so you’re not trawling the FCA website to find out what changed."
            }
          </p>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="governance" />
          <figcaption>FCA publications and your deadlines, side by side.</figcaption>
        </figure>
      </article>
      <article className="chapter shell" id="chapter-6">
        <div className="chapter-copy">
          <span className="chapter-number">{"06 /"}</span>
          <h2>{"Your reports, drafted in one click"}</h2>
          <p>
            {
              "Consumer Duty, vulnerability and board reports, drafted from the evidence already in Amaea and your own notes. RMAR working drafts too. You read them, change what you want and sign them off."
            }
          </p>
          <DecisionSupport />
          <a className="underlined" href="/pricing#plan-comparison">See which reports come with each plan</a>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="reports" />
          <figcaption>Pick a report and Amaea writes the first draft.</figcaption>
        </figure>
      </article>
      <article className="chapter shell" id="chapter-7">
        <div className="chapter-copy">
          <span className="chapter-number">{"07 /"}</span>
          <h2>{"It runs on what you already use"}</h2>
          <p>
            {
              "Connect Intelliflo to bring your clients across, and SharePoint to bring in their documents. We set both up with you. You can also bring clients and suitability reviews in from a spreadsheet. Once your firm approves it, Amaea AI reads your documents, from suitability reports to fact finds, and matches each one to a client for your team to check."
            }
          </p>
          <DecisionSupport />
          <a className="underlined" href="/pricing#availability">See where each connection stands</a>
        </div>
        <figure className="chapter-proof">
          <ProductScreenshot screen="integrations" />
          <figcaption>Where your connections are set up.</figcaption>
        </figure>
      </article>
      <div className="stay-in-control shell">
        <h2>You stay in control.</h2>
        <p>
          Amaea finds, organises and drafts. Your team decides. Findings and reports are there for your
          qualified people to check and sign off, and nothing goes to the FCA unless you send it.
        </p>
        <Link className="underlined" href="/security">How we look after your clients’ data</Link>
      </div>
    </section>
  );
}
