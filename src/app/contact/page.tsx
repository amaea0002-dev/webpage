import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact Amaea | Compliance software for IFAs",
  "How to reach Amaea: support, general enquiries, security and privacy, and LinkedIn.",
  "/contact",
);

const cards = [
  { title: "Support", text: "Already using Amaea and need a hand? Include your firm name and we’ll find you fast.", link: "support@amaea.co.uk" },
  { title: "General enquiries", text: "Questions about Amaea, partnerships or anything else.", link: "hello@amaea.co.uk" },
  { id: "security", title: "Security and privacy", text: "Security questions, data protection requests or reporting a concern.", link: "security@amaea.co.uk" },
];

export default function Page() {
  return (
    <>
      <section className="page-intro shell">
        <span className="eyebrow">CONTACT</span>
        <h1>Contact us.</h1>
        <p>However you’d like to reach us, we’d love to hear from you.</p>
      </section>
      <section className="contact-cards shell" aria-label="Ways to reach us">
        {cards.map(card => (
          <article className="contact-card" key={card.title} id={card.id}>
            <h2>{card.title}</h2>
            <p>{card.text}</p>
            <a className="underlined" href={`mailto:${card.link}`}>{card.link}</a>
          </article>
        ))}
        <article className="contact-card">
          <h2>Follow us</h2>
          <p>News, updates and what we’re building.</p>
          <a className="underlined" href="https://www.linkedin.com/company/amaeauk/" target="_blank" rel="noopener noreferrer">Amaea on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
        </article>
      </section>
      <ReferenceInteractions />
    </>
  );
}
