import Image from "next/image";
import type { ReactNode } from "react";

const screens = {
  journey: "client journey",
  dashboard: "firm dashboard",
  insights: "recorded findings",
  assistant: "Amaea AI records answer",
  governance: "governance and publication monitoring",
  reports: "report workspace",
  integrations: "integration readiness",
  clients: "client book",
  documents: "document evidence",
  setup: "firm setup checklist",
} as const;

export type ProductScreen = keyof typeof screens;

export default function ProductScreenshot({ screen, children }: {
  screen: ProductScreen;
  children?: ReactNode;
}) {
  return (
    <>
      <Image className="product-screenshot" src={`/product/${screen}-20261006.jpg`}
        alt={`Amaea’s current ${screens[screen]}, captured from the working app with fictional records.`}
        width={1440} height={1000} sizes="(max-width: 760px) 92vw, 50vw" />
      {children && (
        <details className="product-walkthrough">
          <summary>Explore the example walkthrough</summary>
          <div className="product-walkthrough-content">{children}</div>
        </details>
      )}
    </>
  );
}
