import { PageHeading, StoryCards } from "@/components/editorial";
import { stories } from "@/lib/editorial";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Stories",
  "Read original Pixevora essays about light, composition, and the everyday practice of looking.",
  "/stories",
);

export default function StoriesPage() {
  return (
    <div className="wrap inner-page">
      <PageHeading eyebrow="The visual journal" title="Stories.">
        Original essays on photography and the practice of paying attention.
      </PageHeading>
      <StoryCards items={stories} />
    </div>
  );
}
