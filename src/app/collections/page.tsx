import { CollectionCards, PageHeading } from "@/components/editorial";
import { collections } from "@/lib/editorial";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Collections",
  "Explore independent Pixevora photography collections, from quiet landscapes to city streets after dark.",
  "/collections",
);

export default function CollectionsPage() {
  return (
    <div className="wrap inner-page">
      <PageHeading eyebrow="Curated by Pixevora" title="Collections.">
        Small exhibitions grouped by subject, atmosphere, and ways of seeing.
      </PageHeading>
      <CollectionCards items={collections} />
    </div>
  );
}
