import { Suspense } from "react";
import { PageHeading } from "@/components/editorial";
import { Discover, GallerySkeleton } from "@/components/explorer";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Discover",
  "Find new perspectives through photography. Explore subjects, colors, and compositions from Unsplash photographers.",
  "/discover",
);

export default function DiscoverPage() {
  return (
    <div className="wrap inner-page">
      <PageHeading eyebrow="Explore the archive" title="Discover photography.">
        Begin with a subject, a place, or a feeling. See where it takes you.
      </PageHeading>
      <Suspense fallback={<GallerySkeleton />}>
        <Discover />
      </Suspense>
    </div>
  );
}
