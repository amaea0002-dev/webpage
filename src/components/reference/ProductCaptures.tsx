import ProductScreenshot, { type ProductScreen } from "./ProductScreenshot";

const captures: { screen: ProductScreen; title: string; description: string }[] = [
  { screen: "clients", title: "Your client book", description: "Every client, their adviser and where their review stands." },
  { screen: "documents", title: "Find the gaps in your files", description: "See what’s missing, what’s complete and what needs a look." },
  { screen: "setup", title: "Get your firm set up", description: "A step-by-step checklist for your team and your data." },
];

export default function ProductCaptures() {
  return (
    <section className="product-captures shell" aria-labelledby="product-captures-title">
      <span className="eyebrow">Inside Amaea</span>
      <h2 id="product-captures-title">More of your workspace.</h2>
      <div className="product-captures-grid">
        {captures.map((capture) => (
          <figure key={capture.screen}>
            <ProductScreenshot screen={capture.screen} />
            <figcaption><strong>{capture.title}</strong><span>{capture.description}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
