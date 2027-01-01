import Image from "next/image";

const screens = {
  journey: "client journey",
  dashboard: "firm dashboard",
  insights: "list of findings",
  assistant: "Amaea AI, answering a question",
  governance: "FCA publications and deadlines",
  reports: "reports page",
  integrations: "integrations page",
  clients: "client book",
  documents: "documents page",
  setup: "firm setup checklist",
} as const;

export type ProductScreen = keyof typeof screens;

export default function ProductScreenshot({ screen, sizes = "(max-width: 760px) 92vw, 50vw" }: { screen: ProductScreen; sizes?: string }) {
  return (
    <Image className="product-screenshot" src={`/product/${screen}-20261006.jpg`}
      alt={`Amaea’s ${screens[screen]}, shown with made-up clients.`}
      width={1440} height={1000} sizes={sizes} />
  );
}
