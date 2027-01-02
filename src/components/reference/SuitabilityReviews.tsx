/** The footer and the old annual reviews address link here, so keep the id. */
export default function SuitabilityReviews() {
  return (
    <section className="stay-in-control review-note shell" id="suitability-reviews" aria-labelledby="suitability-reviews-title">
      <h2 id="suitability-reviews-title">Suitability Reviews (including annual reviews)</h2>
      <p>
        From 2 June 2027, the FCA is removing the fixed annual suitability review. Your firm will decide how often
        to review each client, and you’ll need to be able to show why.
      </p>
      <p>
        With Amaea, you set your firm’s usual timeframe, change it for any client who needs something different, and
        record your reason alongside it. So when the rules change, you’re ready.
      </p>
      <a className="underlined" href="https://www.fca.org.uk/publications/policy-statements/ps26-27-simplifying-pensions-and-investment-advice-rules" target="_blank" rel="noopener noreferrer">Read the FCA’s policy statement, PS26/27<span className="sr-only"> (opens in a new tab)</span></a>
    </section>
  );
}
