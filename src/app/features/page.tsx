import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
/* Approved mockup page; preserve copy and story order. */
import { pageMetadata } from "@/lib/metadata";
import ProductCaptures from "@/components/reference/ProductCaptures";
import FeatureChapters from "@/components/reference/FeatureChapters";
import SuitabilityReviews from "@/components/reference/SuitabilityReviews";
import TeamAccess from "@/components/reference/TeamAccess";

export const metadata = pageMetadata(
  "Amaea features | Every client, every review, every document",
  "Client journeys, suitability reviews (including annual reviews), findings, Ask Amaea, FCA updates, reports and connections, all in one place.",
  "/features",
);

export default function Page() {
  return (
    <>
      <section className="page-intro shell">
        <span className="eyebrow">{"FEATURES"}</span>
        <h1>{"Every client. Every review. Every document."}</h1>
      </section>
      <FeatureChapters />
      <TeamAccess />
      <ProductCaptures />
      <SuitabilityReviews />
      <ReferenceInteractions />
    </>
  );
}
