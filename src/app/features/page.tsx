import ReferenceInteractions from "@/components/reference/ReferenceInteractions";
/* Approved mockup page; preserve copy and story order. */
import { pageMetadata } from "@/lib/metadata";
import ProductCaptures from "@/components/reference/ProductCaptures";
import FeatureChapters from "@/components/reference/FeatureChapters";
import TeamAccess from "@/components/reference/TeamAccess";

export const metadata = pageMetadata(
  "Amaea features | Every client, every review, every document",
  "Explore seven Amaea workflows: client journeys, firm overview, insights, AI, Horizon, reports and integrations.",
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
      <ReferenceInteractions />
    </>
  );
}
