import Image from "next/image";

const screens = {
  journey: "client journey",
  dashboard: "firm dashboard",
  insights: "list of findings",
  assistant: "Amaea AI, answering a question",
  ask: "answer to a question about fee mismatches",
  governance: "FCA publications and deadlines",
  reports: "reports page",
  integrations: "integrations page, with Intelliflo and SharePoint connected",
  clients: "client book",
  documents: "documents page",
  setup: "firm setup checklist",
} as const;

/** Screens retaken since the first set, captured at double size so small text stays sharp. */
const retaken: Partial<Record<keyof typeof screens, { file: string; height: number }>> = {
  ask: { file: "ask-amaea-20270101", height: 1300 },
  dashboard: { file: "dashboard-20270102", height: 1000 },
  insights: { file: "insights-20270102", height: 1000 },
  assistant: { file: "assistant-20270102", height: 1000 },
  governance: { file: "governance-20270102", height: 1000 },
  integrations: { file: "integrations-20270102", height: 1000 },
};

export type ProductScreen = keyof typeof screens;

export default function ProductScreenshot({ screen, sizes = "(max-width: 760px) 92vw, 50vw" }: { screen: ProductScreen; sizes?: string }) {
  const retake = retaken[screen];
  return (
    <Image className="product-screenshot" src={`/product/${retake?.file ?? `${screen}-20261006`}.jpg`}
      alt={`Amaea’s ${screens[screen]}, shown with made-up clients.`}
      width={1440} height={retake?.height ?? 1000} sizes={sizes} quality={retake ? 90 : 75} />
  );
}
