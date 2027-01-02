import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/SiteLink";
import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
import { COMPARISONS } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => COMPARISONS.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return COMPARISONS.find(item => item.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, name, description } = await find(params);
  return pageMetadata(`Amaea vs ${name} | Compliance software for IFAs`, description, `/compare/${slug}`);
}

export default async function Page({ params }: Props) {
  const item = await find(params);
  return <>
    <section className="page-intro shell">
      <span className="eyebrow">COMPARE</span><h1>{item.title}</h1>
      {item.answer.map(text => <p key={text}>{text}</p>)}
    </section>
    <section className="ask-section shell" aria-labelledby="side-by-side">
      <h2 id="side-by-side">Side by side</h2>
      <table className="provider-table compare-table">
        <caption className="sr-only">{`Amaea compared with ${item.name}`}</caption>
        <thead><tr><td />{["Amaea", item.name].map(name => <th key={name} scope="col">{name}</th>)}</tr></thead>
        <tbody>{item.rows.map(row => <tr key={row.question}><th scope="row">{row.question}</th><td data-label="Amaea">{row.amaea}</td><td data-label={item.name}>{row.other}</td></tr>)}</tbody>
      </table>
    </section>
    {item.sections.map(section => <section key={section.heading} className="ask-section shell">
      <h2>{section.heading}</h2>
      {section.paragraphs.map(text => <p key={text}>{text}</p>)}
      {section.points && <ul className="compare-points">{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
    </section>)}
    <section className="ask-section shell">
      <h2>Using both</h2>
      {item.together.map(text => <p key={text}>{text}</p>)}
      <p className="compare-links"><Link href="/open-book-compliance">Open-book and point-in-time compliance, explained</Link></p>
    </section>
    <section className="ask-note shell" aria-label="Sources">
      <p>{`What we say about ${item.name} comes from its own public pages, read on ${item.checked}. Products change, so please check with ${item.name} before you decide. If we’ve got something wrong, `}<Link href="/contact">tell us</Link> and we’ll put it right.</p>
      <ul className="compare-sources">{item.sources.map(source => <li key={source.url}><a href={source.url} rel="noopener">{source.label}</a></li>)}</ul>
      <p>{`${item.name} is a separate company’s name or trade mark. Amaea isn’t endorsed by it.`}</p>
    </section>
    <ReferenceInteractions />
  </>;
}
