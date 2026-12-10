import { PageHeading } from "@/components/editorial";
import { SavedGallery } from "@/components/saved-gallery";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata(
  "Saved photographs",
  "Revisit the photographs you have saved on this device.",
  "/saved",
  { noIndex: true },
);
export default function SavedPage() {
  return (
    <div className="wrap inner-page">
      <PageHeading eyebrow="Your archive" title="Saved photographs.">
        A place to return to the frames that stayed with you.
      </PageHeading>
      <SavedGallery />
    </div>
  );
}
