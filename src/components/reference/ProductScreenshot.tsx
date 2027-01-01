import Image from "next/image";

const screens = {
  journey: "client journey",
  dashboard: "firm dashboard",
  insights: "list of findings",
  assistant: "Amaea AI, answering a question",
  ask: "answer to a question about fee mismatches",
  governance: "FCA publications and deadlines",
  reports: "reports page",
  integrations: "integrations page",
  clients: "client book",
  documents: "documents page",
  setup: "firm setup checklist",
} as const;

/** Screens retaken since the first set. This one is shown full width, so it is captured at double size. */
const files: Partial<Record<keyof typeof screens, string>> = { ask: "ask-amaea-20270101" };

export type ProductScreen = keyof typeof screens;

export default function ProductScreenshot({ screen, sizes = "(max-width: 760px) 92vw, 50vw" }: { screen: ProductScreen; sizes?: string }) {
  return (
    <Image className="product-screenshot" src={`/product/${files[screen] ?? `${screen}-20261006`}.jpg`}
      alt={`Amaea’s ${screens[screen]}, shown with made-up clients.`}
      width={1440} height={files[screen] ? 1300 : 1000} sizes={sizes} quality={files[screen] ? 90 : 75} />
  );
}
